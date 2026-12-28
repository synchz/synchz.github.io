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
- The copy button, the "copied" toast and the live region only ever show the result of the latest copy request, and only while the tab it was started on is still selected. A result that arrives after a tab change or after a newer copy request is dropped, and a tab change clears earlier feedback. Copying again from the same tab shows and announces the result each time.
- If the clipboard API rejects a write, the fallback copy runs only for the latest copy request on the page (across all three code blocks), and only while the tab it was started on is still selected. A request that is no longer current does not write to the clipboard through the fallback and does not report success. Without the clipboard API, the fallback copy runs at once on click.
- Without JavaScript, the code blocks show every sample with a visible label (the file name or clone method) and expose no tab controls. With JavaScript the code blocks look and behave as described above.
- When keyboard focus moves to an element that has not been revealed yet (by Tab, a command palette command or a mobile menu link), the element and all of its ancestors are fully opaque and unblurred at that moment, its focus outline is visible, and no entrance animation is hiding or moving it, its ancestors or its contents. Everything else keeps its normal scroll reveal.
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
  - Three interactive code blocks (hero telemetry and the clone commands for each project), each with tabs, a copy button, a polite live region and a visible "copied" toast.
  - Each code block keeps a copy request number. Starting a copy or changing the tab increases it and clears the button state, the toast and the live region. When a clipboard write finishes, its result is shown only if its number is still the latest and its tab is still selected, and the delayed live region message checks the number again before it is written. A click on the tab that is already selected is not a tab change.
  - The page also keeps one copy request number shared by all three code blocks, used only to decide whether a request may still write to the clipboard. When the clipboard API rejects a write, the fallback copy (`execCommand('copy')` on a hidden element) runs only if that number is still the latest, the code block's own number is still the latest and the original tab is still selected. Otherwise the request ends as failed without writing. The per-block numbers still decide what the button, toast and live region show. Without the clipboard API the fallback runs synchronously on click, so the request is always current at that point.
  - Without JavaScript, the tab bar (tabs and copy button) is hidden and every panel is shown under a static label with the file name or clone method. The labels are inside `<noscript>` elements, so they are not in the page when JavaScript runs. The panels keep their `tabpanel` role and are named after their file.
  - Stronger scroll reveals, a one-time headline glitch, section heading effects, a scroll progress bar, counters that count up, a portrait scan and parallax, pointer spotlight and tilt on cards for fine pointers, and cascades in lists, the mobile menu and the palette. All of them are finite or follow the visitor's own pointer or scrolling, and all are turned off with reduced motion.
  - Anything that receives focus is shown at once, so focus never lands on invisible or moving content. On every `focusin`, each scroll reveal block around the focused element that has not finished appearing gets the final revealed state with transitions turned off (a `now` class, removed again right after the style is applied), so there is no fade, delay, offset or blur. Then the entrance animations that hide or move content (heading glitch, row and code line cascades, project switch, mobile menu drop-in) are finished on the focused element, its ancestors and everything inside it. Blocks that are not on the focus path keep the normal scroll reveal and entrance effects, and reduced motion behaves as before.
- The SITE-01 accessibility code is kept unchanged, with one addition: if the palette was opened with Ctrl+K while focus was on the page body, dismissing it moves focus to the visible mobile menu button or the command button instead of leaving it on the body.

## Out of scope and known limits

- The repository has no automated test suite and no CI workflow, so no checks run automatically on pull requests. The checks for this feature were local headless browser checks, the same approach used for the previous homepage change (SITE-01).
- Without JavaScript, the featured project tabs (from SITE-01) are still shown as tab buttons that do nothing. Only the code blocks were changed for the no-JavaScript view.
- External link reachability was not verified.
- A clipboard API write that has already started cannot be cancelled by the page. The guard stops a stale request from writing through the fallback copy, but if an older native write succeeds after a newer copy, it can still replace the clipboard contents, and the order in which the browser completes native writes is not guaranteed. The checks below record that case without asserting it.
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

Focus visibility, copy feedback and the no-JavaScript view, checked at 390 px and 1440 px with normal motion. Each focus snapshot was taken in a `focusin` listener that runs right after the page's own handler, before the next frame. Another snapshot was taken right after the last key press, and for palette, menu and navigation jumps again 50 ms later (and 400 ms later for palette and menu jumps). It checked that the focused element and every ancestor have computed opacity 1 and no blur, that no opacity, transform, clip or filter animation or transition is running on the focused element, its ancestors or its contents, and that the element matches `:focus-visible` with a visible outline. The same checks were run against the first version of this change, where they failed as described below.

- Command palette from Home (Certifications, Skills, Links and MISSION_02, each on a fresh page with the target not yet revealed): the heading or project tab was fully visible with its outline. Before the fix, the heading was at opacity 0 and blurred when focus arrived, and still below full opacity after 400 ms.
- Mobile menu at 390 px (Enter on the menu button, rapid Tab to the Certs or Links link, Enter): the menu links and the destination heading were fully visible when focused. Before the fix, the links and the heading were at opacity 0 when focused.
- At 1440 px the mobile menu button is hidden, so the header navigation (Writing) and the side section index (Links) were used instead: Enter on the link, then rapid Tab into the unrevealed cards and directory rows. All were fully visible. Before the fix, all were at opacity 0 when focused.
- Rapid Tab into the hero code block (including an arrow key tab switch and Tab into the panel while its lines stream in) and into the project tabs, project code block, writing cards and directory rows: every focused element was fully visible, and no code line animation was running inside a focused panel. Before the fix, every element in an unrevealed block was at opacity 0 when focused.
- Copy feedback, with the clipboard write replaced by a promise the check resolves or rejects (and the fallback copy failing): a success or failure that finished after a tab switch showed nothing and announced nothing; when two requests finished in reverse order, only the newer result was shown and announced, including a newer failure followed by an older success, and across two tabs; three repeated copies from the same tab each showed the success state and set the live region message again. Before the fix, the stale results were shown and announced against the wrong tab.
- Without JavaScript: no code block tab or tab list was rendered or in the accessibility tree, Tab never reached a code block tab, and all nine samples were visible with their labels. With JavaScript the labels were not in the page and all three tab bars and nine tabs were present. Before the fix, the code block tabs were exposed without JavaScript and no sample had a label.

Clipboard contents, checked at 390 px and 1440 px. `navigator.clipboard.writeText` was replaced with promises the check resolves or rejects, and `document.execCommand('copy')` was replaced with a function that records the selected text and succeeds. A simulated clipboard keeps the text of the last successful write, and the check compares it with the selected tab's panel text and with what each code block shows. Each scenario ran on a fresh page:

- An older request rejects after a newer one succeeded: on another tab of the same block, on the same tab, and with the older one rejecting while the newer one is still pending. The clipboard kept the newer text, the fallback copy did not run, and the block showed and announced the newer copy.
- A tab change (and a change back to the original tab) before the request rejects: nothing was written to the clipboard and no feedback was shown.
- Two different code blocks (profile and a clone block, and two clone blocks): the older request in one block rejected after the newer request in the other block succeeded. The clipboard kept the newer block's text, the newer block showed its success, and the older block did not report success.
- Unchanged behavior: a single copy that succeeds, a single copy whose native write rejects and falls back (the fallback copied the current text and success was shown), three repeated copies with the last one falling back, a newer request in another block falling back while an older one is still pending, and the page without the clipboard API, where the fallback copied the text synchronously on click in two blocks one after the other.

On the changed page all of these passed at both widths. The same check against the previous version of this change (1ba9191) failed 15 assertions at each width, all in the stale request scenarios: the stale request's fallback copy wrote its own text (for example `profile.ts` over the newer `certs.json`, or the profile code over a newer clone command), and the success shown for the newer copy no longer matched the clipboard. The unchanged behavior scenarios passed there too.

All of the earlier checks were then run again on the changed page with no failures. They gave the same results as before, apart from timing samples of the typing terminal and the project tab check noted below. The page started the same number of animations during the scroll-through (62 at 390 px and 69 at 1440 px), and the reduced motion results were unchanged.

After the clipboard guard was added, all of the earlier checks and the focus, copy feedback and no-JavaScript checks were run again on the changed page at both widths with no failures. Apart from typing terminal timing samples, a server port in one recorded address, rounding in one tilt value and a focus outline flag that is not checked and varies between runs, the only difference was in the copy feedback check: the fallback copy ran once per width instead of twice, because a failed request that was dropped by a tab change no longer falls back.

SITE-01 accessibility fixes:

- A section command moved focus to the section heading with `tabindex="-1"` (About, Certifications, Skills, Home, Links), and a project command moved focus to the selected project tab. The section was positioned below the fixed header. The check that records the selected project tab after a project command now looks only at the project tab list, because the code block tabs also use the tab role. It recorded MISSION_02 at both widths.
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
- Consider adding automated checks on pull requests in a separate change.
