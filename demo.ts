import { Subject } from 'rxjs';
import { createMarketStore } from './src/market-store.ts';

const store = createMarketStore();
const feed = new Subject<ReadonlyMap<string, number>>();
const view = store.liveMarkets$.subscribe(markets => console.log('Markets:', markets));
const connection = feed.subscribe(store.updatePrices);

store.setMarkets([{ id: 'demo', name: 'Demo market', price: 100 }]);
feed.next(new Map([['demo', 104]]));

connection.unsubscribe();
view.unsubscribe();
