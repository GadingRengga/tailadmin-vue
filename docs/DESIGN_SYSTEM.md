# TailAdmin Design System

The project's visual identity follows TailAdmin, using Outfit and the existing components. [AGENTS.md](../AGENTS.md) defines work boundaries; the [component guide](COMPONENT_GUIDE.md) explains usage.

## Sources of truth

- `src/style.css`: color, typography, shadow, focus, and reduced-motion tokens/styles.
- `src/composables/useTheme.ts`: accent presets and theme switching.
- `index.html`: theme initialization before application mount and font loading.
- Existing components: actual sizes, variants, spacing, and interaction behavior.

Keep brand palette/preset changes synchronized across CSS, the composable presets, and initialization in `index.html` so colors match before and after mount. Do not introduce a second theme stylesheet or token system.

## Colors and surfaces

| Purpose | Token/pattern |
| --- | --- |
| Primary actions and active navigation | `brand-*`; base `brand-500`, button hover `brand-600`. |
| Text, borders, neutral backgrounds | `gray-*`. |
| Success | `success-*`. |
| Errors or destructive actions | `error-*`. Component APIs still use the `danger` variant. |
| Warnings | `warning-*`. |
| Information | `blue-light-*`. Component APIs still use the `info` variant. |
| Page background | `bg-gray-50 dark:bg-gray-900`. |
| Panels | `bg-white dark:bg-gray-900`; some floating panels use `gray-dark`. |
| Panel borders | `border-gray-200 dark:border-gray-800`. |
| Input borders | `border-gray-300 dark:border-gray-700`. |
| Headings/primary content | `text-gray-800` or `text-gray-900`, paired with suitable dark-mode styles. |
| Supporting text | `text-gray-500 dark:text-gray-400`. |

Do not use Tailwind's default emerald/rose/amber palette for new status indicators. Member avatars or categories may use other colors when they represent identity/category rather than status. Alternative accent presets remain supported; avoid hardcoded hex values in feature components.

## Typography

| Class | Size / line-height | Usage |
| --- | --- | --- |
| `text-theme-xs` | 12 / 18px | Metadata, hints, badges, tooltips. |
| `text-theme-sm` | 14 / 20px | UI content, labels, controls, and menus. |
| `text-theme-xl` | 20 / 30px | Values or section headings needing emphasis. |
| `text-title-sm` | 30 / 38px | Authentication headings and large statistics. |
| `text-title-md` | 36 / 44px | Authentication headings on wider screens. |
| `text-title-lg`, `xl`, `2xl` | 48/60, 60/72, 72/90px | Available tokens; use only when justified by the page. |

Existing admin page headings generally use `text-2xl font-semibold`; do not increase every heading to authentication-page sizes. Use `font-medium` for labels/actions and `font-semibold` for headings/important values. Table/financial numbers use `tabular-nums`. Avoid new arbitrary sizes when an appropriate token exists.

## Spacing, borders, and shadows

- Page sections generally use `space-y-6` or `space-y-8`; follow the related page.
- Standard panels use `rounded-2xl`, a 1px border, and `p-5 sm:p-6` padding through `BaseCard`.
- Inputs and buttons generally use `rounded-lg`; popup menus generally use `rounded-xl`. Header utility icon buttons are circular.
- The current header is 64px tall (`h-16`); the desktop sidebar is 290px wide or 90px when collapsed. Do not add manual page offsets that conflict with the layout.
- Use `shadow-theme-xs/sm/md/lg/xl` according to elevation. Tooltips use `shadow-tooltip`.
- Ordinary information panels do not need heavy shadows, lifting hover animations, glow, or decorative gradients.
- Container components own borders and padding. Avoid wrapping an already paneled component in another card unless grouping requires it.

## Interaction hierarchy

- Primary actions use `BaseButton variant="primary"`; secondary actions use `outline` or `secondary`; low-emphasis actions use `ghost`.
- Destructive actions use `danger`, with confirmation when deletion requires the product user's approval.
- Use `RouterLink` for navigation and `button` for actions. Do not nest buttons inside links or links inside buttons.
- Icon buttons need accessible names and tooltips when their meaning is unclear. Follow the header pattern rather than introducing a differently shaped/sized utility control.
- Informational cards must not have a cursor/hover treatment that implies they are clickable. Use semantic elements and clear action cues for interactive areas.
- Disabled states prevent actions, change the cursor, and reduce emphasis. `loading` on `BaseButton` disables the button; the caller still manages the async lifecycle.

## Focus, tooltips, and overlays

Focus uses the brand color at 4px thickness and 12% intensity through `shadow-focus-ring` or component ring classes. Do not remove focus indicators without providing a replacement. Invalid inputs use error-colored focus.

Composite inputs such as tag inputs place the focus ring on their container; avoid a second ring on the internal input. Preserve forced-colors and reduced-motion support in the base CSS.

`BaseTooltip` appears on hover or keyboard focus, rather than merely from automatic focus after opening a modal with the mouse. Do not replace it with a `title` attribute on controls already using tooltips. Connect the tooltip ID to the button through `aria-describedby`.

Modals/drawers use the shared overlay helper. Popups use the floating-panel helper; do not add a large z-index, a second scroll lock, outside-click handler, or focus trap to work around positioning issues. Preserve Escape, Tab order, and focus restoration to the trigger. Tooltips inside modals must remain in the appropriate overlay layer.

## Responsive behavior, language, and content

- Follow existing breakpoints and layout patterns. Prevent horizontal overflow across the entire page.
- Wide tables may have an internal horizontal scrolling region. Names, numbers, and controls must remain readable.
- Check desktop and phone layouts in light/dark modes for relevant visual changes. Do not only add `dark:` backgrounds without checking text, borders, hover, and focus.
- Use `@lucide/vue` icons, generally `h-4 w-4` in small controls and `h-5 w-5` in header icon buttons. Mark decorative icons with `aria-hidden="true"`.
- Add EN and ID keys in `useI18n.ts` for new translated UI. Translation coverage is incomplete; do not claim that the entire UI is automatically bilingual.
- Clearly label samples and simulations. Do not invent growth figures, production claims, provider integrations, or success notifications unsupported by real operations.
