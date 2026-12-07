import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarketStore, type Market } from '../src/market-store.ts';

test('joins live updates with the latest market snapshot, including a zero price', () => {
  const store = createMarketStore();
  let visible: Market[] = [];
  const view = store.liveMarkets$.subscribe(markets => { visible = markets; });

  try {
    assert.deepEqual(visible, []);
    store.updatePrices(new Map([['a', 0]]));
    store.setMarkets([{ id: 'a', name: 'A', price: 10 }, { id: 'b', name: 'B', price: 20 }]);
    assert.deepEqual(visible.map(market => market.price), [0, 20]);

    store.updatePrices(new Map([['b', 25], ['other', 99]]));
    assert.deepEqual(visible.map(market => market.price), [0, 25]);
  } finally {
    view.unsubscribe();
  }
});

test('copies caller-owned market records and gives late subscribers the current result', () => {
  const store = createMarketStore();
  const snapshot = [{ id: 'a', name: 'A', price: 10 }];
  store.setMarkets(snapshot);
  snapshot[0].price = 99;

  let visible: Market[] = [];
  const view = store.liveMarkets$.subscribe(markets => { visible = markets; });
  try {
    assert.equal(visible[0].price, 10);
    store.updatePrices(new Map([['a', 12]]));
    assert.equal(visible[0].price, 12);
    assert.equal(snapshot[0].price, 99);
  } finally {
    view.unsubscribe();
  }
});
