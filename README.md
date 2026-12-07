# Finals

Exam preparation workspace: countdowns, course checklists, a daily plan. It works offline as an installable app and syncs between devices through this repository.

| Repository | Visibility | Contents |
|---|---|---|
| `kxaayam/finals-app` (this one) | Public | The app: `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`. GitHub Pages serves it at `https://kxaayam.github.io/finals-app/`. |
| `kxaayam/Finals` | **Private** | Branch `data` → `finals-data.json`: your progress, written by the app. |

This repository holds no progress. Its `index.html` contains the course checklist and the starting data copied from the original planner file.

Every change is saved on the device first. Syncing happens when the app opens, when you return to it, a moment after each change, and when the connection comes back.
- **Different fields:** edits from different devices are merged field by field, so ticking a task on your phone and planning another on your laptop both survive.
- **Same field:** if it's changed on two devices, the most recent change wins.
- **Deletions:** deleting an activity wins over an edit to it made elsewhere.

---

## Setup

### 1. Turn on GitHub Pages (in `finals-app`)
`finals-app` → **Settings → Pages** → Build and deployment:
- Source: **Deploy from a branch**
- Branch: **main**, folder **/ (root)**
- Click **Save**

After a minute or two, the site is live at `https://kxaayam.github.io/finals-app/`. Settings → Pages shows the exact address.

### 2. Create a fine-grained token
1. Go to **github.com/settings/personal-access-tokens/new**.
2. **Name:** `Finals sync`.
3. **Expiration:** after your last exam.
4. **Repository access:** **Only select repositories** → `kxaayam/Finals` (the private data repository, *not* `finals-app`).
5. **Permissions:** Repository permissions → **Contents: Read and write**. Add nothing else.
6. **Generate token** and copy it (starts with `github_pat_`). GitHub shows it only once.

The app keeps the token in each device's browser storage only. It is never written to the app, the data file, or exports.

### 3. First device: bring your existing progress
1. Replace your old `Finals.html` with the new one **in the same folder**, then open it in the **same browser** as before. Your ticks and plans load from that browser's storage.
   - If they don't appear: in the old file click **Download backup** (or **Export JSON**), then **Import JSON** in the new one.
2. Click the status line under the date (**Saved on this device**).
3. Username `kxaayam`, repository `Finals`, and the branch `data` (under More options) are pre-filled. Paste the token → **Connect and sync**.
4. Your progress uploads to the `data` branch. The status shows **Synced just now**.

### 4. Other devices
Open `https://kxaayam.github.io/finals-app/`, install it, then use the status line → paste the token → **Connect and sync**.
- **Chrome / Edge:** install icon in the address bar.
- **Safari on Mac:** File → Add to Dock.
- **iPhone:** Share → Add to Home Screen.

---

## Excluding material
Hover a section, topic or activity in a course and click the crossed-out eye to **exclude** it. It stays visible but dimmed, and it no longer counts in progress bars, the "not planned" counts, Today or the Study plan. Click **Excluded** to count it again. Exclusions sync like everything else.

## Status line

| Status | Meaning |
|---|---|
| Synced 2 min ago | Up to date |
| Syncing… | In progress |
| Unsynced changes | Saved on this device, about to sync |
| Offline · saved here | Keep working; it syncs when you reconnect |
| Sync failed · retrying | Network or GitHub problem; retries automatically, up to every 5 min |
| Sync paused · token | Token expired or revoked; paste a new one |
| Sync paused | Open the status line for the reason |

↻ syncs immediately.

## Token expired
Changes keep saving on each device. GitHub → Settings → Developer settings → Fine-grained tokens → `Finals sync` → **Regenerate token**. Then, on each device: status line → paste the new token → **Save and sync**. The dialog warns you when two weeks or less are left.

## Updating the app
Commit new app files to `main` in `finals-app`. Devices load the new version the next time they open online. Data lives in browser storage and on the `data` branch, so updates never touch it. If an older copy of the app finds data written by a newer version, it stops and asks you to reload instead of overwriting.

## Backups and rollback
- **Export JSON** (sidebar footer or the sync dialog) downloads the whole plan.
- Every sync is a commit on `data`, so the full history is kept. To roll back:
  1. In `kxaayam/Finals`, switch to the `data` branch → `finals-data.json` → **History** → pick a version → **Raw** → save the file.
  2. **Import JSON** it.
  An import becomes the newest version on every device.
- **Disconnect this device** removes the token from that browser. The data stays.

## Security
- The token reaches only the contents of the private `Finals` repository, not the app. You can revoke it any time.
- The app refuses public repositories, classic all-repository tokens, and syncing into the branch Pages publishes.
- Disconnect devices you no longer use.
