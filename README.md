# OnlineSchool

A full-stack online course marketplace where instructors publish courses and students
enrol using platform credits. Built with **Laravel 10**, **Inertia.js**, **React** and
**Tailwind CSS**, and shipped as a single Docker image suitable for Render.

---

## Overview

OnlineSchool is a single-page application served by Laravel. Inertia replaces the
usual REST/JSON layer: controllers return React page components with their props, and
navigation happens without full page reloads. There is no separate API to maintain and
no client-side router configuration.

The application has three roles — **student**, **instructor** and **admin** — each with
its own area, guarded by route middleware.

### Public

- Course catalogue on the home page with search, language, category, rating and price
  range filters, plus pagination
- Course detail page with description, chapter list, reviews, instructor profile and
  related courses from the same instructor
- About and Contact pages
- Registration (as student or instructor) and login

### Students

- Enrol in a course using credits; the price is deducted from the student balance and
  split 90% to the instructor / 10% to the platform admin account
- Unenrol and have the course price refunded
- Wishlist: save courses for later and remove them
- "My Learning" — all enrolled courses with reviews
- "My Wishlist" — all saved courses
- Leave a star rating and comment on a course

### Instructors

- Dashboard listing the instructor's own courses with their reviews and chapters
- Create a course with title, description, category, language, price, thumbnail upload
  and an ordered list of chapters
- Edit a course, replacing its chapter list and optionally its thumbnail
- Delete a course, which also removes its chapters (enrolments, reviews and wishlist
  entries cascade at the database level)

### Admins

- Manage users, split by role
- Set a user's credit balance
- Delete a user

---

## Tech stack

| Layer      | Technology                                                        |
| ---------- | ----------------------------------------------------------------- |
| Backend    | PHP 8.1+ / Laravel 10, Eloquent ORM                                |
| Frontend   | React 18, Inertia.js 1.x, Tailwind CSS 3, Vite 5                   |
| Auth       | Laravel session auth (custom controller, Inertia form pages)       |
| Database   | MySQL (the Docker image installs `pdo_mysql` only)                 |
| Container  | PHP 8.2 + Apache, multi-stage build with a Node stage for assets    |
| Hosting    | Render (Docker), with a GitHub Actions keep-alive ping             |

---

## How it works

- **Authentication** is handled by `HomeController` (`/login`, `/register`, `/logout`).
  The shared Inertia props expose `auth.user` (id, username, email, role, credit, avatar).
- **Authorisation** uses three route middleware aliases registered in
  `app/Http/Kernel.php`: `student`, `instructor` and `admin`.
- **Credits** are the payment abstraction. A student can only enrol when their balance
  covers the course price. Credits are granted by an admin from the user management
  screen. There is no payment gateway integration.
- **Revenue split**: on enrolment the student pays the course price, the instructor
  receives 90% and the platform admin account receives the remaining 10%.

---

## Getting started

### Requirements

- PHP 8.1 or newer with the `pdo_mysql`, `mbstring`, `bcmath` and `zip` extensions
- Composer 2
- Node.js 18+ and npm
- MySQL 5.7+/8.0 (or MariaDB)

### Installation

```bash
# 1. Install PHP dependencies
composer install

# 2. Create the environment file and application key
cp .env.example .env
php artisan key:generate

# 3. Point .env at your database
#    DB_CONNECTION=mysql, DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME, DB_PASSWORD
#    Optionally set APP_NAME="OnlineSchool"

# 4. Create the schema and load demo data
php artisan migrate --seed

# 5. Link public storage so uploaded thumbnails and avatars are served
php artisan storage:link

# 6. Install and build the front end
npm install
```

### Running locally

The Laravel server and the Vite dev server run side by side, in two terminals:

```bash
php artisan serve     # http://127.0.0.1:8000
npm run dev           # Vite with hot reload
```

For a production-style asset build instead of hot reload:

```bash
npm run build
```

### Demo data

`php artisan migrate --seed` runs `DatabaseSeeder`, which creates 40 users with randomly
assigned roles, a set of courses with chapters, reviews and enrolments.

Every seeded account uses the password `password123`. To find a usable login, pick an
email from the `users` table:

```bash
php artisan tinker --execute="echo App\Models\User::where('role','admin')->first()->email;"
```

Registration itself always creates accounts with a `0.00` credit balance; an admin has
to grant credits before a new student can enrol in a paid course.

---

## Configuration

The values you are most likely to change:

| Variable          | Default        | Purpose                                                        |
| ----------------- | -------------- | -------------------------------------------------------------- |
| `APP_NAME`        | `Laravel`      | Application name; set it to `OnlineSchool`                     |
| `APP_ENV`         | `local`        | Set to `production` when deployed                              |
| `APP_KEY`         | —              | Required; generate with `php artisan key:generate`             |
| `APP_DEBUG`       | `true`         | Must be `false` in production                                  |
| `APP_URL`         | `http://localhost` | Public base URL                                            |
| `DB_CONNECTION`   | `mysql`        | Database driver                                                |
| `DB_HOST` / `DB_PORT` / `DB_DATABASE` / `DB_USERNAME` / `DB_PASSWORD` | — | Database connection |
| `SESSION_DRIVER`  | `file`         | Session store                                                  |
| `FILESYSTEM_DISK` | `local`        | Uploads are written to `storage/app/public` via the `public` disk |
| `QUEUE_CONNECTION`| `sync`         | No queue worker is required by the current feature set         |

---

## Docker

The `Dockerfile` is a two-stage build:

1. **`frontend`** — Node 20 image; runs `npm ci && npm run build` to produce `public/build`.
2. **Runtime** — `php:8.2-apache` with the MySQL, mbstring, bcmath, zip and opcache
   extensions; installs Composer dependencies with `--no-dev`; copies the built assets;
   sets the document root to `public/`; creates `public/storage`; then runs Apache
   through `docker-entrypoint.sh`, which binds it to `$PORT` (default `10000`).

Build and run it locally:

```bash
docker build -t onlineschool .
docker run --rm -p 10000:10000 \
  -e APP_KEY=base64:... \
  -e APP_ENV=production \
  -e APP_DEBUG=false \
  -e APP_URL=http://localhost:10000 \
  -e DB_HOST=host.docker.internal \
  -e DB_DATABASE=onlineschool \
  -e DB_USERNAME=root \
  -e DB_PASSWORD=secret \
  onlineschool
```

The image does **not** run migrations on boot — see below.

---

## Deploying to Render

1. Create a **Web Service** from this repository and choose the **Docker** runtime.
   Render detects the `Dockerfile`; the container listens on `$PORT`.
2. Add the environment variables from the table above, with `APP_ENV=production`,
   `APP_DEBUG=false` and `APP_KEY` set to the output of `php artisan key:generate
   --show`.
3. Provision a MySQL database (for example Aiven, Railway or PlanetScale) and set the
   `DB_*` variables. The image ships only the `pdo_mysql` driver, so PostgreSQL will not
   work without adding `pdo_pgsql` to the Dockerfile.
4. Run the migrations once from the Render **Shell**:

   ```bash
   php artisan migrate --force
   ```

   Add `--seed` if you want the demo catalogue in the deployed environment.
5. (Optional) Run `php artisan storage:link` if it is missing, and make sure
   `storage/` and `bootstrap/cache/` are writable.

### Keeping the free instance awake

Render free web services shut down after about 15 minutes without traffic, and the next
request then waits for a cold start. The pinger has to run **outside** the container: a
cron job inside the app cannot help, because when Render suspends the service the
container (and Laravel's scheduler) is suspended with it.

This repository contains a scheduled GitHub Actions workflow that sends a `GET` request
to `/ping` every 14 minutes (`.github/workflows/keep-alive.yml`). `/ping` returns
`{"status":"ok"}` without querying the database, so each ping is cheap.

Setup:

1. In the GitHub repository, go to **Settings → Secrets and variables → Actions →
   Variables** and add a repository variable named `APP_URL` with the public URL of the
   Render service, e.g. `https://my-app.onrender.com` (no trailing slash needed).
2. Push the workflow to the default branch; scheduled workflows only run from there.
3. Open the **Actions** tab → **Keep Render app awake** → **Run workflow** to trigger it
   once and confirm it succeeds.

Caveats:

- GitHub's scheduled runs are best-effort and can be delayed during high load, and
  scheduled workflows are disabled after 60 days without repository activity. If you need
  a guarantee, use a dedicated uptime pinger instead: create a monitor for
  `https://my-app.onrender.com/ping` at a 14-minute interval on a service such as
  cron-job.org or UptimeRobot (both have free tiers).
- Render's own Cron Jobs are a separate billable service and are not available on the
  free plan; an external pinger is the free way to do this.
- Keeping a free instance awake consumes its monthly instance hours, so make sure
  `APP_URL` points at the intended service.

---

## Project structure

```
app/
  Http/
    Controllers/       HomeController, CourseController, TeacherController, AdminController
    Middleware/        StudentMiddleware, InstructorMiddleware, AdminMiddleware
  Models/              User, Course, CourseContent, Review, Enrollment, Wishlist
database/
  migrations/          users, courses, course_contents, reviews, enrollments, wishlists
  seeders/             demo users, courses, chapters, reviews, enrolments
resources/
  js/
    app.jsx            Inertia bootstrap
    Layouts/Layout.jsx Shared navbar, profile modal, footer
    Pages/             Home, CourseDetail, Learning, Wishlist, TeacherCourses,
                       NewCourse, EditCourse, ManageUsers, Login, Register, About, Contact
  css/app.css          Tailwind entry point
routes/web.php         All application routes
docker-entrypoint.sh   Binds Apache to $PORT and fixes storage permissions
.github/workflows/     Keep-alive ping
```

## Main routes

| Method | URI | Middleware | Page / action |
| ------ | --- | ---------- | ------------- |
| GET | `/` | — | `Home` — catalogue with filters |
| GET | `/courses/{course}` | student | `CourseDetail` |
| GET | `/ping` | — | Health check for the keep-alive ping |
| GET | `/about`, `/contact` | — | `About`, `Contact` |
| GET/POST | `/register`, `/login` | — | Registration and login |
| POST | `/logout` | — | Logout |
| GET | `/courses/enroll/{course}` | student | Enrol (deducts credits) |
| GET | `/courses/unenroll/{course}` | student | Unenrol (refunds credits) |
| GET | `/courses/add-to-wishlist/{course}` | student | Add to wishlist |
| GET | `/courses/remove-from-wishlist/{course}` | student | Remove from wishlist |
| GET | `/my-learning`, `/my-wishlist` | student | `Learning`, `Wishlist` |
| PUT | `/courses/{course}/reviews` | student | Submit a review |
| GET | `/my-courses` | instructor | `TeacherCourses` |
| GET/POST | `/create-course` | instructor | `NewCourse` / create |
| GET | `/courses/{course}/edit` | instructor | `EditCourse` |
| PUT/DELETE | `/courses/{course}`, `/delete-course/{course}` | instructor | Update / delete |
| GET | `/manage-users` | admin | `ManageUsers` |
| PUT | `/users/{id}/update-credit` | admin | Set credit balance |
| DELETE | `/users/{id}` | admin | Delete user |

## Data model

| Table | Key | Notes |
| ----- | --- | ----- |
| `users` | `user_id` | `role` enum (`student`, `instructor`, `admin`), `credit`, optional `user_image` |
| `courses` | `course_id` | Belongs to an instructor; title, description, category, language, price, thumbnail |
| `course_contents` | `content_id` | Ordered chapter titles for a course |
| `enrollments` | `enrollment_id` | Joins user and course; `enrollment_date`, `progress` |
| `reviews` | `review_id` | Rating (1–5) and comment per user and course |
| `wishlists` | `wishlist_id` | Saved courses per user |

Foreign keys cascade on delete, so removing a user or course cleans up dependent rows.

## Testing

The repository ships the test scaffolding generated by Laravel Breeze (`tests/Feature`,
`tests/Unit`) and runs them with PHPUnit:

```bash
php artisan test
```

That suite is currently red: the generated tests target the default Breeze schema, while
this application uses custom tables (`users` without `name`/`email_verified_at`, custom
primary keys) and only loads `routes/web.php`. `database/factories/UserFactory.php` still
uses the default `name` attribute, and `phpunit.xml` does not force SQLite in memory. Tests
for the actual features (enrolment, credits, wishlist, course management) have not been
written yet.

## Known limitations

- Credits are an internal ledger; there is no payment provider.
- Review submission updates an existing review row, so leaving the first review on a
  course from the UI does not yet work; the read paths (course detail, my learning) do.
- Catalogue search and filters run client-side over the current paginated page rather
  than across the whole catalogue.
- Unenrolment refunds the student in full but does not reverse the instructor/admin
  revenue split or the 10% commission.
- Uploaded avatars and thumbnails are stored on the container filesystem, which is
  ephemeral on Render unless a persistent disk is attached, so uploads do not survive a
  redeploy.
- The contact page is informational only; no message form or outgoing email is
  configured.

## License

Released under the [MIT license](https://opensource.org/licenses/MIT).
