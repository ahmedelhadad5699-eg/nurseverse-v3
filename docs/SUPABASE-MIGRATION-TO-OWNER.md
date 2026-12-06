# NurseVerse V3 — Moving Supabase to Ahmed's own account

**Who this is for:** Ahmed (the owner). No programming needed — every step is
clicking in the Supabase dashboard and copy-pasting files that already exist
in this repo. Nothing here costs money and no bank card is needed.

**Why:** The app currently talks to the Supabase project
`tqdoaoubsiidslemwnpf.supabase.co`. That project may belong to another
agent's account (Instinct). The owner of NurseVerse must own the backend:
whoever owns the Supabase project controls every account, every score and
the publish gate. This document gets the backend under Ahmed's account,
either by confirming the current project is already his, or by creating a
new free project and pointing the app at it.

**Honest status before you start (checked 2026-12-06):**

- Sign-in, progress sync, clinical-review records, certificates and the
  Owner Console already have client code. They work as soon as the SQL
  files below are applied to a project and the app points at it.
- Community (forum/groups) and competitions are **local-first today**:
  posts, teams and scores save on the device, and the sync clients in
  `src/community/remote.ts` / `src/competitions/remote.ts` are wired into
  the UI. Applying `db/schema-v5.4-community-competitions.sql` creates the
  server tables; after that, signed-in users sync to them. Until then the
  app reports the backend as not switched on and keeps data on-device.

---

## Step 0 — The two keys, in plain words

Supabase gives every project two kinds of keys (Project Settings → API):

| Key | What it is | Rule |
| --- | --- | --- |
| **Publishable / anon key** (`sb_publishable_…`) | Identifies the project to the app. It ships inside the app and is public by design; the database rules (RLS) are what protect the data. | Safe to paste into the app config and to show Muse. |
| **Secret / service-role key** (`sb_secret_…`) | Full admin access, bypasses all database rules. | **Never** paste it into the app, into chat, or into any file in this repo. It stays in the dashboard only. |

If any step below ever asks for the secret key, stop — that step is wrong.

---

## Step 1 — Is the current project already yours? (5 minutes)

1. Go to <https://supabase.com/dashboard> and sign in with **your own**
   email / GitHub account (the one you control — if you have never created
   a Supabase account, you do not have one yet; that already answers the
   question, go to Step 2).
2. Look at the project list. You are looking for a project whose reference
   is exactly `tqdoaoubsiidslemwnpf` (open a project → Project Settings →
   General shows the reference ID; the project URL is
   `https://<reference>.supabase.co`).
3. **If you see it:** the project is yours. Skip to Step 3 and apply only
   the files that are not applied yet (Step 3 explains how to tell).
4. **If you do not see it:** the project belongs to someone else's account.
   Do not try to get its password or secret key. Go to Step 2 and create
   your own — it is free and takes about ten minutes.

> Tip: also check you are looking at the right organization — the dashboard
> has an organization switcher at the top left. Check every organization
> you belong to before concluding.

---

## Step 2 — Create your own free project (only if Step 1 said "not yours")

You must do this yourself, signed in as you — nobody can create your
account for you, and that is exactly the point.

1. Go to <https://supabase.com/dashboard> → **Sign up** (email or GitHub).
   Free plan, no card.
2. **New project** → name it `nurseverse-v3`, choose a strong database
   password and **save that password in your own password manager** (you
   will rarely need it; the app never uses it). Pick the region closest to
   your learners (e.g. Canada / US East) — it cannot be changed later.
3. Wait for the project to finish provisioning (a couple of minutes).
4. Note down two values from **Project Settings → API**:
   - **Project URL** — looks like `https://<your-reference>.supabase.co`
   - **Publishable key** — starts with `sb_publishable_`
   These two are the only values Muse needs from you. Do **not** copy the
   secret key anywhere.
5. Free-plan notes, so there are no surprises: the free plan allows a
   small number of active projects, and a free project **pauses after
   about a week with no activity** (you un-pause it with one click in the
   dashboard; data is kept). While learners use the app daily this is not
   an issue.

---

## Step 3 — Apply the SQL files, in this exact order

In the dashboard open **SQL Editor → New query**. For each file below:
open the file in this repo, copy **all** of it, paste, press **Run**, wait
for "Success", then move to the next. One file at a time, in order — later
files build on earlier ones.

Every file is **idempotent**: running it twice is safe. So if you are not
sure whether a file was already applied (Step 1 case), just run it again.

| # | File | What it creates |
| --- | --- | --- |
| 1 | `db/schema.sql` | Base: profiles, lesson progress, activity days, quiz attempts, review items (+ RLS). |
| 2 | `db/schema-v4.sql` | Competency engine, question bank, content tables. |
| 3 | `db/schema-v4.1-ai.sql` | AI usage ledger (counts only, no prompt text). |
| 4 | `db/schema-v4.2-clinical-reviews.sql` | `reviewer_roles` + append-only `clinical_reviews` (the publish trail). |
| 5 | `db/schema-v4.3-instructor.sql` | Cohorts, assignments, instructor access rules. |
| 6 | `db/schema-v4.4-students.sql` | Student profiles + add-student-by-email function. |
| 7 | `db/schema-v4.5-provenance.sql` | Provenance columns on competency records. |
| 8 | `db/schema-v4.6-quiz-assignments.sql` | Allows quiz assignments. |
| 9 | `db/schema-v4.7-ownership-defaults.sql` | Ownership defaults from the signed-in token. |
| 10 | `db/schema-v4.8-server-timestamps.sql` | Server-side timestamps (device clock cannot fake them). |
| 11 | `db/schema-v4.9-invite-student.sql` | Instructor creates a student account with a one-time password. |
| 12 | `db/schema-v5.0-content-audit.sql` | Reviewer credentials + append-only content audit trail. |
| 13 | `db/schema-v5.1-authoring.sql` | Review trail covers cases/exams/remediation + restore decision. |
| 14 | `db/schema-v5.2-certificates.sql` | Publicly checkable certificates. |
| 15 | `db/schema-v5.3-owner-publish.sql` | **Owner role + publish gate** (approved → published, owner reject with reason). |
| 16 | `db/schema-v5.4-community-competitions.sql` | **Community + competitions tables** (forum, groups, teams, results, leaderboard view). |
| 17 | `db/schema-v5.5-account-deletion.sql` | **Account deletion RPC** (`delete_my_account()`, authenticated user only). |

Do **not** run the `db/qa-*.sql` files as part of setup — they are
read-only QA checks (and a cleanup) for verifying RLS afterwards, not
schema. `qa-01-structure.sql` is safe to run any time to see table/policy
counts.

### Step 3b — Seed the community groups (one paste)

After file 16, the `community_groups` table exists but is empty, and group
joins/posts reference it. Paste this once in the SQL Editor (these are the
real specialty track ids from `src/data/specialties.ts` — no invented
groups, no seed posts/teams/scores):

```sql
insert into public.community_groups (slug, name, name_ar) values
  ('icu',    'Critical Care (ICU)',    'العناية المركزة'),
  ('emerg',  'Emergency',              'الطوارئ'),
  ('peds',   'Pediatrics',             'طب الأطفال'),
  ('ob',     'Obstetrics & Maternity', 'التوليد والأمومة'),
  ('mh',     'Mental Health',          'الصحة النفسية'),
  ('comm',   'Community Health',       'صحة المجتمع')
on conflict (slug) do nothing;
```

### Step 3c — Auth settings in the dashboard

In **Authentication → URL Configuration**:

- **Site URL:** `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/`
- **Redirect URLs:** add both
  - `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/`
  - `nurseverse://oauth` (the phone app's return address)

Without these, confirmation/reset emails land on a 404 and social sign-in
cannot return to the app. Email/password sign-in works with no further
setup. Google/Facebook sign-in additionally needs each provider switched
on under **Authentication → Providers** with its own client ID/secret from
Google/Meta — on a brand-new project they are off, and the app must not
claim otherwise (see Step 5, `SOCIAL_PROVIDERS_LIVE`).

---

## Step 4 — Give yourself the owner role

The owner role is what opens the Owner Console and the publish gate. It is
granted in the database only — the app can never grant it, by design.

1. First create your account **in the app** (Create Account with your
   email + password) and confirm the email. The account must exist before
   it can hold a role.
2. In the dashboard: **Authentication → Users** → find your email → copy
   your **User UID** (a long `xxxxxxxx-xxxx-…` value).
3. SQL Editor → paste this, replacing the two placeholders (keep the
   quotes), and Run:

```sql
insert into public.reviewer_roles (user_id, display_name, role)
values ('<your-user-uid>', '<your display name>', 'owner')
on conflict (user_id) do update
  set role = 'owner', display_name = excluded.display_name;
```

The display name matters: review decisions are signed with exactly this
name, and the database refuses a decision signed with any other name.

---

## Step 5 — Point the app at your project

Give Muse the two values from Step 2.4 (Project URL + publishable key —
never the secret key), or edit them yourself. There is **one** file that
matters, plus optional build-time variables:

**`src/backend/config.ts`** — change exactly these two lines:

```ts
export const SUPABASE_URL = 'https://<your-reference>.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_<your publishable key>';
```

Everything else reads from there: progress sync and social sign-in
directly; student/instructor/reviews/owner/certificates through
`apiConfig()` in `src/reviews/remote.ts`, which falls back to this file.

Two related switches in the same file:

- `SOCIAL_PROVIDERS_LIVE` — set to `false` on a new project until Google
  is actually enabled under Authentication → Providers (Step 3c);
  `FACEBOOK_LIVE` stays `false` until the Meta app is Live. Leaving them
  `true` while the provider is off makes the sign-in button fail — the app
  must never promise a sign-in that is not switched on.
- `OAUTH_REDIRECT` (`nurseverse://oauth`) does not change.

**Optional build-time variables** (only if a build sets them; they override
the config file, so they must match the new project or be removed):
`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_APP_KEY`, and
`EXPO_PUBLIC_AI_PROXY_URL` (the AI proxy Edge Function — if the new
project should host it, it must be redeployed there per
`supabase/README.md`, with its model key set as a function secret in the
dashboard; until then the web AI assistant will report itself unavailable
rather than fake an answer).

After the config change, the app must be rebuilt/republished through the
normal pipeline (coordinator's job, with your go-ahead) — installed copies
keep talking to the old project until they update.

---

## Step 6 — Verify it works (10 minutes, in this order)

1. **Tables:** Dashboard → Table Editor shows the tables from Step 3,
   including `reviewer_roles`, `forum_posts`, `competition_teams`. Or run
   `db/qa-01-structure.sql` in the SQL Editor and check RLS is on.
2. **Auth:** In the app, create a fresh account with a test email, confirm
   the email link lands back in the app (not a 404), sign out, sign in.
3. **Progress sync:** Finish a lesson while signed in, then check
   Table Editor → `lesson_progress` has a row with your user id. Sign in
   on a second browser/device: the lesson is still finished.
4. **Owner gate:** Sign in with your owner account → More → Owner Console
   opens (after your device PIN). Sign in with the test account → no
   Owner Console entry.
5. **Community/competitions:** Sign in, post in the forum on one
   device/browser, and see it on another; play a competition round and see
   the team in `competition_leaderboard`. Before v5.4 is applied, the app
   honestly says posts/scores stay on this device.
6. **Account deletion:** With a disposable test account (never the owner
   account first), use Settings → Delete account, type `DELETE`, and
   confirm the server account is gone and the app returns to Welcome.

If any step fails, note the exact error text and which step — do not
re-run files at random (though re-running is harmless) and do not paste
the secret key anywhere while debugging.

---

## What data does / does not move

- **Moves by itself:** everything on a learner's device (progress, forum
  posts, teams, scores). The app is offline-first; after signing in to
  the new project, progress re-syncs upward automatically.
- **Does not move:** accounts and server-only rows in the old project
  (auth users and their passwords, synced progress of other learners,
  clinical-review history, certificates, cohorts). Passwords can never be
  exported. If the old project has real learners, they would need to
  create accounts again on the new project — their on-device progress
  still re-syncs, but their old server history stays behind. Today the
  learner base is effectively Ahmed testing, so this cost is near zero;
  it grows with every real learner, which is why doing this now matters.
- **Never seeded:** no fake posts, teams, scores or users are created by
  any file in `db/`. The only seed is the six real specialty groups above
  (plus competency definitions in `schema-v4.sql`).

## Rollback

- **Before publishing a build with the new config:** nothing to roll back —
  the live app still uses the old project; the new project just sits there.
- **After publishing:** rollback is changing the two lines in
  `src/backend/config.ts` back to the old URL/key and republishing.
  Accounts created on the new project will not exist on the old one (and
  vice versa); on-device data is untouched either way.
- **SQL files:** they are additive (new tables/columns/policies). There is
  no "un-apply" script and none is needed: unused tables with RLS on are
  inert. Never drop tables to "undo" — that destroys real records.

---

## ملخص بالعربي (لأحمد)

المشروع الحالي (`tqdoaoubsiidslemwnpf`) ممكن يكون على حساب حد تاني
(Instinct). إنت صاحب المنصة، فلازم الباك إند يكون على حسابك إنت.

1. **اتأكد الأول:** ادخل <https://supabase.com/dashboard> بحسابك وشوف هل
   المشروع ده ظاهر عندك ولا لأ. لو ظاهر، هو بتاعك وكمل من خطوة 3. لو مش
   ظاهر، اعمل مشروع جديد مجاني بنفسك (من غير كارت) وسميه
   `nurseverse-v3`، واحفظ باسورد قاعدة البيانات عندك.
2. **خد قيمتين بس** من Project Settings → API: رابط المشروع (Project URL)
   والمفتاح العلني (Publishable key اللي بيبدأ بـ `sb_publishable_`).
   **المفتاح السري (Secret) ما يطلعش بره الداشبورد أبداً** — لا في الشات
   ولا في الكود.
3. **شغّل ملفات الـ SQL** من فولدر `db/` في الـ SQL Editor، واحد واحد
   وبالترتيب اللي في الجدول فوق (من `schema.sql` لحد
   `schema-v5.5-account-deletion.sql`)، وبعدين الصق كود المجموعات
   الستة في خطوة 3b. تشغيل أي ملف مرتين آمن.
4. **ظبط روابط الرجوع** في Authentication → URL Configuration زي خطوة 3c
   بالظبط، عشان إيميلات التأكيد ما تروحش لصفحة 404.
5. **ادي نفسك دور المالك:** اعمل حسابك في التطبيق الأول وأكد الإيميل،
   وبعدين من Authentication → Users انسخ الـ User UID بتاعك وشغّل كود
   خطوة 4. الدور ده هو اللي بيفتح كونسول المالك وبوابة النشر، والتطبيق
   نفسه ما يقدرش يديه لحد.
6. **وجّه التطبيق لمشروعك:** ابعت لموسى الرابط والمفتاح العلني بس، وهو
   هيغير سطرين في `src/backend/config.ts` وينشر بعد موافقتك. لو المشروع
   جديد، تسجيل الدخول بجوجل/فيسبوك هيبقى مقفول لحد ما يتفعل من
   الداشبورد، والتطبيق هيقول كده بصراحة.
7. **اتأكد:** اعمل حساب تجريبي، خلّص درس وشوفه ظهر في جدول
   `lesson_progress`، وافتح كونسول المالك بحسابك إنت بس.

**بصراحة:** المجتمع والمسابقات بيشتغلوا على الجهاز أولاً، وكود المزامنة
موصول في التطبيق؛ بعد تشغيل `v5.4` وتسجيل الدخول بيبدأ الإرسال للسيرفر.
وبعد `v5.5` يشتغل حذف حساب السيرفر من الإعدادات. اللي بيشتغل بعد الخطوات
دي: الحسابات، مزامنة التقدم والمجتمع والمسابقات، سجل المراجعات،
الشهادات، بوابة النشر للمالك، وحذف الحساب.

**البيانات:** اللي على جهاز كل متعلم بيتنقل لوحده بعد تسجيل الدخول في
المشروع الجديد. الحسابات وكلمات السر والسجل اللي على السيرفر القديم ما
بيتنقلوش — وده سبب إن الخطوة دي تتعمل دلوقتي قبل ما يبقى فيه متعلمين
حقيقيين كتير. الرجوع سهل: سطرين في ملف الإعدادات وإعادة نشر.
