# Instructor mode (Phase 7 B)

An instructor sees a cohort, assigns a scenario or a skill, and reads the
competency record of the students in that cohort. The isolation is enforced in
Postgres, not in the app.

## Tables

`db/schema-v4.3-instructor.sql`:

| Table | Holds |
| --- | --- |
| `public.cohorts` | a cohort and the `instructor_id` that owns it |
| `public.cohort_members` | which student is in which cohort |
| `public.assignments` | a scenario or skill assigned to a cohort, with an optional due date |
| `public.competency_records` | one row per student and competency: score, evidence count |

Three `security definer` helpers answer the only questions the policies need:
`owns_cohort(cohort)`, `in_cohort(cohort)` and `instructs_student(student)`.
They are executable by `authenticated` only; `anon` holds no grant on the tables
at all.

## RLS, proved against the live project (2026-12-05)

Two instructors, three students (two in cohort A, one in cohort B), each signed
in with their own account:

| Attempt | Result |
| --- | --- |
| instructor A reads competency records | **200**, the two students in A only |
| instructor B reads competency records | **200**, the one student in B only |
| student 1 reads competency records | **200**, own row only |
| student 1 reads assignments | **200**, own cohort's assignment only |
| student 1 reads cohorts | **200**, own cohort only |
| instructor A reads cohort members | **200**, own cohort only |
| student 1 writes a record for student 2 | **403** RLS |
| instructor A adds a member to instructor B's cohort | **403** RLS |
| instructor A assigns into instructor B's cohort | **403** RLS |
| anon reads cohorts | **401** `permission denied` |

All seeded rows and the five test accounts were deleted afterwards:
`cohorts` 0, `cohort_members` 0, `assignments` 0, `competency_records` 0,
`auth.users` 0.

## What still needs building

The server side is done and proved. The instructor screen in the app (list the
cohort, assign an item, read a student's competency record) and the student-side
sync that writes `competency_records` from their own evidence are the remaining
work.
