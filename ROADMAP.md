# Roadmap

## Where this is going

A city builder played on all of Rio: every real lot, every real street, the real zoning rules, and a simulation that is exactly reproducible. A game file is just a seed and a list of player actions; replaying it anywhere gives the same city. Each 8-hour session should move one phase forward; the whole project is many sessions.

## Constraints

- No internet on the workspace desktop: data files are supplied by the user and kept out of git in `data/`.
- Synthetic data where real data does not exist (building heights, people and jobs inside bairros, economics).
- The engine has no DOM code and no dependencies; it runs in Node for tests and in Chrome for play.
- All art original.

## Phases

### 1. Data to binary
- [ ] Preprocess the Data.Rio CSV exports into typed-array files: lots, street graph, zones, bairros
- [ ] Assign every lot its zone and parsed rules; report unparsed or missing rules
- [ ] Build the street graph from segment endpoints; report disconnected parts

### 2. Deterministic core
- [ ] Seeded generator (xoshiro128**), fixed step, integer or fixed-point state where it matters
- [ ] State hash per step; input log format (seed plus timestamped actions)
- [ ] Replay test in Node; the same test in Chrome through a headless page

### 3. Lots and zoning
- [ ] Lot states and transitions (build, densify, abandon, rebuild)
- [ ] Zoning checker independent of the development model; run after every step
- [ ] Starting city from address points, census totals and synthetic floor areas

### 4. People, jobs and trips
- [ ] Households and jobs placed in buildings with exact integer accounting
- [ ] Trip generation and assignment on the street graph with BPR congestion
- [ ] Accessibility and land value feeding back into development

### 5. Performance
- [ ] Incremental updates and spatial indexes so a step touches only what changed
- [ ] Simulation in a Web Worker in Chrome with shared typed arrays
- [ ] Benchmarks: simulated year in Node, step time distribution

### 6. Rendering
- [ ] WebGL2 renderer for a million lot polygons with level of detail
- [ ] Traffic on streets, overlays (zoning, density, land value)
- [ ] Frame-rate test over a scripted camera path

### 7. Play
- [ ] Rezoning tool, road and rail building, budget
- [ ] Original art, interface and sounds
- [ ] Save, load and replay files

## Done means

- A recorded 10-year game replayed in Node and in Chrome gives identical state hashes at all 120 simulated months.
- Zero zoning violations across all ~1 million lots at every step of a 50-year run.
- Population and jobs balance exactly (in integers) at every step of a 50-year run.
- 60 fps (frame time under 16.7 ms at the 95th percentile) in Chrome with the whole city visible while the simulation runs.
- One simulated year for the whole city in under 30 seconds in Node on the workspace desktop.
- Year-zero population per bairro within 2% of the 2022 census preliminary figures.

## Open decisions

- Step length: one simulated day or one simulated week.
- Floating point with restricted operations, or fixed-point integers throughout the engine.
- How trips are assigned at this scale: sampled trips or aggregated zone-to-zone flows.
- Use mapping for the unpublished `id_uso` codes.

## Later

- Public transport lines (bus, BRT, metro) as player-built infrastructure.
- Scenarios: real zoning changes from recent years.
- Mobile layout.
