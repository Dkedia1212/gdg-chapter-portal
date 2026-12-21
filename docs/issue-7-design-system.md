# Issue #7 — Design system

**Figma file:** https://www.figma.com/design/ZZhPyPQWDfSXiX86nfO8SH/Untitled

**Figma page:** `Design system`

## Colour tokens

The CSS uses semantic `--portal-*` custom properties for runtime light/dark values and maps them into Tailwind CSS v4 theme tokens with `@theme`.

| Token | Light | Dark |
|---|---|---|
| Primary action | `#232323` | `#EAEAEA` |
| Primary hover | `#3D3D3D` | `#FFFFFF` |
| On primary | `#FFFFFF` | `#232323` |
| Focus | `#285AC7` | `#9FBBFF` |
| Canvas | `#F7F7F7` | `#181818` |
| Surface | `#FFFFFF` | `#232323` |
| Subtle surface | `#F3F3F3` | `#2D2D2D` |
| Divider | `#CFCFCF` | `#494949` |
| Control outline | `#767676` | `#929292` |
| Text | `#232323` | `#F5F5F5` |
| Muted text | `#585858` | `#C9C9C9` |
| Disabled background | `#EEEEEE` | `#363636` |
| Disabled text | `#676767` | `#B7B7B7` |
| Scrim | `#D8D8D8` | `#111111` |
| Success surface | `#EAF5ED` | `#193529` |
| Success text | `#205C37` | `#A5E3B8` |
| Warning surface | `#FCF2D9` | `#3A2B14` |
| Warning text | `#684800` | `#F6D58C` |
| Danger surface | `#FBEDEE` | `#3C2225` |
| Danger text | `#94252B` | `#FFB0B4` |
| Danger action | `#A12732` | `#FFAAA9` |
| Danger hover | `#801C26` | `#FFC4C1` |
| On danger | `#FFFFFF` | `#371014` |

## Typography

| Use | Size / line height | Weight |
|---|---:|---:|
| Page heading | 32 / 44 px | 700 |
| Section heading | 17 / 23 px | 600 |
| Body | 14 / 19 px | 400 |
| Small label | 12 / 17 px | 600 |
| Table text | 13 / 18 px | 500 |
| Metric | 25 / 35 px | 700 |
| Status label | 11 / 15 px | 600 |
| Metadata | 12 / 17 px | 400 |
| Control label | 13 / 18 px | 600 |

## Components and states

- **Buttons:** primary, secondary, tertiary, destructive; default, hover, disabled, loading.
- **Inputs:** text, password, dropdown, checkbox; default, focused, error, disabled.
- **Cards:** dashboard statistic, information/announcement, event.
- **Tables:** task/status rows, status labels (To do, In review, Completed, Due soon, Overdue), pagination, empty state.
- **Modals:** confirmation, form, blocking alert; define focus management and keyboard dismissal/behavior.

The stylesheet includes reusable starter classes for primary/secondary/tertiary/danger buttons, inputs, cards, tables, semantic status pills and modal surfaces. It also styles loading/disabled button states, invalid/disabled/focused inputs and table hover states. It also includes focus-visible styling and reduced-motion handling. These are implementation foundations; component-specific loading, error messaging, focus trapping and keyboard behavior still need to be implemented and tested in the relevant React components.

## Accessibility / contrast

A repeatable token-pair audit is provided at `scripts/contrast-audit.mjs`. It checks the documented primary text, muted text, status, button, disabled, focus and control-outline combinations in both themes. The expanded checked combinations pass: the weakest normal-text pairing in this audit is 4.88:1 (disabled label on disabled background), and the weakest non-text control-outline pairing is 4.24:1 (control outline on the light canvas), above the 3:1 non-text threshold. The control outline on the light surface is 4.54:1. These results apply only to the listed token pairings. This is a token-pair audit, not a guarantee for every arbitrary rendered combination. Before closing the issue, verify actual component foreground/background pairs and WCAG AA in the rendered UI.

## Tailwind CSS v4 integration

`client/src/index.css` contains:
- `@import 'tailwindcss';`
- `@custom-variant dark (&:where(.dark, .dark *));`
- Light and dark semantic CSS custom properties.
- `@theme` mappings for Tailwind colour and type-size utilities.
- Base focus, disabled and reduced-motion rules.
- Starter component classes for buttons, inputs, cards, tables and modals.

Add the `dark` class to the document root or an app-shell ancestor to activate the dark token set.

## Acceptance checklist

- [x] Primary, neutral, success, warning and danger palette documented with dark equivalents.
- [x] Type scale documented.
- [x] Button, input, card, table and modal designs and states documented in Figma.
- [x] Tailwind v4 `@theme` tokens added to the project stylesheet.
- [x] Expanded token-pair contrast audit for primary text, muted text, status, button hover, disabled, focus and control-outline pairs in both themes.
- [ ] Run the actual Vite production build after dependencies are installed.
- [ ] Verify all actual rendered component text and relevant UI contrast pairs in both themes.
- [ ] Implement and test complete component states (including loading, error, focus management and keyboard behavior) as components are built.

**Implementation status:** stylesheet and repeatable contrast audit added. Build/lint validation remains unverified because dependency installation timed out in the available environment; the available Node runtime was 22.16.0 while the lockfile resolves React Router 8.5.4, which requires Node >=22.22.0. The repository README specifies Node 24. The CSS dark theme and documented Figma dark token values do not represent a completed Figma variable mode. Visual screenshot review and human frontend/backend reviews remain outstanding.
