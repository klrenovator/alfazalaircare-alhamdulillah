# Image manifest

Every image on the site, what it shows, and where the file lives.

**Status:** AI-generated illustration. Not documentary photography of real jobs.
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

| File | Shows |
| --- | --- |
| `hero-technician.jpg` | Technician at an open wall unit in a bright living room, negative space on the left for the H1 |

### Optional hero video

`public/images/hero/hero-loop.mp4` — **not committed yet.**

The hero is built to use it the moment it exists:

- Requirement: H.264 MP4, muted, ≤ 2.5 MB, 8 seconds, 1280×720.
- It sits above the still as a decorative layer: `preload="none"`, no audio,
  `playsInline`, `motion-reduce:hidden`.
- The still image is the LCP element and stays visible even if the video is absent
  or fails to load. **The video must never be the LCP element.**
- Record or commission the clip, then drop it in at that path — no code change.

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

**Still missing — 2 of 12:**

```
switching-off.jpg   tripping.jpg
```

The session hit its image-generation limit. The component renders nothing for
these two, so nothing breaks. Generate them, drop them in `public/images/problems/`,
then uncomment the two entries in `problemImages` (in `components/media/illustration.tsx`)
and add their alt text to `problemImageAlt`. Two-minute job.

## Area images — `/images/areas/` — **PENDING**

Area pages are intentionally text-led: local building stock, local faults and access
rules. Stock imagery of a generic skyline would make every area look identical and
undermine the "unique content" rule in `docs/phase-3-owner-decisions.md` §5.

Recommendation: photograph three to five real jobs per batch-1 area when the owner is
on site, and use those instead of stock. Until then, no area image is better than a
fake one.
