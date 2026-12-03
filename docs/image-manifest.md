# Image manifest

Every image on the site, what it shows, and where the file lives.

**Status:** Complete — 26 images. AI-generated illustration, not documentary
photography of real jobs.
Every image carries an "Illustrative image" label wherever a caption is shown, and
alt text describes **what is shown** rather than claiming a past customer or address.
See `docs/phase-3-owner-decisions.md` §3 for the rule this enforces.

**Replacing with real photos:** drop the file in at the same path, keep the aspect
ratio, and no code changes are needed. Real job photography will beat illustration on
both trust and image search.

---

## Service images — `/images/services/`

Used on the service detail page (16:9 hero) and the services index (16:9 card).

| File | Shows | Used by |
| --- | --- | --- |
| `installation.jpg` | Technician mounting a new indoor unit on a bracket, insulated copper run | Installation |
| `servicing.jpg` | Gloved hands removing a dusty filter during a routine service | Routine servicing |
| `chemical-wash.jpg` | Unit cover removed, protective sheeting, pressure sprayer | Chemical wash |
| `chemical-overhaul.jpg` | Indoor unit off the wall on a protective sheet, coil exposed | Chemical overhaul |
| `repair.jpg` | Multimeter on an open unit's wiring during diagnosis | Repair |
| `gas-top-up.jpg` | Manifold gauges connected to an outdoor condenser's service valves | Gas top-up |
| `maintenance.jpg` | Ceiling cassette being serviced above office desks | Maintenance plan |
| `residential.jpg` | Bedroom unit above a protected bed | Residential service |
| `commercial.jpg` | Restaurant cassette being cleaned before opening | Commercial service |

## Hero — `/images/hero/`

The homepage hero is a full-bleed backdrop that cross-fades three frames: indoor
installation → outdoor compressor → water-jet chemical wash. It covers the whole
hero on a phone as well as on a desktop, and the copy sits on top of it behind a
navy scrim tuned so the photo stays visible and the text stays legible.

| File | Shows |
| --- | --- |
| `hero-indoor-install.jpg` | Technician on a stepladder mounting a wall-mounted indoor unit, KL skyline through the windows — frame 1, the LCP image |
| `hero-outdoor-unit.jpg` | Harnessed technician fitting an outdoor condenser to a balcony wall bracket, city below — frame 2 |
| `hero-chemical-wash.jpg` | Coil exposed, plastic sheeting and bucket, pressure sprayer washing the coil — frame 3 |
| `hero-technician.jpg` | Legacy still from the previous hero layout; still used as the Open Graph image |
| `hero-loop.mp4` | Legacy clip from the previous hero layout, not used by the current hero |

Wiring: `components/media/hero-backdrop.tsx` renders the frames, `heroFrames` in
`components/media/illustration.tsx` lists them. The first frame is `preload`ed and
`fetchPriority="high"`; the other two are lazy. `prefers-reduced-motion` or
`saveData`/2G freezes the sequence on frame one.

### Optional hero video

Drop a real clip at `public/images/hero/aircon-hero.mp4` and the hero plays it over
the stills automatically — no code change. `home-hero.tsx` checks for the file at
build time (`existsSync`), so nothing is requested while it is absent.

- Requirement: H.264 MP4, muted, ≤ 4 MB, 8–12 seconds, 1920×1080, no burnt-in text.
- Ideal content: the same three beats as the stills — indoor unit going up, the
  outdoor condenser being fitted, then the water-jet coil wash.
- It is decorative only: `preload="none"`, no audio, `playsInline`, skipped for
  reduced-motion users and metered connections, and it fades in only once it is
  actually playing.
- The first still remains the LCP element and is also the poster. **The video must
  never be the LCP element.**

## Problem images — `/images/problems/`

One per problem page (16:9 hero on the detail page, 3:2 card on the problems index).

| File | Shows | Used by |
| --- | --- | --- |
| `not-cooling.jpg` | Unit running with the flap open in a warm room, standing fan alongside | Air-cond not cooling |
| `water-leaking.jpg` | Drip from an indoor unit onto a brown wall stain, bucket catching it | Leaking water |
| `not-turning-on.jpg` | Dark display, remote on the bed, no power | Not turning on |
| `noisy.jpg` | Condenser on a rusted bracket with a worn rubber foot | Noisy unit |
| `bad-smell.jpg` | Open panel showing dark mould on blower wheel and coil | Smells bad |
| `freezing.jpg` | Frost and ice across the evaporator coil and pipework | Freezing up |
| `weak-airflow.jpg` | Vent barely moving a light curtain | Weak airflow |
| `compressor.jpg` | Service panel off, compressor and terminals exposed, clamp meter attached | Compressor fault |
| `pcb.jpg` | Removed board with a burn mark and bulging capacitor | PCB fault |
| `remote.jpg` | Remote with the battery cover open, corroded contacts | Remote not working |
| `switching-off.jpg` | Unit with a dark display after shutting itself off, someone looking up at it | Switching off by itself |
| `tripping.jpg` | Open distribution board, one circuit breaker tripped down | Tripping electricity |

**Complete — 12 of 12.** Every problem page has its own image.

## Area images — `/images/areas/` — **PENDING**

Area pages are intentionally text-led: local building stock, local faults and access
rules. Stock imagery of a generic skyline would make every area look identical and
undermine the "unique content" rule in `docs/phase-3-owner-decisions.md` §5.

Recommendation: photograph three to five real jobs per batch-1 area when the owner is
on site, and use those instead of stock. Until then, no area image is better than a
fake one.
