/**
 * Fuse Bridge Global CRM — Zero-Cost Lead Ingestion Webhook
 * Target Sheet: Fuse Bridge Global — Lead Tracking CRM (2026)
 *
 * Setup (takes ~2 minutes):
 * 1. Open the CRM Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file into Code.gs and click Save
 * 3. Deploy -> New deployment -> Select type: Web app
 *    - Execute as: Me (fusebridge@gmail.com)
 *    - Who has access: Anyone
 * 4. Copy the generated /exec URL and paste it into CRM_WEBHOOK_URL in app.js
 *    (or into Make.com / Zapier Custom Webhook).
 */

const PIPELINE_SHEET = "Pipeline";
const ALERT_EMAIL = "fusebridge@gmail.com";

function doGet() {
  return jsonResponse({
    ok: true,
    service: "Fuse Bridge Global CRM Webhook",
    sheet: PIPELINE_SHEET,
    timestamp: new Date().toISOString(),
  });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(PIPELINE_SHEET);
    if (!sheet) {
      return jsonResponse({ ok: false, error: "Pipeline tab not found" });
    }

    const nextNum = Math.max(1, sheet.getLastRow());
    const leadId = "FB-" + String(nextNum).padStart(3, "0");
    const tomorrow = Utilities.formatDate(
      new Date(Date.now() + 24 * 60 * 60 * 1000),
      "Asia/Kolkata",
      "yyyy-MM-dd"
    );

    const company = (data.company || data.clientCompany || "").toString().trim();
    const website = (data.website || "").toString().trim();
    const region = (data.region || "Other").toString().trim();
    const niche = (data.niche || "").toString().trim();
    const name = (data.name || data.clientName || "").toString().trim();
    const role = (data.role || "").toString().trim();
    const email = (data.email || data.clientEmail || "").toString().trim();
    const source = (data.source || "Inbound Web").toString().trim();
    const estValue = data.value ? Number(data.value) : "";
    const tier = (data.tier || data.clientTier || "").toString().trim();
    const message = (data.message || data.clientMessage || "").toString().trim();
    const notes = [tier ? `Tier: ${tier}` : "", message].filter(Boolean).join(" | ");

    sheet.appendRow([
      leadId,
      company || "(Unnamed Brand)",
      website,
      region,
      niche,
      name,
      role,
      email,
      source,
      "Researched",
      estValue,
      "Mohan K",
      tomorrow,
      notes,
    ]);

    if (ALERT_EMAIL) {
      MailApp.sendEmail({
        to: ALERT_EMAIL,
        subject: `New Global Lead: ${leadId} — ${company || name || "Website Brief"}`,
        body: [
          `Lead ID: ${leadId}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company}`,
          `Region: ${region}`,
          `Tier: ${tier}`,
          `Source: ${source}`,
          `Next Follow-Up: ${tomorrow}`,
          "",
          `Notes / Message:\n${message}`,
          "",
          `Open CRM: ${ss.getUrl()}`,
        ].join("\n"),
      });
    }

    return jsonResponse({ ok: true, leadId });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
