# SITE-02: Homepage cyber-v3 design

## Requirement

Replace the homepage with the approved cyber-v3 design. cyber-v3 builds on the cyberpunk homepage from [SITE-01](site-01-homepage-redesign.md) and adds interactive code blocks and stronger motion. The change must:

- Keep the existing page title, meta description, color scheme, Open Graph tags, favicon, character set, viewport and language.
- Remove the preview `noindex` tag.
- Load every image from `assets/` in this repository.
- Keep the links to the LeetCode DSA site (https://synchz.github.io/leetcode/) and show no LeetCode problem counts.
- Carry over every accessibility fix from SITE-01 and keep it working with the new motion and code blocks.
- Change only `index.html` apart from documentation. `styles.css`, `app.js`, `favicon.svg`, `.nojekyll` and `assets/` stay as they are.

## Use cases

- A visitor reads the profile: the hero, the About section, the certifications, and the focus areas and skills.
- A visitor browses the sections with the header navigation, the side section index, or the mobile menu on small screens.
- A keyboard or pointer user opens the command palette with the command button, Ctrl+K or Cmd+K, filters the commands, and jumps to a section or a featured project.
- A visitor switches between the two featured projects with the project tabs, using a pointer or the arrow, Home and End keys.
- A visitor switches between the tabs of a code block (`profile.ts`, `certs.json` and `skills.yml` in the hero, and HTTPS, SSH and GitHub CLI clone commands for each project) and copies the visible code with the copy button.
- A visitor who prefers reduced motion gets the full content at once, without animation.
- A visitor opens external profiles (LinkedIn, GitHub, Medium, DEV, Hashnode and the LeetCode DSA site) from the page or from the command palette.

## Acceptance criteria

Page and content:

- The title, meta description, color scheme meta, Open Graph tags, favicon link, character set, viewport and `lang` are the same as before. There is no `robots` meta tag and no preload link.
- All three images (headshot and two certification badges) load from `assets/`, and their `width` and `height` attributes match the image files.
- The certification badges look the same as in the cyber-v3 preview.
- The logo reads "PRIKSHIT" and the headline reads "Senior Software Engineer".
- Every LeetCode link points to https://synchz.github.io/leetcode/, and no LeetCode counts appear on the page. There are no employer, client or bot names and no open-to-work or rate wording.
- There are no dead links: no `#` links and no in-page links to missing targets.
- At 390 px and 1440 px viewport widths there are no console errors, no failed requests and no horizontal scrolling.

Behavior:

- The header navigation, side section index, mobile menu, project tabs, command palette and typing terminal work.
- Each code block is a tab list with one selected tab, a roving `tabindex`, and arrow, Home and End key support. The copy button copies the visible panel text, keeps focus, and announces the result in a polite live region. A failed copy is announced too, without a dialog.
- Hover and scroll effects run, and none of the animations repeats forever.
- With `prefers-reduced-motion: reduce`, nothing animates, all content is shown at once, the terminal text is complete and the counters show their final values.

Accessibility fixes carried over from SITE-01:

- After a section command in the command palette, keyboard focus is on the destination section heading. The heading gets `tabindex="-1"`, so it is focusable by script only and is not added to the Tab order. The focus move uses `preventScroll`.
- After a project command in the command palette, keyboard focus is on the selected project tab.
- When the command palette is dismissed without navigating (Escape, the close button or a click on the backdrop), focus returns to the element that opened it if that element is still visible.
- If the element that opened the palette is hidden or no longer in the page, focus moves to the mobile menu button when it is visible, and otherwise to the command button. This includes a mobile menu link, which is hidden once the palette opens and closes the menu, and a palette opened with Ctrl+K while focus is on the page body. Focus never returns to a hidden element and is not left on the page body.
- After a link in the mobile menu is activated, the menu closes, the address shows the section fragment and keyboard focus is on the destination section heading. Escape in the open mobile menu returns focus to the mobile menu button.
- Pressing "/" does not open the command palette, and the command button's `aria-keyshortcuts` is `Control+K Meta+K`. Ctrl+K, Cmd+K and the command button open the palette.
- Decorative cursors stop blinking within five seconds and finish in the visible state. With `prefers-reduced-motion: reduce`, cursors do not blink at all.

## What was implemented

- `index.html` is replaced with the cyber-v3 page, a single file with inline styles and script. Compared with the cyber-v3 preview, only these lines differ:
  - The head uses the existing title, meta description, color scheme, Open Graph tags, favicon, character set and viewport. The preview `noindex` tag, preview title and empty favicon are removed.
  - The headshot uses `assets/prikshit-headshot.jpg`, which is the same file as the preview headshot.
  - The badges use the existing `assets/claude-certified-developer.png` and `assets/claude-certified-associate.png` files (672 × 352, with transparent sides) with `width="672" height="352"`. The badge image rule adds `object-fit: cover` and `object-position: 50% 50%`, as in SITE-01. The center 352 × 352 area of each file is pixel-identical to the square badge used by the preview, so no new image files are added.
- New in cyber-v3 compared with SITE-01:
  - Three interactive code blocks (hero telemetry and the clone commands for each project), each with tabs, a copy button, a polite live region and a visible "copied" toast. Without JavaScript all panels are shown and the copy button is hidden.
  - Stronger scroll reveals, a one-time headline glitch, section heading effects, a scroll progress bar, counters that count up, a portrait scan and parallax, pointer spotlight and tilt on cards for fine pointers, and cascades in lists, the mobile menu and the palette. All of them are finite or follow the visitor's own pointer or scrolling, and all are turned off with reduced motion.
  - Anything that receives focus inside a block that has not been revealed yet is shown at once, so focus never lands on invisible content.
- The SITE-01 accessibility code is kept unchanged, with one addition: if the palette was opened with Ctrl+K while focus was on the page body, dismissing it moves focus to the visible mobile menu button or the command button instead of leaving it on the body.

## Out of scope and known limits

- The repository has no automated test suite. The checks for this feature were local headless browser checks.
- External link reachability was not verified.
- No screen reader, real touch device or real mouse was used. Live region announcements were checked through the DOM. Headless Chrome reports no fine pointer, so the tilt check forces that media query on a separate page.
- Only headless Chrome was used. Other browsers were not checked.
- The cursor blink starts when the page loads, so the terminal prompt cursor can already be static by the time the typing animation finishes.
- The previous `styles.css` and `app.js` files remain in the repository but are not loaded by the homepage.
- A CSS comment in `index.html` still names the design concept the code block style came from. It has no effect on the page.
- The live site after deployment has not yet been verified.

## Tests and evidence

A local copy of the site was served on 127.0.0.1 and checked in headless Chrome at 390 px and 1440 px viewport widths. The same checks used for SITE-01 were run again, together with checks for the new code blocks and motion. No failures were found. They covered:

- Head tags: the title, meta description, color scheme, Open Graph tags, favicon, character set, viewport and `lang` match the previous homepage exactly. There is no `robots` meta tag and no preload link.
- No console errors, no failed requests and no responses with an error status. Apart from the page itself, the only hosts requested are the Google Fonts hosts.
- All three images load from `/assets/`, and their `width` and `height` attributes match the image files. The rendered badges were compared with the cyber-v3 preview at both widths, at 1× and 2× pixel density, at rest and with the hover transform applied. All of them were pixel-identical. Full-page screenshots with reduced motion were also pixel-identical to the preview at both widths.
- No horizontal scrolling during a full scroll-through, and no element outside the viewport.
- No dead links. Every LeetCode link points to https://synchz.github.io/leetcode/, no LeetCode counts appear, the logo reads "PRIKSHIT" and the headline reads "Senior Software Engineer".
- Header navigation and scroll spy, the side section index, the mobile menu (open, close on a link and close with Escape), and the project tabs with arrow keys.
- The command palette: opening with the command button, Ctrl+K and Cmd+K; filtering; arrow key selection; the no-match state; running section, project and external link commands with the keyboard and the pointer; and closing with Escape, the close button and the backdrop.
- The typing terminal finishes with the full text, and the text is complete without JavaScript and with reduced motion.
- Code blocks: tab semantics, roving `tabindex` and arrow, Home and End keys in all three blocks. The copy button copies exactly the visible panel text, keeps focus and announces "Copied" in a polite live region. With the clipboard unavailable, the failure is announced without a dialog.
- Motion: no infinite animations. During the same scroll-through, the new page started 62 animations at 390 px and 69 at 1440 px, compared with 3 on the previous homepage. Tilt applies on hover when a fine pointer is reported.
- Reduced motion: no running animations, all content revealed, no tilt, no headline glitch, final counter values, complete terminal text with the replay button hidden, and no animation when a code tab is switched or the palette opens.

SITE-01 accessibility fixes:

- A section command moved focus to the section heading with `tabindex="-1"` (About, Certifications, Skills, Home, Links), and a project command moved focus to the selected project tab. The section was positioned below the fixed header.
- Dismissing the palette with Escape or the close button returned focus to the command button that opened it. At 1440 px, Escape, the close button and the backdrop returned focus to the header link that opened it, and an external link command returned focus to the link that opened the palette.
- At 390 px, with focus on a mobile menu link, opening the palette with Ctrl+K and dismissing it with Escape, the close button or the backdrop left focus on the visible mobile menu button. An external link command from a menu link did the same. Section and project commands from that state still moved focus to the heading or the project tab.
- With the mobile menu closed and focus on the page body, Ctrl+K or Cmd+K followed by Escape left focus on the mobile menu button at 390 px and on the command button at 1440 px. The previous homepage left focus on the page body in this case.
- Mobile menu links at 390 px: for each of the seven links, including Home, Enter closed the menu, set the address fragment and moved focus to the section heading, and the next Tab continued in that section. Clicks and taps on the Skills and Home links gave the same result, with no focus outline on the heading. Escape in the open menu returned focus to the menu button.
- Pressing "/" on the page body and on the command button did not open the palette, and `aria-keyshortcuts` is `Control+K Meta+K`.
- All three blinking cursors have four iterations ending at 4.4 seconds. Five seconds after loading, none of them was animating and all were fully visible. With reduced motion, they had no animation.

## Follow-ups

- Verify the live homepage after deployment, including the copy button over HTTPS.
- Confirm that https://synchz.github.io/leetcode/ still works.
- Consider removing the unused `styles.css` and `app.js` in a separate change.
