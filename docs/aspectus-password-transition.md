# Aspectus Learning Hub — Password Sign-in Transition

## Objective
Introduce email-or-username plus password without changing any existing Supabase Auth user IDs, organization memberships, module assignments, submissions, reviewer relationships, quiz attempts, progress or feedback. Keep email magic-link sign-in available during transition.

## Data protection baseline (17 December 2026)
Source: `cheche-aspectus-dev`, Supabase project `lzumqcyhsiegkmzwmlsl`.

- 6 linked public.users profiles; every profile matches an existing auth.users ID.
- 7 learning submissions.
- 21 Aspectus quiz attempts.
- 9 staged lesson-progress entries.
- 40 module assignments and 2 reviewer assignments.
- 0 published learning_reviews and 0 aspectus_review_drafts at audit time.
- 0 Foundations pilot progress records at audit time.

Pre-change copies of relevant **public application tables only** were stored by the migration tool in `aspectus_private.password_migration_snapshot`, keyed by `before_password_enrollment_20261217`. These copies are inaccessible to application roles. They do **not** back up Supabase Auth credentials and do **not** replace a separate database backup. Do not expose this private schema via the Data API.

## Important clarification on password counts
The audit on 17 December found 5 nonempty `auth.users.encrypted_password` values, but **this is not evidence that five employees created passwords**. Supabase's magic-link/OTP signup flow can create an internal random password hash for a passwordless user. These employee accounts existed in November, before our new password login feature was built. Do not classify employee setup status from `encrypted_password` alone. Treat each employee as needing a first-time password setup until there is an explicit, verified account-setup action. The one unconfirmed identity needs separate assistance.

## Identity rule
The only permitted password transition for an existing employee is signing in to **the same** Supabase Auth identity and using `auth.updateUser({ password })`. This preserves `auth.uid()` and every foreign-key relationship. Never use `auth.signUp` for an existing profile, never delete/recreate users, and never clear progress to force re-onboarding.

The signup invitation check explicitly denies emails that already have profiles in `public.users`.

## Verified application flow (development preview)

**A. Existing, verified employee who has not set up credentials**
1. Open the **stable Aspectus preview link** (not an older one-off deployment link).
2. On sign-in, choose **Start first-time password setup**.
3. Enter the **existing registered email** and request the secure email link.
4. Open the newest magic link. After account verification, the callback checks the separate explicit username and password-setup records and automatically sends the employee to `/aspectus/account?setup=1`.
5. **Step 1:** choose and save a username. The password step unlocks after the username is saved.
6. **Step 2:** create and confirm a password (at least 12 characters). The update applies to the existing Supabase Auth identity only; a separate record notes successful first-time setup.
7. The page shows **You're all set!** and a **Continue to my Learning Hub** button.
8. Further visits use username **or** existing email plus password. Magic links remain available.

**B. Already signed in but has not completed setup**
- Opening either the sign-in page or the Learning Hub automatically routes the employee to the incomplete setup steps. They do not need another email link.
- If a setup-status lookup is temporarily unavailable, the dashboard offers a direct setup link rather than entering a redirect loop.

**C. Already set up**
- Password login or a later magic-link login routes directly to the Learning Hub. The credentials form is still available from the account settings link.

**D. New invited user (not an existing profile)**
- Choose **Create account**, set username/password, verify email. The email-confirmation callback claims the approved invitation, stores the chosen username, and records the password set during signup. A second password creation is not required.
- A user whose email already has an employee profile cannot sign up as a replacement account.

**E. Special handling and error paths**
- The one account whose email is not verified needs individual verification support before using this flow.
- Invalid or expired magic links show an error and return to sign-in; users can request a fresh link.
- Taken usernames show an error without modifying any learning records.
- If a password update succeeds but setup-status tracking fails, the UI tells the user that the password was saved, and does not claim setup completion.
- Magic-link redirects and cookies are origin-specific. Use one stable preview hostname consistently; the Supabase allowlist for that hostname must be confirmed before rollout.

**Testing:** Eight automatic routing test cases are run by `npm run prebuild` before every Vercel build. This verifies the shared navigation decisions but **does not substitute for an end-to-end real email and browser-session test**. Do not send rollout emails until that final test passes.

## Employee journey
1. Go to the approved Aspectus Learning Hub sign-in URL.
2. Choose **Use email link instead** and sign in to the **same existing account**. Do not assume the Supabase `encrypted_password` field means the employee has chosen a password.
3. In the dashboard select **Username & password settings**.
4. Choose a username and **create your first password** (at least 12 characters).
5. The app records first-time setup completion in the separate `aspectus_password_setup` table, keyed to the original Supabase Auth user ID. Never use the hash field as a completion signal.
6. Sign out and sign back in via username/email and password.
7. Confirm previous learning modules, quiz results, submissions and feedback still appear. Report any discrepancy without creating a new account.

### Special case: unverified existing account
One active employee profile was linked to an Auth account without a confirmed email at audit time. Do not include this user in a generic "sign in first" message without separately validating the email-confirmation/invitation route. Do not silently mark their email as confirmed.

## Explicit enrollment tracking
A passwordless Supabase account can already have a stored random password hash. For this reason, the Learning Hub now stores only **user-initiated, in-app password setup completion** in `public.aspectus_password_setup`. The table starts empty, uses RLS, and has no permission to modify any existing learning record.

At implementation, the database still contained 6 profiles, 7 submissions, 9 saved lesson-progress records, 21 quiz attempts, 40 module assignments and 2 reviewer assignments, with **0 explicit first-time password setups** recorded.

## Rollout gates before notifying employees
- [x] Review table relationships: records are tied to immutable user IDs, not passwords/usernames.
- [x] Capture application-table snapshots and baseline record counts.
- [x] Add existing-account protections to the registration flow.
- [x] Add in-app account setup guidance.
- [ ] Verify a complete authenticated password setup using a test account **without** altering real learner records.
- [ ] Verify exact user ID is unchanged after password setup and follow-up login.
- [ ] Verify learning-submission, quiz, module progress and review visibility before/after.
- [ ] Test recovery and unverified-account exception.
- [ ] Promote only after approval and confirm the stable **production** URL and mail sender.
- [ ] Send the announcement **only after** the above checks and explicit go-ahead.

The preview has no `RESEND_API_KEY` configured at the time of implementation. Do not claim that email was delivered. The invitation announcement below is a draft, not a live send.

## Copy for existing verified employee accounts
**Subject:** Action needed: Create your first Aspectus Learning Hub password

Hi there,

We’re updating how you sign in to the Aspectus Learning Hub. You’ll be able to use a username or your existing email address plus a password, rather than requesting an email sign-in link each time.

**Your current learning progress is safe.** Your assigned modules, completed work, quiz results, submissions and any reviewer feedback remain connected to your existing account.

Please follow these steps:
1. Open the Aspectus Learning Hub: [insert approved sign-in link].
2. Choose **Use email link instead** to access your **existing account**. You do not need a password for this first step.
3. From your Learning Hub dashboard, open **Username & password settings**.
4. Choose a username and **create your first password** of at least 12 characters. This is a first-time setup, not a password reset.
5. Going forward, use your username or existing email address together with your password to sign in.

**Please do not create a new account.** Your existing account already contains your training history.

Email-link sign-in will remain available during the transition. No account migrations or re-registration are required. If you have trouble accessing your account or notice missing work, contact the Aspectus administrator before attempting any new registration.

Thank you,  
The Aspectus Learning Hub Team

## Separate handling for unverified users
Prepare an individual verification/invitation message after confirming the correct delivery address and Auth configuration. Do not send password-setup instructions that assume existing email-link access works.
