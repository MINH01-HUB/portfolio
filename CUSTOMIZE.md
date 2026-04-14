# Customize This Portfolio

This guide shows you exactly what to edit to make this project your own.

## 1) Update your personal info

Open `app/page.tsx` and replace placeholder text:

- `Your Name`
- `Front-End Developer`
- Intro paragraph in the hero section
- `Computer Science, University Name`
- `City, Country`
- `2+ Years`
- `your.email@example.com`
- `github.com/yourusername`
- `linkedin.com/in/yourusername`

Also update footer text:

- `Built with HTML, CSS, JavaScript, and React` (optional)

## 2) Replace project cards

In `app/page.tsx`, find the `projects` array near the top:

- Change each `title`
- Change each `description`
- Change each `tags` list
- Change each `image` path

Example:

```ts
const projects = [
  {
    title: "Ecommerce Dashboard",
    description: "Admin dashboard with analytics and order management.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/dashboard.png",
  },
]
```

Then update button links in each card (`View Demo`, `Source Code`) to your real URLs.

## 3) Update skills

In `app/page.tsx`, edit the `skills` array:

- Change skill names
- Change percentage levels

Use realistic levels to keep the bars meaningful.

## 4) Update About section content

In `app/page.tsx`, edit:

- `My Journey` heading and paragraphs
- Education, Location, Interests, Experience blocks

Keep this section short and specific to your goals.

## 5) Fix social/contact links

Still in `app/page.tsx`:

- Replace `href="#"` with real links
- Add full URLs like:
  - `https://github.com/yourusername`
  - `https://www.linkedin.com/in/yourusername`
  - `mailto:you@example.com`

Tip: for external links, use:

```tsx
<a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
  github.com/yourusername
</a>
```

## 6) Replace images

Current sections use placeholders like `/placeholder.svg?...`.

Recommended workflow:

1. Create a folder `public/images`.
2. Add your files:
   - `public/images/profile.jpg`
   - `public/images/about.jpg`
   - `public/images/project-1.jpg`
3. Update `src` values in `app/page.tsx`:
   - `src="/images/profile.jpg"`

## 7) Change theme and colors

Main styling comes from utility classes in `app/page.tsx` and CSS imports in `app/globals.css`.

Quick style tweaks:

- Spacing: change classes like `py-16`, `mb-12`, `gap-8`
- Typography: change classes like `text-3xl`, `font-bold`
- Colors: change classes like `text-primary`, `bg-muted/30`

If you want a new color system, define it in your global styles and reuse consistent utility classes.

## 8) Navigation section labels

Desktop and mobile nav both use:

```ts
["home", "about", "skills", "projects", "contact"]
```

If you add/remove sections:

1. Update this array in both nav areas.
2. Ensure each section has matching `id`, like `<section id="about">`.

## 9) Form behavior (optional)

Current contact form is static UI only.

To make it functional:

- Connect to an API route (`app/api/...`)
- Or use a form service (Formspree, EmailJS, etc.)
- Add success/error UI states with `useState`

## 10) Metadata and SEO

Edit `app/layout.tsx` metadata:

- `title`
- `description`

You can later add Open Graph and Twitter fields for better link previews.

## 11) Deployment options

You can deploy this Next.js portfolio to several platforms. The most common are:

- **Vercel** (recommended, official Next.js host)
- **Netlify**
- **Render / Railway / generic Node host**

### 11.1) Deploy to Vercel (recommended)

1. Push this project to **GitHub**, **GitLab**, or **Bitbucket**.
2. Go to [`https://vercel.com`](https://vercel.com) and create/log into your account.
3. Click **New Project → Import Git Repository** and select this repo.
4. Vercel usually auto-detects:
   - Framework: **Next.js**
   - Build command: `npm run build`
   - Output: `.next`
5. Click **Deploy** and wait for the build to finish.
6. You’ll get a live URL like `https://your-portfolio.vercel.app`.

If you change env variables later, update them in **Vercel → Settings → Environment Variables**, then redeploy.

### 11.2) Deploy to Netlify

1. Push the project to a Git repository.
2. Go to [`https://app.netlify.com`](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Select your repo.
4. Set:
   - Build command: `npm run build`
   - Publish directory: **`.next` is not directly supported** by default; Netlify prefers static export.
5. Easiest approach with Netlify for this project:
   - Add an export script in `package.json`:

   ```json
   "scripts": {
     "build": "next build",
     "export": "next export"
   }
   ```

   - Run locally to confirm:

   ```bash
   npm run build
   npm run export
   ```

   - Use `out` as the **Publish directory** on Netlify.

Note: Not all Next.js features are compatible with static export; this portfolio is mostly static, so it generally works.

### 11.3) Deploy on a generic Node host (Render, Railway, VPS, etc.)

1. Ensure dependencies are installed on the server:

```bash
npm install
```

2. Build the app:

```bash
npm run build
```

3. Start the production server:

```bash
npm run start
```

4. Configure your host to:
   - Run the start command on boot.
   - Expose port `3000` (or the port you configure via `PORT` env var).

This approach lets you run the full Next.js server with server-side rendering.

## 12) Final pre-deploy checklist

- Replace all placeholder text
- Replace all `#` links
- Replace all placeholder images
- Confirm no TypeScript/lint errors
- Run:

```bash
npm run build
```

If build succeeds, the project is ready to deploy.

## 13) Common mistakes to avoid

- Section id mismatch (nav link does not scroll)
- Broken image paths (wrong folder or filename case)
- Forgetting `https://` in external links
- Leaving placeholder content in footer/contact

---

If you want, I can also create a second file called `CONTENT_CHECKLIST.md` with a copy-paste checklist you can fill in (name, bio, links, projects, skills, images) before publishing.
