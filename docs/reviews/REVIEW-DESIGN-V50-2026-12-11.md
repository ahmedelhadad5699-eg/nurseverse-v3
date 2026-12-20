# Design round v50 — 2026-12-11

Published gh-pages index-last (38a66fcc), shell cache v50, AppEntry-757b8d25 (4,816,910 B). Branch index verified referencing new AppEntry; Pages CDN may lag minutes.

## Shipped
- Desktop business screens: Store/Partners/Owner/Instructor/DoctorChannels/Hospital/Certificate widen to CONTENT_WIDTH.wide (1200) at ≥1024 with 2–3 column card grids; PageShell/DetailFrame gained a `wide` variant so Store/Partners/DoctorChannels escape the 960 cap. Phone/tablet unchanged.
- Button migration: 37 action-button sites migrated to unified Button in Profile/Community/Forum/Challenges/Notifications/Messages; 15 card/row/chip sites intentionally left. Forum test helper now finds Pressable.
- Component polish: invisible cyan-on-cyan focus rings fixed (white focus on selected Chip/QuizOption/flipped Flashcard), reserved 2dp borders, 44pt floors, SearchBar 16px input (iOS zoom) + RTL, SectionHeader Arabic mirror, StatCard/ProgressRing long-value step-down, Card accessibilityLabel no longer dropped.

## Verification
tsc clean. Targeted jest forumSocial/prefetch/accessibilityFixes/Button/partners/owner/instructor 49/49; children reported accessibility+flashcard+state+focus+Button 49/49, contrast/responsive 26/26, phase2/3/navigation 26+. Local build screenshots 320/390/768/1440/2560: zero horizontal overflow. Evidence: ~/workspace/your_files/nurseverse-design-evidence/home-v50-*.png.

## Honest score
Design 9.6 → 9.7. Not 10: ~200 sharedStyles/kit2 button usages still unmigrated outside this round's screens; Glass vs Card parallel implementations; grid last-row stretch; no real-device notch/screen-reader check; Ahmed's phone confirmation pending.
Content 9.9, education 9.9, tech 9.5, community 3.6, monetization 3.2, global 7.2 → overall 7.3. No voice work.
