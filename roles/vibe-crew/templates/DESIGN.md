---
version: alpha
name: Project name
description: Template. Not a rule until the project adopts a filled copy.
omitted: [colors, typography, spacing, rounded, motion]
---

# DESIGN.md

Start here. What the product should feel like: its character, color, type and wording. Template: copy to `docs/design/`, fill it from the running product, replace `name` and `description` above, and delete this line and the instructions below the table.

Document version: 0.1.0

## Overview

Who uses the product, what it should feel like and what it should never feel like.

| I want to | Read |
| --- | --- |
| Pick a color or type size, or write a label or message | This file |
| Arrange a screen, set spacing or adapt to a screen size | [LAYOUT.md](LAYOUT.md) |
| Choose a part, its size, placement or state | [UI.md](UI.md) |
| Decide how something behaves, moves, waits, fails or returns | [UX.md](UX.md) |
| See where the code differs from these rules | GAPS.md, once a gap is recorded |

Add Colors and Typography sections here, in that order, saying what each one is for and what it must not be used for. If the code already defines tokens, link that file and do not copy its values: copies go stale. Otherwise put real values in the front matter and remove each one you fill from `omitted`. Give the reason beside a rule so a case it did not foresee can still be judged.

## Voice & Content Strategy

- **Terms:** one name per concept, and the names to avoid.
- **Actions:** name the result, such as "Save changes".
- **Empty, loading and error text:** what happened, what is kept, what to do next.
- **Honest wording:** no invented urgency, scarcity, progress or guilt.
