<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/banner-still.webp">
    <img src="docs/images/banner.webp" width="100%" alt="A closed shop shutter at night. Somebody sprays the word getaway on it, the paint runs, and then blue and red police lights flash over the wet pavement">
  </picture>
</p>

<h1 align="center">City mechanics that know where they are</h1>

A shop can be robbed, a car park has cars to steal, an alley hides you, a petrol station burns. getaway reads the map, decides what fits where, and makes sure the parts work together. For browser games, Godot, Unity and anything else that runs JavaScript or .NET.

> getaway used to be called ruckus. The plugin still installs as `ruckus`, and the files it puts in your game keep that name too.

<p align="center">
  <a href="#install"><strong>Install</strong></a> &nbsp;&nbsp;
  <a href="#new">New</a> &nbsp;&nbsp;
  <a href="#what-fits-where">What fits where</a> &nbsp;&nbsp;
  <a href="#what-was-tested">Tested</a> &nbsp;&nbsp;
  <a href="PRIVACY.md">Privacy</a> &nbsp;&nbsp;
  <a href="docs/START-PL.md" lang="pl">Po&nbsp;polsku</a>
</p>

![At night in Bochnia: a patrol car round the corner lights up the houses in blue](docs/images/night.jpg)

Taken in a test town. The town comes from cobblecat, cars and people from kimpact.

## Install

```
/plugin marketplace add kinetixia/getaway
/plugin install ruckus@ruckus
```

Then ask Claude Code, for example "make the shops in my game robbable", "add police that search for the player" or "what could happen on this map". Node 20 or newer is needed.

## New

| What | In short |
| --- | --- |
| Traffic | Two lanes, signals, distance between cars and a stop for people on foot |
| Work | Delivery-style jobs with several stops and one payment at the end |
| Shoplifting | Goods are taken from real shelves, and a clerk has to see it |
| Two players | Two tabs or two computers see each other, with no server in between |

## The police know what somebody saw

There is no star meter that fills up by magic. A crime becomes a case when a witness, a camera, the staff or an owner reports it, and the case holds only what they saw.

| They saw | So you can |
| --- | --- |
| jacket, trousers, hat | turn the jacket inside out in an alley, buy other clothes |
| car, colour, plate | leave it, or get new paint and plates in a workshop |
| your face | keep your distance until they forget |
| nothing | walk away slowly |

![The slip in the corner shows what the police know: a red jacket and dark trousers](docs/images/slip.jpg)

Officers search where you could have gone in that time, look into alleys, and lose you in a crowd. At night you are the only one on the street, so a crowd is no help.

## What fits where

| Place | What can happen there |
| --- | --- |
| Shop, supermarket, restaurant | robbery, by night a break-in |
| Bank, large shop | the safe, with a silent alarm |
| Car park, kerb | car theft, with alarms and owners who come back |
| Busy street | pickpocketing |
| Alley, yard | turn the jacket, hide the loot |
| Clothes shop | a new look |
| Workshop | new paint and plates |
| Pawn shop, bar | sell the loot |
| Petrol station | fuel, driving off without paying, leaks, fire, explosions |
| Restaurant, café | deliveries |

Schools, clinics, hospitals and churches stay out of it.

![A petrol station explodes](docs/images/fuel.jpg)

Every mechanic leaves something for another one: loot needs a buyer, a stolen car needs a workshop. `links` finds the loose ends and says which place could close them.

## Tried before you play

A made-up player tries every crime with three ways out and reports where nobody gets away and where there is no risk at all. `tune` then sets how long the police need for each place.

| Command | What it does |
| --- | --- |
| `plan` | what fits where, and why |
| `map` | the plan as a picture |
| `links` | what leads nowhere |
| `play` | tries every crime |
| `tune` | sets the head start of each place |
| `install` | copies the engine into your game |
| `bake` | saves the finished town for a fast start |

Run them with `node src/cli.mjs`, or let Claude do it.

## In a three.js game

One call adds the town to a game that already runs. The game keeps its player, camera and loop.

```js
import { addRuckus } from './ruckus/game.js'
const ruckus = addRuckus(THREE, { scene, camera, player })

ruckus.update(dt)        // every frame
```

| You have | What happens |
| --- | --- |
| only a scene | streets, heights and places are read from it |
| a cobblecat map | its shops, doors and parked cars are used |
| kimpact | cars crumple, people fall, blasts push |
| cars of your own | they can be stolen and reported |

Prompts, the police slip and a small map come with it, in English and Polish. People and cars in the distance are drawn all at once, in about fifteen draw calls. Claude connects it for you, and other engines and renderers work too.

[cobblecat](https://github.com/kinetixia/cobblecat) · [kimpact](https://github.com/kinetixia/kimpact)

## What was tested

| | |
| --- | --- |
| three.js 0.188 | played on a map of Bochnia with kimpact, and in a bare test level, in Chromium |
| `WebGPURenderer` | drawn through its WebGL 2 mode, not on a real WebGPU device |
| Godot 4.4 with .NET | a robbery from the alarm to the arrest, without a window |
| .NET 8 | the same engine in a console program |
| Unity | written, never run |
| Unreal | no version |

Not tested yet: the frame rate on real graphics cards and phones, and towns much larger than half a kilometre across.

The ideas come from the genre. There are no names, characters, maps or sounds from other games in here.

[Po polsku](docs/START-PL.md) · [Changes](CHANGELOG.md) · [Privacy](PRIVACY.md) · [Security](SECURITY.md) · [Sources and licences](NOTICE.md) · [MIT](LICENSE)

## More from Kinetixia

| Project | What it does |
| --- | --- |
| [cobblecat](https://github.com/kinetixia/cobblecat) | Real streets for your game |
| [kimpact](https://github.com/kinetixia/kimpact) | Physics of cars, people and things |
| [fpsfit](https://github.com/kinetixia/fpsfit) | Makes games run faster |
| [npcbit](https://github.com/kinetixia/npcbit) | Residents who talk and remember |
| [bugrook](https://github.com/kinetixia/bugrook) | Finds bugs and security holes |
| [playermind](https://github.com/kinetixia/playermind) | Where Roblox players get stuck |
| [looplynx](https://github.com/kinetixia/looplynx) | Why a Roblox game stutters |
| [backtrack](https://github.com/kinetixia/backtrack) | Undoes one thing Claude did |
| [stunttux](https://github.com/kinetixia/stunttux) | Tries Linux changes on a copy first |
| [tungral](https://github.com/kinetixia/tungral) | Hardening for Debian |

<details>
<summary><strong>Technical notes</strong></summary>

### Local checks

With Node.js 24, run `npm ci`, then `npm run lint`, `npm run types` and `npm test`. Run `npm run format` to apply Prettier to source and test files. The checks workflow is manual only.

The declarations in `types/` mirror `web/`. Copy the matching declaration files alongside the JavaScript modules in a TypeScript game. Run `npm run types` after changing the web API.

### Routes, work and peers

Traffic follows closed polylines, offsets the two lanes, keeps spacing, stops at timed signals and yields to pedestrians. Lights and stops use distances in metres from the start of each directed lane. solidTraffic keeps nearby cars solid through kinematic bodies. Dispose the binding when leaving the map.

Shift validates ordered destinations against the walking grid and awards one payment on completion. The eight job templates share this mechanic. Save and load both systems alongside Town. The optional pair helper exchanges avatar poses over a direct WebRTC data channel without an external signalling service. It sends no money, inventory or mission state.

For a local test on the same origin, use pair().tabs() and pass its invitation to the second tab's accept method. This uses BroadcastChannel. The two tabs need to share the same browser storage partition. The transport getter identifies the most recent sender as tabs or webrtc.

### Shop theft and parking

Use `parkedVehicles` with a session seed and reserved spaces to keep parking stable during streaming. To place merchandise inside a supermarket, shop or convenience store, register each actual shelf with `shelfFront(project, width, depth, kind)`. The host's project(u, v) returns [x, z] in metres. Positive v points into the aisle. Pass a stable array of those shelves in the current room.

```js
const theft = shoplifting(town, player, {
  location: () => room && { place: room.place, shelves: room.shelves },
  canAct: () => !paused && !inVehicle
})
// Bind start() to a deliberate action, offer() only checks availability.
if (theft.offer()) showTakeAction(() => theft.start())
// Call after town.step(dt). Bind cancel() to the cancel action.
theft.update()
```

Walking away, leaving the store or drawing a weapon interrupts the attempt. A completed theft adds goods to the normal loot inventory for resale. A clerk must see it to trigger a button alarm. Set town.observes(actor,x,z) to apply the host's field of view, room and obstacle checks. The grid still blocks sight. A separate robbery alarm remains possible under the regular robbery rules.

### npcbit integration

Character behaviour, queue gestures and per-character rendering budgets have moved to npcbit 0.2.0. Import CrowdBudget, TownResidents, checkoutCue, checkoutPoses and lookAtCounter from its web entry instead of getaway. The optional extraPoses argument of kimpactModels accepts the pose table. Existing Town crime, evidence, traffic and police APIs remain usable without npcbit. Attach one TownResidents adapter to existing actors. Do not separately submit a witness report in response to a noticed event.

Supply host settings to shoplifting as needed. For example, `catalog: { tools: ['Tools', 27] }` maps a shelf kind to a localized label and value. Provide a food entry for fallback or omit it to reject unknown items. The accepts(place) predicate selects venues. The accessible(shelf, player) predicate can check obstacles. Reach and maximum drift are measured in metres and duration and restock in simulation seconds. Keep stable shelf IDs within a venue when streaming creates new object snapshots.

</details>
