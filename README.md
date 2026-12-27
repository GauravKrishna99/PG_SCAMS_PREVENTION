# RentShield

**Live demo:** https://pgscamsprevention.vercel.app/

RentShield helps students and parents spot risky PG/rental listings before they pay. It?s a hackathon prototype with a demo flow for browsing listings, booking a visit, checking a suspicious message, and preparing a recovery complaint.

![RentShield demo screenshot](docs/screenshot.png)
<!-- Add a screenshot or short GIF here (e.g. docs/screenshot.png) -->

## The problem

Students moving to a new city often have to decide fast, with little proof. Fake listings, pressure to send a token before visiting, and no paper trail when money goes missing are common. NCRB?s *Crime in India 2022* reported 65,893 cybercrime cases, up 24.4% from the previous year. RentShield is our attempt to put the warning signs in front of students before they pay.

## Features

- **Listing cards with risk signals** ? price, risk score, and sample verification/status labels. Open any listing on the live demo.
- **Guest browsing + sign-in when needed** ? you can browse without signing in; booking/profile actions ask for name and phone.
- **Visit booking (demo)** ? book a visit slot and see the booking in the dashboard.
- **Door QR / visit check (simulated)** ? ?Simulate door scan? confirms the visit and shows the token outcome, then points to the escrow step.
- **Scam message checker** ? paste a WhatsApp/broker message and get a rule-based risk score with red flags.
- **Recovery kit (demo)** ? paste a payment SMS, extract UTR/reference details, and generate a complaint draft.
- **Dashboard** ? bookings, saved homes, disputes, and a sample-data notice so demo records are clear.

## Tech stack

- **HTML, CSS, vanilla JavaScript** ? static frontend in `web/` (no framework, no build step).
- **Supabase (REST)** ? demo database for sign-ins, bookings, reports, and landlord profiles (anon insert; RLS intended).
- **Vercel** ? hosts the static app (`vercel.json` serves `web/`).
- **GitHub Actions** ? optional GitHub Pages deploy for `web/`.

## How to run it

**Prerequisite:** Python 3 (or any static file server).

```bash
python -m http.server 4173 --directory web
```

Open `http://localhost:4173`.

No install step.

## How it works

This is a static prototype. Listings, risk scores, QR checks, escrow, and verification results are simulated so judges can see the intended flow end to end. Form submissions are stored in browser state and also sent to Supabase for demo tracking. The scam checker uses simple rules/keyword checks, not an ML model.

## Team and what's next

**Team:** Chetna (Team Lead), Gaurav, Jivisha Sharma, Shaurya Jain

**What's next**
- Real owner/property verification (documents, KYC, on-ground checks)
- Live local rent data and better risk scoring
- Real payment/escrow with a compliant partner
- Server-side review checks (only after a real completed move-in)
- College/institution onboarding for trusted listings
