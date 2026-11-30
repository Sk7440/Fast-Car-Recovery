# design-reference

The approved Fast Car Recovery website design ("Deck & Chevron" system). Use it as visual reference only; **MASTER_PROMPT.md overrides it** wherever they differ.

## pages/

One `.dc.html` file per page or shared component. Template syntax:

- `{{ x }}` is a data hole.
- `<sc-for list="{{ items }}" as="i">` is a loop, and `<sc-if>` is a condition.
- `<dc-import name="Header">` includes `Header.dc.html`.
- The `class Component extends DCLogic` block at the end of a file holds the page's data and UI state.
- `hint-*` attributes are editor-only.

| File | Page |
|---|---|
| Main | Home (desktop) |
| HomeMobile | Home (390 px) |
| Services / Service / ServiceMobile | Services hub and detail |
| Areas / Area / AreaMobile | Areas hub and detail |
| Guides / Guide | Driver guides |
| About, Contact, ContactMobile | About and Contact |
| Header, Footer | Shared layout, including the mobile call bar |
| Styleguide | Design tokens and component rules |

Known changes the prompt makes to these pages:

- The service area is "All of Dubai", not "21 Dubai areas".
- The photo strip in Main is rebuilt (scroll bug).
- No unverified facts.

## images/

- **Real jobs.** Every file **without** the `stock-` prefix. Customer number plates are blurred.
- **Stock.** Files starting with `stock-`. Replace them when the client supplies real photos, and check the licence before launch.

## brand/

Logo "Tailgate", round 4, pending client approval. `fast-car-recovery-logo-board.png` shows the whole system and the rules for using it.

## screenshots/

Home page rendered at 1440 px and 390 px. The hero copy is already updated to Dubai-wide.
