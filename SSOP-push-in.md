# SSOP push-in

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Whether a visual is in view | the browser's IntersectionObserver entry | the visual's moving layer | `markWhileInView`, reading `entry.isIntersecting` | the presence of `data-in-view` on the layer | a layer running while out of view, or paused while in view, after the observer has spoken |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `markWhileInView` | an element | `element: Element` | `() => void`, the stop | `src/components/in_view.ts` |
| `PushIn` | `markWhileInView`, children | `{ children: ReactNode }` | the moving layer | `src/components/push_in.tsx`, `push_in.module.css` |
| `DayNight` | `PushIn` | unchanged | the two images inside the moving layer | `src/components/day_night.tsx` |

Edges: `PushIn` needs `markWhileInView`; `DayNight` needs `PushIn`.

Sort:

1. `markWhileInView`
2. `PushIn`
3. `DayNight`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `in_view.ts` | how the page learns a visual is in view: one shared observer, its options, the attribute it toggles | call it once per element, call the returned stop on unmount; the element gains and loses `data-in-view` |
| `PushIn` | the push-in motion: its scale, its duration, its easing, reduced motion | it fills its positioned parent, which must clip it |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| A visual is in view | `in_view.ts`, through `data-in-view` on the layer | `push_in.module.css` | the shared IntersectionObserver |
