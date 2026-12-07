# RxJS Flux store

TypeScript sample for the live-market selector in [You Do Not Need Complex State Management](https://medium.com/@ghased/you-do-not-need-complex-state-management-use-my-framework-agnostic-version-of-redux-5924730c0c79). A view reads a market list assembled from an initial snapshot and prices from a live feed. The store can run in any UI framework.

```mermaid
flowchart LR
  Snapshot[Market snapshot] --> Markets[Private markets value]
  Feed[Live price feed] --> Prices[Private prices value]
  Markets --> Selector[combineLatest and map]
  Prices --> Selector
  Selector --> View[Read-only liveMarkets stream]
```

The two actions, `setMarkets` and `updatePrices`, own writes to the private `BehaviorSubject` values. The selector combines the values without changing the caller's input. A live price wins over the snapshot, including zero. This sample leaves transport and subscription cleanup to the caller, as shown in `demo.ts`.

## Run

With Node.js 24 or newer:

```sh
npm ci
npm run demo
npm test
```

The demo uses local fixtures. Tests cover updates that arrive before the snapshot, zero prices, late subscriptions, and input isolation.

[Portfolio case study](https://djawadg.ir/work/rxjs-state-management/)
