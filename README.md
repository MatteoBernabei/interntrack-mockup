# InternTrack (interactive mockup)

![InternTrack cover](docs/cover-v3.png)

**[Try the live mockup](https://matteobernabei.github.io/interntrack-mockup/)**: invented data only, no download, no sign-up.

A personal dashboard to follow a job and internship search: applications, deadlines, interviews, courses, and the mail, calendar and tasks around them.

## Why it exists

A job search is scattered: applications in a spreadsheet, deadlines in a calendar, replies buried in an inbox, courses in a bookmarks folder. InternTrack puts them in one place and answers one question every day: **what should I do next?**

- It shows what is urgent first, so a follow-up or an interview never slips.
- It keeps the whole pipeline visible, from "to apply" to "offer", with a weekly goal to keep a steady pace.
- It connects the search to the rest of the work: a plan of roles and cities, courses and certificates, and the mail and tasks around each application.

## About this mockup

This repository is the **initial state** of the product, rebuilt as a mockup: it shows the structure, the look and the feel, using invented data only.

The product I use today is **much more advanced**, with a considerably better user experience. It is private and is not shown here on purpose. This mockup is a way to present the idea and the design, not the full application.

## Screenshots

| Dashboard | Tracker |
|---|---|
| ![Dashboard](docs/dashboard.png) | ![Tracker](docs/tracker.png) |

| Search plan | Courses |
|---|---|
| ![Search plan](docs/search-plan.png) | ![Courses](docs/courses.png) |

| Inbox | Light theme |
|---|---|
| ![Inbox](docs/inbox.png) | ![Dashboard, light theme](docs/dashboard-light.png) |

On a phone:

<p>
  <img src="docs/phone-dashboard.png" alt="Dashboard on a phone" width="260">
  <img src="docs/phone-courses.png" alt="Courses on a phone" width="260">
</p>

## What you can try

- **Dashboard**: what to do now, the next interview, applications waiting for a reply, a weekly goal and the pipeline at a glance.
- **Tracker**: filter and search applications, change their status, open a detail panel. Deadlines use a colour scale: the closer, the more they stand out.
- **Search plan**: roles, cities and places to look, plus a weekly checklist.
- **Courses**: certificates to take, with progress and status.
- **Inbox**: mail, calendar and tasks in one place.
- Italian and English, dark and light theme, designed for phone, tablet and desktop.

## What this is not

- There is no server, no account, no database and no AI behind it. Every name, number, message and date is fictional.
- Nothing you type is sent anywhere. Changes live in the page and disappear when you reload. Only the language and theme choices are remembered in your browser.
- Course and platform logos belong to their respective owners and are shown for illustration.

## Run it

```bash
npm install
npm run dev
```

Build a static version with `npm run build`.

## Stack

React, TypeScript and Vite, with plain CSS.

## Licence

All rights reserved. The design and content of this mockup may not be copied or reused without permission.
