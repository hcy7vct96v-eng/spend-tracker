# Money Tracker — setup

Everything runs inside your browser. PDFs are read on the device you open them on, and your
transactions are saved in that browser's storage. The page has a security policy
(`connect-src 'none'`) that stops the browser from sending anything over the network.

## On your laptop (simplest)
Double-click `index.html`. That's it. Bookmark it so you always open the same file — the data is
tied to the browser + file location.

## On your phone (install as an app)
A phone can't run an HTML file from its downloads folder reliably, so the app files need to be
served from a web address. Only the app code goes there — **never your statements or data**.

**Free option: GitHub Pages (about 5 minutes)**
1. Sign in at github.com → **New repository** → name it e.g. `money` → Public → Create.
2. Click **uploading an existing file** and drag in all files from this folder
   (`index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`, `icon-192.png`, `icon-512.png`). Commit.
3. Repo **Settings → Pages** → Source: *Deploy from a branch* → `main` / `root` → Save.
4. After a minute, open `https://<your-username>.github.io/money/` on your phone.
5. Install it:
   - **Android (Chrome):** ⋮ menu → *Add to Home screen* / *Install app*.
   - **iPhone (Safari):** Share → *Add to Home Screen*. (Do this — iOS may wipe data for
     websites that aren't added to the home screen after ~7 days without use.)
6. Turn on airplane mode and open it once to confirm it works offline.

You can make the repo private only on a paid GitHub plan; a public repo is fine because it holds
just the app code. Netlify / Cloudflare Pages work the same way if you prefer.

## Moving data between laptop and phone
Each device keeps its own data. To copy everything across: **Settings → Export backup** on one
device, send the `.json` file to yourself (e.g. via a cable, AirDrop or Nearby Share), then
**Settings → Restore backup** on the other. Restore replaces what's there.
The backup contains your transactions — keep it somewhere private.

## Using it
1. **Import** → add an account (bank or credit card) → drop in the statement PDF → enter its
   password if asked → check the totals match your statement → Import.
   Statements that are images (like some HSBC app downloads) are read automatically with built-in
   text recognition. It runs on your device and takes a few seconds per page. Always check the totals.
2. **Review** → for each unknown merchant/person, pick a category and keep "Remember" ticked.
   Next month those are sorted automatically.
3. Card bill payments and transfers between your own accounts are matched and kept out of
   spending. Investments (SIPs, Zerodha, PPF, FDs…) are tracked separately from spending.
4. **For CA** tab: pick the financial year (April–March) and everything is grouped by income-tax head —
   professional receipts, rent, interest, dividends, investments sold, professional expenses,
   house-property costs, old-regime deductions, taxes paid. Open a group to move a single transaction
   (e.g. a laptop bought for work). Export the summary and the full list as CSV files for your CA.
   Which group each category feeds is set in Settings → Categories.
5. If a statement doesn't read correctly, open "Something looks wrong?" under the preview and use
   **Copy masked layout** — it copies the layout with every letter and digit scrambled, safe to share.

**Back up regularly** (Settings → Export backup). Clearing browser data erases the app's data.
