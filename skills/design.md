# PRism design system: ChaiUI

PRism uses [ChaiUI](https://ui.chaicode.com), the chaicode.com look. The tokens live in `app/globals.css`. Component docs: https://ui.chaicode.com/llms.txt

## Colour
- Dark is the default; light must also work. Use theme tokens (`bg-background`, `text-muted-foreground`, `border-border`), not hex values.
- The accent is highlight cream (`text-highlight`), for highlighted phrases.
- Orange is never a button, heading or status fill. It appears in the logo, link hovers (`hover:text-brand`), the badge glint, the footer hairline and the active filter segment.
- Status is coloured text with a thin outline (`Chip tone`): green done, yellow in progress, red failed.

## Type
- Manrope for text, Montserrat for card titles and the highlight phrase, Onest for the wordmark.
- Sentence case. Uppercase only for data labels such as table and footer column heads.
- One `<Highlight>` per paragraph.
- No em dashes in copy.

## Surfaces and layout
- `<Backdrop />` at the top of the page.
- Cards: warm hairline, faint fill, no shadow.
- One content width, `max-w-6xl`.

## Components
- Reuse `components/ui` and `components/chaiui` before writing a new one.
- Buttons: `solid` once per screen for the main action, `outline` beside it, the default (`soft`) on cards, `destructive` to open a confirm dialog.
- Destructive actions use `ConfirmDialog`, which says what will happen and focuses the safe choice.

## Accessibility and motion
- Label every field and icon-only button.
- Respect `prefers-reduced-motion`.
- Check both themes and a 375px screen with no sideways page scroll.
