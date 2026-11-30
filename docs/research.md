# Research notes

Facts checked on 30 November 2026. Numbers below come from the named sources; anything not found there is left out.

## Floating point determinism in JavaScript

- The ECMAScript specification does not precisely define functions such as `Math.sin`, `Math.exp` and `Math.log`: apart from special argument values, their results are "implementation-approximated". It recommends, without requiring, the fdlibm algorithms.
- `Math.sqrt` is also described as implementation-approximated apart from its special cases.
- `Math.fround` is precisely defined: it converts to IEEE 754 binary32 with round-ties-to-even and back.
- Consequence for this project: the engine uses only basic arithmetic and integer operations (or its own fixed-point or polynomial approximations) for anything that affects state, so a replay gives the same state in Node and Chrome, and in other engines later.

Sources: ECMAScript Language Specification, section on the Math object (read262.netlify.app, numbers-and-dates/math-object).

## Fixed time step

- Glenn Fiedler's "Fix Your Timestep!" recommends a fixed simulation step driven by an accumulator: the renderer produces time, the simulation consumes it in steps of `dt`, the remainder carries over, and the renderer interpolates between the previous and current states with `alpha = accumulator / dt`.
- Consequence for this project: the simulation advances in fixed steps (one simulated day or month) independent of the frame rate, and the renderer never feeds frame timing into the simulation.

Sources: Gaffer On Games, "Fix Your Timestep!" (gafferongames.com/post/fix_your_timestep).

## Seeded random numbers

- xoshiro128** is a 32-bit all-purpose generator by Blackman and Vigna with a 128-bit state and period 2^128 - 1. Its state must not be seeded as all zeros.
- It uses only 32-bit shifts, rotations, XOR and multiplication, which JavaScript can do exactly with `Math.imul` and `>>> 0`.

Sources: D. Blackman and S. Vigna, reference implementation `xoshiro128starstar.c` (prng.di.unimi.it).

## Congestion on the street network

- The Bureau of Public Roads (BPR) function relates the volume on a road to the time to traverse it: t = t_f (1 + α (N/C)^β), where t_f is the free-flow travel time and C the capacity. The shape parameters can be fitted or set to the common choice α = 0.15 and β = 4.
- Consequence for this project: BPR is the starting point for street congestion, with free-flow time from `velocidade_kmh` (or a road-class default) and capacity by road class.

Sources: "Impacts of Covid-19 mode shift on road traffic", arXiv 2005.01610.
