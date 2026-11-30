const axios = require('axios');
const cheerio = require('cheerio');
const logger = require('./logger');

/**
 * Fetch current price for a given stock key using Financial Times tearsheet,
 * falling back to parsing HTML if necessary, and also supporting Yahoo JSON quotes.
 * @param {string} key
 * @returns {Promise<number>}
 */
async function getFTPrice(key) {
  const FT_URL = 'https://markets.ft.com/data/funds/tearsheet/summary?s=';
  try {
    const resp = await axios.get(FT_URL + encodeURIComponent(key), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 ' +
          '(KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    const data = resp.data;
    // Support Yahoo JSON quoteResponse first
    if (
      data &&
      typeof data === 'object' &&
      data.quoteResponse &&
      Array.isArray(data.quoteResponse.result)
    ) {
      const jm = data.quoteResponse.result[0].regularMarketPrice;
      if (typeof jm === 'number') return jm;
    }
    // Fallback to HTML parsing of FT tearsheet (support a couple of FT layouts)
    const $ = cheerio.load(data);
    const selectors = [
      'div.mod-tearsheet-overview__price ul.mod-ui-data-list li',
      'ul.mod-tearsheet-overview__quote__bar li',
    ];
    let priceItem;
    for (const sel of selectors) {
      const el = $(sel).first();
      if (el.length && el.find('span.mod-ui-data-list__value').length) {
        priceItem = el;
        break;
      }
    }
    if (!priceItem || !priceItem.length) {
      throw new Error(`No price data for key ${key}`);
    }
    let priceText = priceItem.find('span.mod-ui-data-list__value').text().trim();
    priceText = priceText.replace(/,/g, '');
    const denom = priceItem.find('span.mod-ui-data-list__label').text().trim();
    let price = parseFloat(priceText);
    if (denom.includes('GBX')) price = price / 100;
    if (isNaN(price)) {
      throw new Error(`No price data for key ${key}`);
    }
    return price;
  } catch (err) {
    logger.error({ err, key }, 'Failed to fetch stock price from FT');
    throw err;
  }
}

/**
 * Fetch current price for a given stock key using AlphaVantage API.
 * @param {string} key
 * @returns {Promise<number>}
 */
async function getAlphaVantagePrice(key) {
  const apiKey = process.env.ALPHAVANTAGE_API_KEY;
  if (!apiKey) {
    throw new Error(`AlphaVantage API key must be set via ALPHAVANTAGE_API_KEY`);
  }
  try {
    const resp = await axios.get('https://www.alphavantage.co/query', {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: key,
        apikey: apiKey,
      },
    });
    const quote = resp.data['Global Quote'];
    const priceText = quote && quote['05. price'];
    const price = parseFloat(priceText?.replace(/,/g, ''));
    if (!priceText || isNaN(price)) {
      throw new Error(`Invalid price data for key ${key}`);
    }
    return price;
  } catch (err) {
    logger.error({ err, key }, 'Failed to fetch stock price from AlphaVantage');
    throw err;
  }
}

/**
 * Fetch current price for a given stock key using Finnhub.io API.
 * @param {string} key
 * @returns {Promise<number>}
 */
async function getFinnhubPrice(key) {
  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) {
    throw new Error(`Finnhub API key must be set via FINNHUB_API_KEY`);
  }
  try {
    const resp = await axios.get('https://finnhub.io/api/v1/quote', {
      params: { symbol: key, token: apiKey },
    });
    const price = resp.data?.c;
    if (typeof price !== 'number') {
      throw new Error(`Invalid price data for key ${key} from Finnhub`);
    }
    return price;
  } catch (err) {
    logger.error({ err, key }, 'Failed to fetch stock price from Finnhub');
    throw err;
  }
}

/**
 * Fetch current price for a given stock key using Twelve Data API.
 * @param {string} key
 * @returns {Promise<number>}
 */
async function getTwelveDataPrice(key) {
  const apiKey = process.env.TWELVEDATA_API_KEY;
  if (!apiKey) {
    throw new Error(`TwelveData API key must be set via TWELVEDATA_API_KEY`);
  }
  try {
    const resp = await axios.get('https://api.twelvedata.com/price', {
      params: { symbol: key, apikey: apiKey },
    });
    const priceText = resp.data?.price;
    const price = parseFloat(priceText?.replace(/,/g, ''));
    if (!priceText) {
      throw new Error(`No price data for key ${key} from TwelveData`);
    }
    if (isNaN(price)) {
      throw new Error(`Invalid price data for key ${key} from TwelveData`);
    }
    return price;
  } catch (err) {
    logger.error({ err, key }, 'Failed to fetch stock price from TwelveData');
    throw err;
  }
}

/**
 * Use the executed purchase cost supplied in the stock definition, with no
 * external price lookup. Prices are per £100 nominal for gilt holdings.
 * @param {string} key
 * @param {{ price?: number | string }} [def]
 * @returns {number}
 */
function getCostPrice(key, def) {
  const raw = def?.price;
  const price = typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : raw;
  if (typeof price !== 'number' || !Number.isFinite(price)) {
    throw new Error(
      `Cost provider requires a numeric "price" (per £100 nominal) in the stock definition for key ${key}`
    );
  }
  return price;
}

/**
 * Fetch current price for a given stock key using configured provider.
 * Defaults to FT tearsheet.
 * @param {string} key
 * @param {string} [provider]
 * @param {{ key?: string, provider?: string, price?: number | string }} [def]
 * @returns {Promise<number>}
 */
async function getStockPrice(key, provider = 'ft', def) {
  if (provider === 'cost') {
    return getCostPrice(key, def);
  } else if (provider === 'alphavantage') {
    return getAlphaVantagePrice(key);
  } else if (provider === 'finnhub') {
    return getFinnhubPrice(key);
  } else if (provider === 'twelvedata') {
    return getTwelveDataPrice(key);
  }
  return getFTPrice(key);
}

/**
 * Calculate total value of a portfolio entry using defined stocks mapping.
 * Cost-priced holdings are quoted per £100 nominal, so their value is
 * quantity × price / 100; other providers use quantity × price.
 *
 * @param {{ cash?: number, stocks: Array<{ name: string, quantity: number }> }} entry
 * @param {{ [name: string]: { key: string, provider?: string, price?: number | string } }} stocksMap
 * @returns {Promise<number>}
 */
async function getPortfolioValue(entry, stocksMap) {
  let total = typeof entry.cash === 'number' ? entry.cash : 0;
  for (const { name, quantity } of entry.stocks) {
    const def = stocksMap[name];
    if (!def) throw new Error(`Unknown stock definition: ${name}`);
    const price = await getStockPrice(def.key, def.provider, def);
    const holdingValue = def.provider === 'cost' ? (price * quantity) / 100 : price * quantity;
    total += holdingValue;
  }
  return Number(total.toFixed(2));
}

module.exports = { getStockPrice, getPortfolioValue };
