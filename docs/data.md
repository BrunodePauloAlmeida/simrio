# Data

The real map comes from the City of Rio de Janeiro's master data published on Data.Rio (BigQuery dataset `datario.dados_mestres`), exported on 27 November 2026. The CSV files are supplied by the user, placed in `data/` (ignored by git), and stay out of the repository until their license is recorded here. A preprocessing step turns them into compact binary files (typed arrays) that the game loads.

## lote (999,757 lot polygons)

| Column | Used for |
|---|---|
| `id_lote` | Stable lot id; index into every per-lot array |
| `id_quadra` | Blocks, for neighbourhood effects and rendering at mid zooms |
| `id_numero_porta` | Link to the address point that says whether the lot starts built |
| `id_trecho` | The street segment the lot fronts: access to the network for trips |
| `area`, `perimetro` | Lot area for floor area and coverage limits; minimum lot size checks |
| `geometry` | Polygon, for rendering and for assigning each lot to a zone |

## logradouro (132,000 street segments)

| Column | Used for |
|---|---|
| `id_trecho`, `id_logradouro` | Network edges and street identity |
| `nome_completo`, `tipo_logradouro_abreviado` | Street names in the interface |
| `id_bairro`, `nome_bairro` | Per-bairro statistics |
| `hierarquia` | Road class: capacity and default speed |
| `sentido_unico` | Direction: `B` both ways, `FT` and `TF` one way, `N` no vehicles (walk only) |
| `velocidade_kmh` | Free-flow speed |
| `tipo_trecho` | Bridges, tunnels and viaducts (cannot be rezoned, drawn separately) |
| `comprimento_m` | Edge length |
| `geometry_wkt` | LINESTRING; endpoints become graph nodes |

Known gaps: `hierarquia` is empty for 30,617 segments and `velocidade_kmh` is 0 (not set) for 20,004; both need defaults by segment type and length. Network connectivity at endpoints must be rebuilt from coordinates and checked.

## numero_porta / edificacoes (785,825 address points)

| Column | Used for |
|---|---|
| `id_lote`, `id_quadra`, `id_trecho` | Which lots start built |
| `id_uso`, `id_tipologia`, `id_utilizacao` | Starting use (residential, commercial, mixed) where the codes can be interpreted |
| `latitude`, `longitude` | Checks against lot polygons |

Known gaps: the meanings of the 10 `id_uso` codes are not published, so the use mapping is a documented guess. `numero_pavimentos` (floors) is empty for every row, so there are no building heights: starting floor areas are synthetic, drawn within each zone's limits. Favelas are badly covered (Rocinha has 5 points), so AEIS areas get a synthetic starting density instead.

## Zoning

| Table | Used for |
|---|---|
| `zoneamento_urbano` (2,216 with rules) | The rules each lot must obey: coeficiente de aproveitamento básico and máximo (floor area ratio), taxa de ocupação (site coverage), lote mínimo, testada mínima, gabarito (height), afastamento frontal, índice de cobertura do solo |
| `zoneamento_zonas` (812), `zoneamento_macro_zonas`, `setores`, `subzonas_subsetores` | Zone polygons and hierarchy for assigning each lot its rules, and for the rezoning tool |
| `aeis` (1,380) | Special social interest areas, with their own rules in the game |

Known gaps: some rules are text, ranges or missing; each needs a parsed value or an explicit "no limit", and the parser's choices are listed in a report. Lots that cross zone borders need a rule (largest share of area).

## bairro and census

`bairro` (167): names, planning areas and polygons, for statistics and labels. The IBGE 2022 census population and households by bairro (preliminary, from Data.Rio) set the starting population of each bairro; how people are spread over the built lots inside a bairro is synthetic.

## Synthetic data

Building floor areas and heights, the distribution of people and jobs inside each bairro, job totals, demand, trip generation, land values and all game economics. Every synthetic value is drawn from the seeded generator, so the starting city is itself reproducible.
