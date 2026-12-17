# Google Classroom Integration & Revenue Operations Guide

This guide explains how to connect your private **Google Classrooms** and payment links to [learning/index.html](index.html) using [classroom-config.js](classroom-config.js).

---

## 1. Create Your Four Google Classrooms

Create one private classroom per exam track at [classroom.google.com](https://classroom.google.com/):

1. `Edexcel Mathematics — Guided Mastery (pcooma.com)`
2. `Cambridge Mathematics (9709 / 0580) — Guided Mastery (pcooma.com)`
3. `Edexcel Physics — Guided Mastery (pcooma.com)`
4. `Cambridge Physics (9702 / 0625) — Guided Mastery (pcooma.com)`

### Recommended Topic Structure Inside Each Classroom
Under **Classwork -> Create -> Topic**, mirror the website's 4-pillar structure for every syllabus unit:
- `01 · Short Notes (Guided Discovery)`
- `02 · Mind Maps (Visual Synthesis)`
- `03 · Past Papers (Topic-Classified + Mark Schemes)`
- `04 · Revision Papers (Bloom's-Tiered Quizzes & Timed Tests)`

> **Tip:** Use **Google Forms (Quiz Mode)** inside `04 · Revision Papers` so Foundation and Application MCQs auto-grade immediately, while keeping your time focused on marking L4–L5 extended scripts.

---

## 2. Anti-Sharing & Content Protection Checklist

Because paid study packs should not be redistributed freely:
1. Open **Classroom Settings (gear icon) -> General -> Invite codes**.
2. Set **Manage invite codes** to **Turned off** (or **Disabled**).
3. Enrol paying students **strictly by their verified Google email address** under **People -> Students -> Invite students**.
4. In Google Drive sharing settings for paid PDFs, disable **Download / Print / Copy** for viewers if you want read-only access, or stamp each PDF footer with your `pcooma.com` branding.

---

## 3. Connect Links & Prices in `classroom-config.js`

Open [classroom-config.js](classroom-config.js) and update:

1. **`classroom.courses`**: Paste the direct URL of each Google Classroom (`https://classroom.google.com/c/...`).
2. **`pricing`**: Update `lkrPrice`, `usdPrice`, and `cadence` for each tier.
3. **Checkout URLs**:
   - **Sri Lanka (`checkoutUrlLkr`)**: Paste your PayHere payment link, or leave it blank `''` to route students to a pre-filled WhatsApp bank-transfer confirmation message.
   - **International (`checkoutUrlUsd`)**: Paste your Lemon Squeezy or Gumroad product checkout URL, or leave blank `''` for WhatsApp enquiry.

---

## 4. Optional: Auto-Invite Students via Google Apps Script

Once you use PayHere, Lemon Squeezy, or Gumroad webhooks, you can automate Classroom invitations from a Google Sheet:

1. Create a Google Sheet with columns: `Timestamp | Student Email | Course Key | Payment Ref | Status`.
2. Open **Extensions -> Apps Script**, enable the **Google Classroom API** under **Services (+)**, and use a script like:

```javascript
function inviteEnrolledStudent(studentEmail, courseId) {
  const invitation = {
    userId: studentEmail,
    courseId: courseId,
    role: 'STUDENT'
  };
  Classroom.Invitations.create(invitation);
}
```

3. Trigger `inviteEnrolledStudent()` whenever a new paid row is appended to the sheet, and update `Status` to `Invited`.
