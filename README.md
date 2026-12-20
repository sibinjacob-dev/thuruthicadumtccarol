# Thuruthicadu Christmas Carol Service 2026

Approved direction — From Sunset to Holy Night. Preserve the exact church, grade the sky into midnight, illuminate a handmade Bethlehem star and reveal the Malayalam invitation over five seconds. Keep entry available immediately. Use a separate vertical composition on phones. Follow with an editorial service programme and a quiet reader.

## Recovery checklist
Resume at the first unchecked item. Inspect git status and existing files first. Keep completed work. Record verification and failures here at each checkpoint.

- [x] 01 Inspect empty repository, confirm creative direction and record plan.
- [x] 02 Set up Vite, TypeScript, local fonts, palette and static paths.
- [x] 03 Use visually matching 1200 × 675 copy, optimise responsive WebP assets and preserve original.
- [x] 04 Build night grading, star, window lighting and motion with session and reduced motion handling.
- [x] 05 Compose responsive welcome with editable text and immediate entry.
- [x] 06 Build ordered searchable booklet with return position.
- [x] 07 Wire structured bilingual data and persistent preferences.
- [x] 08 Build accessible reader with size, theme, focus, navigation and wake lock.
- [x] 09 Cache production build for offline use and handle updates.
- [x] 10 Test production subpath, mobile and desktop layouts, inspect screenshots and refine.
- [x] 11 Document build, content editing, deployment and remaining checks.
- [ ] Parish supplies and verifies actual programme, lyrics and spellings before publication.

## Log
Initial inspection — main has no commits. The attachment directory contains the brief only. Checking matching local photo dimensions.
02 Installed locked dependencies. Matching 1200px landscape from churchdirectory preserved in originals. Run node photo.mjs to rebuild WebPs.
03–09 Production build succeeds. No larger matching local original found. Next run npm.cmd test to review renders and offline navigation.

10 Chrome under /carol/ initially failed offline after reload. HTML was cached but CSS and JS failed to match with differing request headers. Adjusted cache matching for this static site's scoped assets. Retest passed. Fixed the tablet edge gap, aligned lights, restored cross brightness with the original pixels and waited for reader transitions before capturing screenshots.

11 Final production build and test passed. No deployment. Next checkpoint is verified parish content. See [the runbook](docs/PLAN.md) for exact steps. Keep this log current after every change, including failed attempts, affected files, last passing command and next action.

[Phone](docs/screens/welcome-390.jpg) · [Desktop](docs/screens/welcome-1366.jpg) · [Programme](docs/screens/list-390.jpg) · [Reader](docs/screens/reader-390.jpg)

## 20 December 2026 — mobile design revision
1. Reworked src/welcome.ts and src/style.css around an animated pointed arch, ivory and gold Malayalam title and a visible entry action. Aligned the original cross with the portrait crop and removed the blue halo.
2. Added src/engraving.ts with the window outline and a custom church illustration. Updated src/main.ts with the illustrated booklet, language tabs and search field.
3. Added 342 × 749 and entry visibility assertions to test.mjs. Fixed an intermittent offline test that read the previous title before hash navigation rendered. npm.cmd run build and npm.cmd test passed across nine Chrome viewport sizes. See [welcome](docs/screens/welcome-342.jpg) and [programme](docs/screens/list-342.jpg).
4. Next verify real phone text scaling and replace sample data. No publication.
