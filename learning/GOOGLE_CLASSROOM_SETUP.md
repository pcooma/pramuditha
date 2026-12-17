# Google Classroom Integration & Revenue Operations Guide

This guide explains how to connect your private **Google Classrooms**, payment checkouts, lead capture, and analytics to [learning/index.html](index.html) using [classroom-config.js](classroom-config.js).

---

## 1. Upload Your Ready-to-Use Flagship Pack (Edexcel Maths)

A private, ready-to-upload Classroom pack has been generated **outside** your public git repository at:
`/Users/pc/Downloads/Pcooma_Classroom_Upload_Pack/Edexcel_Maths_Flagship/`

1. Open [classroom.google.com](https://classroom.google.com/) and create: `Edexcel Mathematics — Guided Mastery (pcooma.com)`.
2. In **Settings -> General -> Invite codes**, set **Manage invite codes** to **Turned off** (students are invited by email only).
3. Under **Classwork -> Create -> Topic**, create:
   - `01 · Short Notes (Guided Discovery)` → upload `01_Edexcel_Maths_Topics01-04_Short_Notes.pdf`
   - `02 · Mind Maps (Visual Synthesis)` → upload your A4 Mind Maps
   - `03 · Past Papers (Topic-Classified + Mark Schemes)` → upload classified papers
   - `04 · Revision Papers (Bloom's-Tiered Quizzes)` → upload `02_Edexcel_Maths_Topics01-04_Revision_Pack_and_MarkScheme.pdf`
4. Copy your Classroom URL and paste it into `classroom.courses.edexcelMaths` inside [classroom-config.js](classroom-config.js).

*(Repeat the same 4-topic folder structure for Cambridge Maths, Edexcel Physics, and Cambridge Physics as you populate them.)*

---

## 2. Plug In Live Checkout & Lead Capture in `classroom-config.js`

Open [classroom-config.js](classroom-config.js) and fill in:

1. **International USD Checkout (`checkoutUrlUsd`):**
   - Create products on **Gumroad** or **Lemon Squeezy** for Single-Subject Pass (`$29`) and Guided Mastery (`$49/mo`).
   - Enable the **Google Email Address** custom field on checkout so you know which Google account to invite.
   - Paste the checkout URLs into `checkoutUrlUsd`.
2. **Sri Lanka LKR Checkout (`checkoutUrlLkr` & `bankTransfer`):**
   - Update `bankTransfer` (`bankName`, `accountName`, `accountNumber`, `branch`) with your Sri Lankan bank details for instant modal display, **or** paste your **PayHere** payment link into `checkoutUrlLkr`.
3. **Free Starter Pack Lead Capture (`leadCapture.formEndpoint`):**
   - Create a free form endpoint at [formspree.io](https://formspree.io/) and paste the URL into `leadCapture.formEndpoint` to collect every student's name, email, exam level, and preferred track automatically.
4. **Zero-Cookie Analytics (`analytics`):**
   - Paste your **Cloudflare Web Analytics** token (`cloudflareBeaconToken`) or **GA4** ID (`ga4MeasurementId`) to track visits, sample unlocks, and checkout clicks.

---

## 3. Optional: Auto-Invite Students via Google Apps Script (`doPost`)

To automatically log paid Gumroad / Lemon Squeezy / PayHere orders in Google Sheets and send a Google Classroom invitation:

1. Create a Google Sheet with columns: `Timestamp | Student Email | Course Key | Payment Ref | Status`.
2. Open **Extensions -> Apps Script**, click **Services (+)**, and add **Google Classroom API**.
3. Paste the script below and deploy as a **Web App** (`Execute as: Me`, `Who has access: Anyone`):

```javascript
const COURSE_IDS = {
  edexcelMaths: 'YOUR_EDEXCEL_MATHS_CLASSROOM_ID',
  cambridgeMaths: 'YOUR_CAMBRIDGE_MATHS_CLASSROOM_ID',
  edexcelPhysics: 'YOUR_EDEXCEL_PHYSICS_CLASSROOM_ID',
  cambridgePhysics: 'YOUR_CAMBRIDGE_PHYSICS_CLASSROOM_ID'
};

function doPost(e) {
  const data = JSON.parse(e.postData.contents || '{}');
  const email = (data.email || data.purchaser_email || '').trim();
  const courseKey = data.courseKey || 'edexcelMaths';
  const courseId = COURSE_IDS[courseKey];

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  let status = 'Skipped (missing email or courseId)';

  if (email && courseId) {
    Classroom.Invitations.create({
      userId: email,
      courseId: courseId,
      role: 'STUDENT'
    });
    status = 'Invited';
  }

  sheet.appendRow([new Date(), email, courseKey, data.order_id || '', status]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, status })).setMimeType(ContentService.MimeType.JSON);
}
```
