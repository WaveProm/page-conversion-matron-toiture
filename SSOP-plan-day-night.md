# SSOP plan day night

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Attic photographs | `public/attic-day.png`, `public/attic-night.png`, 2048 x 1360, the same shot | `PlanDayNight` | none, two literal paths in the module that shows them | two `Image` with `fill`, night after day | a night image that moves the day image, or a pair that does not cover the same box |
| Section visual | `PlanDayNight` | `SectionLayout` video block | none, props proved by the type checker | `video: ReactNode` | a visual that leaves the box the video held |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `PlanDayNight` | nothing | none | the day image filling its block, the night image over it, fading in and out on an 11 s cycle | `src/components/plan_day_night.tsx`, `src/components/plan_day_night.module.css` |
| `PlanSection` | `SectionLayout`, `PlanDayNight` | none | the plan section | `src/components/plan_section.tsx` |

Edges: `PlanSection` needs `PlanDayNight`.

1. `PlanDayNight`
2. `PlanSection`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `PlanDayNight` | which photographs the plan shows and how its day turns to night and back | place it in a positioned block, as the video before it |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| none, the cycle is a CSS animation with no state | | | |

## Amendments
