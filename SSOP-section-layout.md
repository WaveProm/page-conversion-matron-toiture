# SSOP section layout

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Section video | `BackgroundVideo`, `PlanBackgroundVideo` | `SectionLayout` video block | none, props proved by the type checker | `video: ReactNode` | a section whose video sits behind its frame |
| Section content | `SavingsCalculator`, `PriceSection`, `PlanSection` | `SectionLayout` right column | none, props proved by the type checker | `children: ReactNode`, the title then the bento | a bento wider or narrower than the column the other two share |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `SectionLayout` | nothing | `video`, `children` | one section, video on the left half, content on the right half | `src/components/section_layout.tsx` |
| `BackgroundVideo` | `playUnattended` | none | a video filling its block | `src/components/background_video.tsx` |
| `PlanBackgroundVideo` | `playUnattended` | none | a video filling its block, loaded near its section | `src/components/plan_background_video.tsx` |
| `SavingsCalculator` | nothing new | unchanged | title and bento, inside laid out by its own width | `src/components/savings_calculator.tsx` |
| `PriceSection` | `SectionLayout`, `PlanBackgroundVideo` | none | the m² section | `src/components/price_section.tsx` |
| `PlanSection` | `SectionLayout`, `PlanBackgroundVideo` | none | the plan section | `src/components/plan_section.tsx` |
| `HomePage` | `SectionLayout`, `BackgroundVideo`, `MatronConstructionCalculator`, `PriceSection`, `PlanSection` | none | the page | `src/app/page.tsx` |

Edges: `PriceSection`, `PlanSection` and `HomePage` need `SectionLayout` and the videos.

1. `SectionLayout`, `BackgroundVideo`, `PlanBackgroundVideo`, `SavingsCalculator`
2. `PriceSection`, `PlanSection`
3. `HomePage`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `SectionLayout` | where a section's video and content sit, and the width every bento takes | pass the video, and the title with its bento as children |
| `SavingsCalculator` | how the calculator's inside folds to the width it is given | unchanged props |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| none new | | | |

## Amendments
- 2026-11-03: the calculator folds at 28rem and 32rem of its own width, so its fields sit side by side from a 1280 px screen and its cards two by two from 1440 px.
- 2026-11-03: the veil of each video is kept as it was.
- 2026-11-03: the veil of each video goes, by decision of the human relayed by Hypnos, and its wrapper with it.
