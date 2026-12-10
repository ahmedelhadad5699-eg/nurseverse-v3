# Open defects

## D-001: a stale local profile locks a learner out of their own account, and the message blames them

Found 2026-12-10 while testing the live site in a fresh browser.

**What the learner sees.** They type the email and password of their real
account on Welcome Back and get: "That name, email or student ID does not
match the profile on this device."

**Condition.** The browser holds a profile record under
`@nurseverse/profile/v1` whose email field is empty or does not match the
typed identifier. Any leftover record is enough: a previous session, a
half-finished Create account screen, a profile created on the device by
someone else.

**Why it happens.** `src/screens/SignInScreen.tsx`, `handleSignIn`:

1. `if (!profile)` is the branch that handles a learner who has a server
   account and nothing on this device. It signs into the server and builds the
   local profile from the account. That is the correct behaviour and it works.
2. A leftover record means `profile` is truthy, so the code goes to the local
   unlock instead: `signIn(identifier, pin)`.
3. The server fallback inside that path is gated on
   `email && identifier === email` where `email` comes from the stored
   profile. With an empty stored email the fallback never runs.
4. `signInCheck` then returns the "does not match the profile on this device"
   error, which is true of the record and false of the learner.

**Effect.** A learner with a valid, confirmed account cannot get in, and the
only way forward the screen offers is Create account, which makes a second
account rather than restoring the first. The error blames them for state the
app left behind.

**Suggested fix.** When the typed identifier looks like an email and the
stored profile's email is empty or different, try the server account before
refusing, exactly as the `!profile` branch does, and replace the stored
profile with the one built from the account. The local-unlock path should only
refuse when the server also refuses.

**Verified.** On a browser with localStorage, sessionStorage, caches and
service workers cleared, the same credentials reached Supabase and came back
with a server answer ("Wrong email or password"), so the fresh-device path
itself is sound. The defect is confined to the stale-record branch.
