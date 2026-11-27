# Redpath Site Reporter

The daily Take 5 safety checklist for Redpath greenhouse construction crews.

Fill it in on your phone or tablet before work starts each day, and again
whenever conditions on site change. It works in the paddock with no signal,
saves as you go, and gives you a signed PDF to send to the office.

## Getting started

1. Open the Site Reporter web address on your phone or tablet. Your Site
   Supervisor will give you the link.
2. Add it to your Home Screen so it opens like an app:
   * **iPhone / iPad (Safari):** tap **Share**, then **Add to Home Screen**.
   * **Android (Chrome):** tap **⋮**, then **Install app** or **Add to Home
     screen**.
   * **Windows (Edge or Chrome):** click the install icon in the address bar.
3. Open **Site Reporter** from your Home Screen. The Safety checklist is ready
   to go.

You only need a connection the first time you open it. After that it works
offline.

## Filling in the Take 5

The checklist runs top to bottom in seven steps:

| Step | What you do |
| --- | --- |
| Instructions | Read the absolute rules and enter the site address |
| 1. Stop & survey | Confirm you understand the task, have signed the SWMS, and have checked the site and the weather |
| 2. Identify key hazards | Tick every hazard on site today, and write the mitigating action under each one you tick |
| 3. Critical controls | Confirm the exclusion zone, working at height and lifting controls are in place. Take a photo where asked |
| 4. Services & structure stability | Confirm underground services are marked, powerlines are clear, frames are braced and the wind is within limits |
| 5. Personal safety check | PPE, tools, access, water, first aid and the emergency point |
| 6. Final decision | Confirm the work can be done safely |
| 7. Sign-off | Crew Leader name, signature, date and time |

**Answer buttons.** Each question has Done (or Yes / No, Done / N/A). The
answer you choose turns light yellow with a tick, and the other one greys out.
Tap the other button to change your answer, or tap the same one again to clear
it.

**Hazards.** When you tick a hazard in Step 2, a box opens underneath headed
*Mitigating action for this hazard*. Write what has been done to control it,
e.g. "exclusion zone set up, spotter assigned". The box stays highlighted until
something is entered.

**Notes and photos.** Tap **Add Note** on any question to add detail. You can
type or use the microphone. Questions in Step 3 have **Take Photo**, which opens
your camera and attaches the photo to the record.

**If conditions change**, stop work and do the Take 5 again.

## Sending the checklist

When you've signed off, tap **Export Safety Checklist as PDF** at the bottom of
the Safety section. Choose **Save as PDF** (on iPhone: **Share → Save to
Files**) and send the file to the office as usual.

The **Draft Report** tab gives the same information as plain text you can copy
into an email.

## Good to know

* **Your work is saved as you go**, on your device. Closing the app or losing
  signal won't lose anything.
* **Offline:** an orange **Offline** badge shows in the top bar. Everything
  still works.
* **Starting a new day:** use **Settings → Reset Checklist** to clear
  yesterday's answers. Export the PDF first.
* **Sun mode** (in Settings) makes the screen easier to read in direct sunlight.
* **Updates** install themselves. When a new version is ready you'll see
  **Update Now** at the top of the screen.

## Need help?

Speak to your Site Supervisor. If something isn't working, open **Settings →
Diagnostics → Copy Diagnostics** and paste the result into a message to the
office. It helps us work out what went wrong.

---

## For administrators

Site Reporter is a static web app with no server-side code. To host it, copy
this folder to any HTTPS web host. More detail:

| Document | Covers |
| --- | --- |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Hosting, access control and releasing a new version |
| [docs/SUPPORT.md](docs/SUPPORT.md) | Support runbook, sign-in credentials, onboarding |
| [docs/INSTALL.md](docs/INSTALL.md) | Install instructions to hand to crews |
| [docs/BRAND.md](docs/BRAND.md) | Redpath colours, type and logo use |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the code is organised |
| [docs/TESTING.md](docs/TESTING.md) | Test results and the device test plan |
| [docs/FEATURE-MATRIX.md](docs/FEATURE-MATRIX.md) | Feature list and open decisions |

To run it locally:

```bash
python -m http.server 8123
```

then open `http://localhost:8123`.

**Current settings in this version:**

* Only the Safety section is shown (`SAFETY_ONLY` in `js/state.js`).
* The sign-in screen is switched off (`SKIP_LOGIN` in `js/auth.js`). When it is
  switched on, the shared login is `redpath` / `redpath`. This is a deterrent
  only, not real access control. Put the site behind your company sign-in
  before making it public.
