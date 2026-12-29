# RS Haji and Umra Service and Travels

An India-focused Umrah and Hajj booking website built with vanilla HTML, CSS, and JavaScript (no build step required).

## Features

- **Umrah & Hajj Packages**: Economy, Standard, Premium, Ramadan, Family, Senior Assisted Care, and CHGO Partner Hajj Waitlist.
- **Search, Filter & Side-by-Side Compare**: Filter by departure city (Chennai, Mumbai, Delhi, Hyderabad, Bengaluru, Kochi, Kolkata), budget (`₹`), duration, Haram distance, and preferred month; compare up to 3 packages.
- **Flexible Booking Customizer**: Book an all-in-one package or select services separately (flight, hotel, Nusuk Masar visa, transport, Indian meals, Ziyarat), add extras (insurance, Saudi 5G eSIM, Ihram kit, airport pickup, wheelchair support), choose UPI/card/net-banking advance + instalment schedule, and print a booking receipt.
- **4-Language Pilgrim Guide**: Step-by-step Umrah & Hajj guidance, essential duas (Arabic script + transliteration + translation), persistent packing checklist, and health rules in **English, தமிழ் (Tamil), اردو (Urdu, RTL), and हिन्दी (Hindi)**.
- **Customer Dashboard & Visa Tracker**: View payment balances, attach passport/photo files, contact the assigned group leader, and follow the 5-step Nusuk Masar visa timeline.
- **Admin Panel (`localStorage` Demo)**: KPI summary, booking & refund actions, visa stage updates, live package price/seat editor, new package creation, enquiries inbox, and CSV export.
- **Trust & Regulatory Notice**: Highlights India's Ministry of Minority Affairs HGO/CHGO process for Hajj and Saudi Arabia's Nusuk Masar platform for Umrah visas.

## Run Locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8080
```

## Before Going Live

1. Replace placeholder phone/WhatsApp numbers (`+91 98400 00000`), email, and sample operator/CHGO registration IDs in `data.js` and `index.html`.
2. Replace architectural SVG artwork in `art.js` with real licensed photography if desired.
3. Connect a backend and live payment gateway (such as Razorpay or Cashfree) for real bookings, authentication, document storage, and receipts.
