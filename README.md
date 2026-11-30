# SimRio

**A city-building game played on the real map of Rio de Janeiro, where a deterministic simulation decides, lot by lot, how each of the city's ~1 million real lots grows, densifies or empties.**

The player is the planner: change the zoning of an area, build a road, a bridge or a rail line, and watch the city answer over the years. Underneath is not a grid of made-up tiles but the City's own cadastre: about 1 million lot polygons, 132,000 street segments, 167 bairros and the zoning rules published on Data.Rio. Each lot can be built, densified, abandoned or rebuilt, but only within what its zone allows: floor area ratio, site coverage, height, minimum lot size. Residents and jobs follow, and trips between them load the real street network. It is for people who like city builders and for people curious about how zoning shapes a real city. It runs in Chrome; the simulation engine has no DOM code, so the same engine runs in Node for tests.

## The hard problem

Five parts that must work together, on a million lots, at interactive speed:

1. **Lot development model.** Each lot has a state (empty, built with a given floor area and use, under construction, abandoned). Each simulated month, a demand model picks candidate lots and decides what happens to them from land value, accessibility, neighbours and the zoning rules. The rule check is the law of the game: no lot may ever exceed its zone's limits.
2. **People, jobs and trips.** Population and jobs are placed in buildings and moved between them, never created or lost except through explicit births, deaths and migration. Trips from homes to jobs are assigned to the real street network with congestion, and congestion feeds back into accessibility and land value.
3. **Determinism.** The same seed and the same player inputs must give exactly the same city, bit for bit, in Node and in Chrome. That rules out `Math.random`, unordered iteration and engine-dependent floating point functions in the engine, and needs a fixed simulation step, a seeded generator and a state hash at every step.
4. **Scale and speed.** A million lots and the street graph in typed arrays, a simulated year in a fixed number of seconds, incremental updates instead of full recomputation, and work split so the simulation never blocks rendering.
5. **Rendering and play.** A map of the whole city in Chrome at 60 frames per second while the simulation runs: lots coloured by use and density, traffic on streets, zoom from the whole city to one block, and tools to rezone and build. All art is original.

## How it is checked

- **Deterministic replays:** a recorded game (seed plus timestamped inputs) replayed in Node and in Chrome gives identical state hashes at every simulated month, for at least 10 simulated years.
- **Zoning never violated:** after every step, an independent checker verifies every lot against its zone's rules (floor area ratio, site coverage, height, minimum lot size); the count must be zero, always.
- **Conservation:** total population and jobs change only by the recorded births, deaths, migration and job creation or loss in each step; the balance is checked exactly, in integers.
- **Frame rate:** 60 fps sustained in Chrome with the whole city visible and the simulation running, measured over a scripted camera path.
- **Simulation speed:** one simulated year for the whole city in a set number of seconds in Node (target in the roadmap).
- **Starting state:** year zero matches the data: built lots where address points exist, and bairro population totals matching the census within a set tolerance.

## Data

From Data.Rio's master data (`datario.dados_mestres`), exported on 27 November 2026 and supplied as files by the user:

- `lote`: the lot polygons the game is played on.
- `logradouro`: the street network with road class, one-way direction and speed, for trips and traffic.
- `numero_porta` / `edificacoes`: address points with use and typology codes, to decide which lots start built.
- `zoneamento_urbano`, `zoneamento_zonas`, `aeis`: the rules each lot must obey, and special social interest areas.
- `bairro` and the IBGE 2022 census population and households by bairro, to place the starting population.

Synthetic: building floor areas and heights (the data has no building heights), the starting distribution of people and jobs inside each bairro, demand, trips and all game economics. Details are in [docs/data.md](docs/data.md).

## Rules this project follows

- The engine (`src/engine`) has no DOM or browser APIs and no dependencies, so it runs unchanged in Node and Chrome.
- No `Math.random`, `Date.now` or engine-approximated math functions inside the engine.
- All art, icons and sounds are original to this project.
- The workspace desktop has no internet: data files are supplied by the user and kept out of git.

## Status

Starting point only. The plan is in [ROADMAP.md](ROADMAP.md) and the research behind it in [docs/research.md](docs/research.md).

## Built with

- TypeScript on Node 22, run directly with `--experimental-strip-types`
- Typed arrays for the engine; WebGL2 and Canvas in Chrome for rendering
- `node:test` for tests, no dependencies

## Setup

```bash
node --version   # 22.6 or later
npm test
```

## License

MIT, see [LICENSE](LICENSE). Uses public data from the City of Rio de Janeiro via Data.Rio. Not affiliated with the City of Rio de Janeiro.
