# Design round v49 — 2026-12-11

Published gh-pages index-last (589d4d84), shell cache v49, AppEntry-b95eb165 (4,816,716 B). Live index verified on branch; Pages CDN may lag minutes.

## Shipped
- Desktop persistent sidebar (web ≥1024, 280dp) reusing the one ShellMenu (same 16 items, active pill, real unread badge, profile, Log Out); drawer unchanged on phone/tablet and self-suppresses on desktop; auth/public routes show no sidebar; bottom tabs kept on desktop (Flashcards/Tools/More have no sidebar entry). Compact rows under 980px height (still ≥44 touch).
- Shared Button primitive (primary/secondary/ghost/danger, sm/md/lg ≥44, disabled/loading/selected, focus ring, EN-first/AR-underneath, AA-verified pairs) + Card canonical variants default/raised/selected; 21 call sites migrated (Home, QuizRunner, LessonDetail teach-back, Settings, EmptyState); QuizOption Pressable.
- Study plan schedule/week/phone: pictured tiny-text canvases replaced with responsive native layout — stacked day cards on phone, 2-col grid at 768, 7-col week table ≥1024; no text <13, touch ≥44, Today/Selected/Completed labelled in words, Arabic RTL underneath.
- Stale screens.test EAGER list corrected (DrugReference/QuizRunner/StudyPlan/Settings/Profile eager since v48); prefetch test cache version v49.

## Verification
tsc clean. Targeted jest: desktopSidebar/sideDrawer/Button/studyPlanResponsive/studyPlanMessagesNotifications/navigation/accessibilityFixes/theme.contrast/screens/prefetch — all pass after the two stale-assertion fixes (93 tests in the combined run, 1 pre-existing stale failure fixed).
Local build screenshots at 320/390/844x390/768/1440/2560: zero horizontal overflow at every size; desktop sidebar visible ≥1024 only. Evidence: ~/workspace/your_files/nurseverse-design-evidence/.

## Honest score
Design 9.4 → 9.6. Not 10: artwork screens still a 480dp column on desktop; 241 sharedStyles button usages + 39 kit2 CTA usages remain unmigrated (Button is canonical, mass migration is follow-up); Glass vs Card parallel implementations; sticky study-plan headers may be neutralised by kit2 Screen overflow:hidden; no real-device notch/screen-reader check yet; Settings row sits at the sidebar scroll edge at 900px height.
Content 9.9, education 9.9, tech 9.5, community 3.6, monetization 3.2, global 7.2 → overall 7.3. No voice work.
