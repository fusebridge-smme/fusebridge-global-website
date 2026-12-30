# Automatic Lead Ingestion Setup (Fuse Bridge Global CRM)

**Live CRM:** https://docs.google.com/spreadsheets/d/1fdbyQSxL3u296xJg1RxqdBDsUvHy0AWpEPngXAK0qbk/edit

## Option A — Zero-Cost Native Webhook (2-Minute Setup, Recommended)
1. Open the CRM Google Sheet → **Extensions → Apps Script**.
2. Paste [`google-apps-script/Code.gs`](google-apps-script/Code.gs) into the editor and save (`Cmd/Ctrl+S`).
3. Click **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me** (`fusebridge@gmail.com`)
   - Who has access: **Anyone**
4. Authorize once (if Google asks, click *Advanced → Go to project*).
5. Copy the resulting `https://script.google.com/macros/s/.../exec` URL.
6. Test it by opening that URL in your browser — you should see `{"ok":true,"service":"Fuse Bridge Global CRM Webhook",...}`.
7. Paste that URL into `CRM_WEBHOOK_URL` inside `website-redesign/site/app.js` (on `sub/website-redesign`).

**What happens on every website inquiry:**
- Appends a new row to **`Pipeline`** (`FB-061`, `FB-062`, ...)
- Sets `Source = Inbound Web`, `Stage = Researched`, `Owner = Mohan K`, `Next Follow-Up = Tomorrow`
- Updates **`Dashboard`** KPIs & chart automatically
- Sends an instant email alert to `fusebridge@gmail.com`

## Option B — Make.com / Zapier (Multi-Channel: Meta Ads, LinkedIn, Calendly)
Use **Google Sheets → Add a Row** targeting tab **`Pipeline`** and map:
- `A` Lead ID → `FB-{{increment}}`
- `B` Company · `C` Website · `D` Region · `E` Niche
- `F` Decision Maker · `G` Role · `H` Email / LinkedIn
- `I` Source (`Meta Ads` / `LinkedIn` / `Calendly` / `Inbound Web`)
- `J` Stage (`Researched`) · `K` Est. Value (USD) · `L` Owner (`Mohan K`)
- `M` Next Follow-Up (`Today + 1 day`) · `N` Notes

## Already Imported
- All **60 real leads** from `Fuse Bridge - 60-Lead Target Sheet` (`1c4_947GHuNL0TvrqnSq71KUnSEi7HQgLuO_LMGNz9IE`) have been imported into `Pipeline!A2:N61`, plus **7 active touchpoints** into `'Outreach Log'!A2:H8`. The original sheet was left untouched.
