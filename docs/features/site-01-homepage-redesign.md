# SITE-01: Homepage redesign

## Requirement

Replace the homepage with the approved interactive cyberpunk design. The redesign must:

- Keep the existing page title, meta description, Open Graph social tags and favicon.
- Keep the links to the LeetCode DSA site (https://synchz.github.io/leetcode/).
- Remove the LeetCode problem counts from the homepage.
- Meet keyboard and motion accessibility expectations, including the following fixes made in this round:
  - After a navigation command in the command palette, keyboard focus moves to the destination.
  - When the command palette is dismissed without navigating, keyboard focus never returns to a hidden element.
  - After a link in the mobile menu is activated, keyboard focus moves to the destination section heading instead of the page body.
  - The single-character "/" keyboard shortcut is removed.
  - Decorative cursor blinking stops within five seconds.

## Use cases

- A visitor reads the profile: the hero, the About section, the certifications, and the focus areas and skills.
- A visitor browses the sections with the header navigation, the side section index, or the mobile menu on small screens.
- A keyboard or pointer user opens the command palette with the command button, Ctrl+K or Cmd+K, filters the commands, and jumps to a section or a featured project.
- A visitor switches between the two featured projects with the project tabs, using a pointer or the arrow, Home and End keys.
- A visitor opens external profiles (LinkedIn, GitHub, Medium, DEV, Hashnode and the LeetCode DSA site) from the page or from the command palette.

## Acceptance criteria

- The title, meta description, Open Graph tags and favicon are unchanged.
- Every LeetCode link points to https://synchz.github.io/leetcode/, and no LeetCode counts appear on the page.
- At 390 px and 1440 px viewport widths there are no console errors and no horizontal scrolling.
- The header navigation, side section index, mobile menu, command palette, project tabs and typing terminal work, and all images load.
- After a section command in the command palette, keyboard focus is on the destination section heading. The heading is focusable by script only and is not added to the Tab order.
- After a project command in the command palette, keyboard focus is on the selected project tab.
- When the command palette is dismissed without navigating (Escape, the close button or a click on the backdrop), focus returns to the element that opened it if that element is still visible.
- If the element that opened the palette is hidden or no longer in the page, for example a link in the mobile menu, which closes when the palette opens, focus moves to the mobile menu button when it is visible, and otherwise to the command button. Focus never returns to a hidden element and is not left on the page body.
- After a link in the mobile menu is activated with Enter, a click or a tap, the menu closes, the address shows the section fragment (for example `#skills`) and keyboard focus is on the destination section heading, so the next Tab continues from that section. This applies to every menu link, including Home. A click or tap does not show a focus outline on the heading.
- Pressing Escape while the mobile menu is open still closes the menu and returns focus to the mobile menu button.
- Moving focus after a palette command or a mobile menu link does not cause additional scrolling.
- Pressing "/" does not open the command palette, and the command button does not advertise "/" in `aria-keyshortcuts`. Ctrl+K, Cmd+K and the command button still open the palette.
- Decorative cursors stop blinking within five seconds and finish in the visible state. With `prefers-reduced-motion: reduce`, cursors do not blink at all.

## What was implemented

- A new single-file homepage (`index.html`) with inline styles and script, using the existing image assets in `assets/`.
- A fixed header with section navigation and a scroll spy that marks the current section, a side section index on wide screens, and a mobile menu on small screens.
- A hero with a typing terminal that keeps its size while typing, a replay button, and an immediate full render when reduced motion is preferred.
- A command palette built on the native `dialog` element, opened with the command button, Ctrl+K or Cmd+K. It offers filterable commands for sections, the two featured projects and external profiles, with arrow key selection and a focus trap.
- Featured projects presented as an accessible tab list with arrow, Home and End key support.
- Scroll reveal effects that are disabled when reduced motion is preferred.
- Accessibility fixes in this round:
  - Section commands move focus to the section heading, which receives `tabindex="-1"` when needed. Project commands move focus to the selected project tab. Both use `preventScroll` so that the focus move does not scroll the page. Dismissing the palette without navigating still returns focus to the opener, and external link commands keep returning focus to the opener.
  - Before focus is returned to the opener, the page checks that the opener is still in the document, not hidden and rendered. Opening the palette closes the mobile menu, so a mobile menu link that opened the palette is hidden by then. In that case, and whenever the opener is unavailable, focus moves to the mobile menu button if it is visible, and otherwise to the command button.
  - Activating a link in the mobile menu closes the menu, which hides the link that had focus. The link now navigates in the same way as a palette section command: the page updates the address fragment, scrolls to the section and moves focus to the section heading with `tabindex="-1"` and `preventScroll`. Clicks with a modifier key (Ctrl, Cmd, Shift or Alt) keep the default browser behaviour, for example opening the section in a new tab. The header navigation and the side section index are unchanged.
  - The global "/" shortcut and its `aria-keyshortcuts` entry were removed.
  - The cursor blink animation now runs four times (4.4 seconds in total) and then stays visible. The typing caret in the terminal is static and does not blink.

## Out of scope and known limits

- The repository has no automated test suite. The checks for this feature were local headless browser checks.
- External link reachability was not verified as part of these checks.
- The cursor blink starts when the page loads, so the terminal prompt cursor can already be static by the time the typing animation finishes.
- The previous `styles.css` and `app.js` files remain in the repository but are no longer loaded by the homepage.
- The live site after deployment has not yet been verified.

## Tests and evidence

Local headless browser checks were run against a local copy of the site at 390 px and 1440 px viewport widths. They covered:

- No console errors and no horizontal scrolling.
- Header navigation, the side section index and the mobile menu.
- The command palette: opening with the command button, Ctrl+K and Cmd+K; filtering; arrow key selection; running section, project and external link commands; and closing with Escape, the close button and the backdrop.
- Focus after palette commands: the destination heading after a section command, the selected project tab after a project command, and the opener after dismissal without navigating. The page scroll position after the focus move matched the destination position.
- Focus fallback from the mobile menu at 390 px: with the mobile menu open and focus on a menu link, pressing Ctrl+K and then dismissing the palette with Escape, the close button or the backdrop leaves focus on the visible mobile menu button, not on the hidden link and not on the page body. The same path followed by a section command or a project command still moves focus to the destination heading or the selected project tab.
- Focus after dismissal at 1440 px: focus returns to a visible header link or the command button that opened the palette. If the opener is removed from the page while the palette is open, focus moves to the command button, because the mobile menu button is not shown at that width.
- The same focus fallback checks were also run against the previous version of the page, where they failed as expected (focus was left on the page body or on a hidden element), which confirms that the checks detect the problem.
- Mobile menu links at 390 px: for each of the seven menu links, including Home, the menu was opened with the keyboard, the link was focused and Enter was pressed. In each case the address fragment matched the section, the menu was closed, focus was on the section heading with `tabindex="-1"`, the section was positioned below the fixed header and the next Tab moved to an element in or after that section. Mouse clicks and touch taps on the Skills and Home links gave the same result, with no focus outline on the heading. A Ctrl+click was not intercepted, and Escape in the open menu still returned focus to the mobile menu button.
- External link commands from the mobile menu at 390 px: with focus on a menu link, pressing Ctrl+K and running the GitHub or LeetCode DSA command opened the link and left focus on the visible mobile menu button, not on the hidden link and not on the page body. At 1440 px, the same command run from a header link returned focus to that link.
- The mobile menu link checks were also run against the page without this change, where focus was left on the page body after every menu link activation.
- Pressing "/" with focus on the page body and on the command button does not open the palette.
- The blink animation has an iteration count of four, a total duration of 4.4 seconds, no running blink animations after five seconds, and full opacity at the end. With reduced motion, the blink animation is disabled.
- Project tabs, the typing terminal, image loading, LeetCode link targets and the absence of LeetCode counts.

No failures were found in these checks against the current version of the page.

## Follow-ups

- Verify the live homepage after deployment.
- Confirm that https://synchz.github.io/leetcode/ still works.
