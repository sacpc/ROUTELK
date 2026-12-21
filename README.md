# ROUTELK v2.0 preview — bus explorer PWA

A responsive, installable-web-app prototype for public transport route information, starting with Galle District.

## Included
- Responsive passenger-facing interface
- Bus Explorer with searchable demo listings and bus-category filters
- Individual bus detail profiles with route-stop lists and photo credits
- Timetable and operator details clearly marked unverified until confirmed
- Route search across ordered stops
- Bus, train and expressway categories
- Route contribution form
- Local demo admin review panel
- JSON export of demo submissions
- PWA manifest and basic offline cache
- Supabase starter schema in `supabase/schema.sql`

## Important prototype limitations
- All route cards and bus listings are illustrative DEMO records, not verified operating routes. Bus photos are reference images and do not identify the actual listed vehicle.
- No live departure times, fares, GPS tracking, booking or official API integration. Bus timetable and operator details are not verified.
- Form submissions and demo approvals are stored in the current browser only (localStorage).
- The admin demo is not authentication and is not safe for a public production launch.
- The Supabase schema is a starting point; production admin roles, stronger RLS policies, abuse prevention, privacy notice and server-side validation are still required.

## Run locally
1. Install a current version of Node.js only if you want to use your preferred local web server. This prototype has no npm dependencies.
2. Easiest: open a terminal in this folder and run:
   `python -m http.server 8000`
3. Open `http://localhost:8000` in your browser.
4. To test PWA installation, use localhost or deploy over HTTPS. `file://` does not support service workers.

Alternatively, use VS Code Live Server.

## Photo attribution
The bus explorer uses reference photographs hosted by Wikimedia Commons. Each listing links to its original file page; retain the photographer credit and applicable Creative Commons license terms when reusing these images.

## Before public launch
1. Verify every route, stop sequence, operating day and timetable with the relevant operator or official authority.
2. For railway schedules, refer users to Sri Lanka Railways' official timetable service:
   https://eservices.railway.gov.lk/schedule/searchTrain.action?lang=en
3. For Southern Province bus route timetables, fare tables and expressway bus schedules, check:
   https://www.sprpta.lk/
4. Obtain permission and check reuse terms before copying or republishing third-party datasets.
5. Create a Supabase project, run `supabase/schema.sql`, implement Supabase Auth, and replace localStorage submissions with authenticated server-side submissions.
6. Add a secure admin role and review workflow. Never put the Supabase service-role key in browser code.
7. Publish a privacy policy and contact details before collecting personal information.

## Suggested next steps
- Confirm a small set of Galle-area routes using official/operator sources.
- Add a verified source and last-checked date to each route.
- Build the real Supabase connection and admin authentication.
- Add Tamil and Sinhala after the English information architecture is stable.

## Budget
The prototype itself uses free, open-source frontend technologies and has no paid API dependency. A custom domain, hosting upgrades, paid data access or professional legal/security review may add costs later.
