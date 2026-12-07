import { BehaviorSubject, combineLatest, map } from 'rxjs';

export type Market = Readonly<{ id: string; name: string; price: number }>;

export function createMarketStore() {
  const markets = new BehaviorSubject<readonly Market[]>([]);
  const prices = new BehaviorSubject<ReadonlyMap<string, number>>(new Map());
  const liveMarkets$ = combineLatest([markets, prices]).pipe(
    map(([snapshot, updates]) => snapshot.map(market => ({
      ...market,
      price: updates.get(market.id) ?? market.price,
    }))),
  );

  return {
    liveMarkets$,
    setMarkets(snapshot: readonly Market[]) {
      markets.next(snapshot.map(market => ({ ...market })));
    },
    updatePrices(changes: ReadonlyMap<string, number>) {
      prices.next(new Map([...prices.value, ...changes]));
    },
  };
}
