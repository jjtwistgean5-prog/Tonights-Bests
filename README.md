# Tonight's Best Deep-Sky Planner

Ranks galaxies, nebulae and star clusters by how well you can see them tonight from your location, sky darkness and instrument. Signed-in users can keep an observing log and track their progress through the 110 Messier objects.

## Stack

- `index.html`: the whole front end (HTML, CSS, vanilla JavaScript). No build step.
- `api/config.js`: a Vercel serverless function that gives the page the public Supabase URL and anon key.
- Supabase: accounts (Supabase Auth) and an `observations` table protected by row-level security.
- Planner settings are saved in the visitor's browser (`localStorage`); observations are saved in Supabase.

## Accounts

- The login screen comes first. The planner only appears after logging in.
- Sign up with an email address (the username) and your own password, then confirm the emailed code.
- Every login needs the password and a new emailed code. You stay logged in on that browser until you log out.
- **Forgot password?** emails a code and lets you choose a new password.
- The database enforces both steps: a session that passed only one of them can't read or change any observations (see `supabase/schema.sql`).

## Observing log

- Open any object and click **Save observation** to log the date, site, instrument, seeing, transparency and notes.
- The **Messier progress** panel shows how many of the 110 Messier objects you've logged and your recent observations.
- Logged objects get a **Seen** badge, and the **Not yet seen** filter hides them.
- If Supabase isn't configured, the planner opens without a login and the log features stay hidden.

## Supabase setup

1. Connect Supabase to the Vercel project through the Vercel Marketplace. This adds `SUPABASE_URL` and `SUPABASE_ANON_KEY` as environment variables.
2. In Supabase, open **SQL Editor**, paste `supabase/schema.sql` from the project folder and click **Run**.
3. Set up custom SMTP under **Authentication → Emails → SMTP Settings**. This is required: the built-in service only emails team members, about 2 messages per hour, and its templates can't be edited.
4. Then open **Authentication → Emails → Templates**. Put `{{ .Token }}` in the **Confirm sign up**, **Magic link or OTP** and **Reset password** templates, so the emails contain a code.

## Deploy on Vercel

- Framework Preset: **Other**
- Build Command, Output Directory, Install Command: leave empty
- Root Directory: the folder that contains `index.html` and `api/`

`vercel.json` turns on clean URLs and adds basic security headers.
