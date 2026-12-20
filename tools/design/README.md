# Design-match toolkit (identical-to-design screens)

Goal: each screen looks the same as the owner's design image at phone width.

Technique
1. Design images live in /downloads/design_NN-*.jpg (all 1600 px tall; widths 715 to 900). They are the owner's own artwork.
2. `mkbg.py build(NN, rects, out, blur)` erases the live text/UI from a design image (OpenCV inpaint) and writes a clean background to `assets/design/bg-*.jpg`. Keep art (logo, heart-globe, icons, cards, buttons); erase only text and things that must be live.
3. Coordinates: when you read positions off the image viewer, it shows the 1600 px height as about 1578, so multiply by 1.0139. Pass `coordScale={1.0139}` to DesignCanvas and give Box/DText/DInput/Hit the numbers you read.
4. `src/components/DesignCanvas.tsx`: `DesignCanvas` (scales the design to phone width), `Box`, `DText`, `DInput`, `Hit`, `useDesign()`.
5. Examples: `src/screens/WelcomeScreen.tsx`, `SignInScreen.tsx`, `CreateAccountScreen.tsx` (all four steps). Background recipes: `bgs-create.py`.
6. Compare: build web (`npx expo export --platform web --output-dir dist`), serve `~/webroot` (symlink to dist) on 8123, run a shoot script (see scripts/dev/shoot-create.mjs; it uses aria-labels on Hit/DInput), then `compose.py NN shot.png out.png` for design-left/app-right.
   `run.sh <cmd>` builds, serves, runs the command, stops the server.
Rules: keep his content verbatim; no fake social proof (replace sample names/counts with real profile data or real counts); local-only features stay honest (Unavailable labels, no pretending); free tools only.
Tests: `npx tsc --noEmit && npx jest` must stay green. Push after `git pull --rebase`.

Source images are in `tools/design/src/design_NN-*.jpg` (copy of the owner's 25 design images; mkbg.py and compose.py fall back to this folder when /downloads has none; run them from the repo root).
Map: 01 Store, 02 Create Account step 4 review, 03 Community, 04 Notifications, 05 Create Account step 1, 06 Exams & Quizzes, 07 Messages, 08 Clinical Cases, 09 Welcome, 10 Challenges, 11 Home, 12 Simulation Lab, 13 Levels & Courses, 14 Study Plan, 15 Academic Info, 16 Doctor Channels, 17 Study Plan week, 18 Profile, 19 Learning Path, 20 Settings, 21 Sign In, 22 Choose Role, 23 Library & Resources, 24 Forum, 25 Study Plan (phone shot, 715 wide).
