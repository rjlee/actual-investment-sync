const axios = require('axios');
const { getPortfolioValue } = require('../src/portfolio-client');
const {
  buildStocksLookup,
  buildPortfolioSnapshots,
  formatHoldingsJson,
} = require('../src/exporter');

jest.mock('axios');

const stocks = [
  { name: 'Treasury 0 7/8% 2029', key: 'TR29', provider: 'cost', price: 89.564 },
  { name: 'Treasury 0 3/8% 2030', key: 'TG30', provider: 'cost', price: 84.6024 },
  { name: 'Treasury 0 1/4% 2031', key: 'TG31', provider: 'cost', price: 81.3823 },
];

const holdings = [
  { name: stocks[0].name, quantity: 66355 },
  { name: stocks[1].name, quantity: 70289 },
  { name: stocks[2].name, quantity: 73031 },
];

const stocksMap = Object.fromEntries(stocks.map((stock) => [stock.name, stock]));

describe('cost provider end-to-end wiring', () => {
  it('prices gilt holdings without HTTP and values them per £100 nominal', async () => {
    const snapshots = await buildPortfolioSnapshots(
      [{ name: 'ii GIA - Rob', cash: 8.71, stocks: holdings }],
      buildStocksLookup(stocks)
    );

    expect(axios.get).not.toHaveBeenCalled();
    expect(snapshots[0].totalValue).toBe(178339.39);
    expect(snapshots[0].stocks.map((holding) => holding.marketValue)).toEqual([
      59430.19, 59466.18, 59434.31,
    ]);
    expect(formatHoldingsJson(snapshots)[0]).toMatchObject({
      provider: 'cost',
      totalQuantity: 66355,
      unitPrice: 89.564,
      totalMarketValue: 59430.19,
    });

    // The balance path must reach the same configured prices through getStockPrice.
    const balance = await getPortfolioValue({ cash: 8.71, stocks: holdings }, stocksMap);
    expect(balance).toBe(178339.39);
    expect(axios.get).not.toHaveBeenCalled();
  });
});
