/* Shared EN <-> KN translation engine for Krishimela + Events pages.
   Swaps text-node content (icons/SVG untouched) and persists choice via localStorage. */
(function () {
  var KN = {
    /* ---- global bar / nav ---- */
    "University Home": "ವಿಶ್ವವಿದ್ಯಾಲಯ ಮುಖಪುಟ",
    "Notifications": "ಅಧಿಸೂಚನೆಗಳು",
    "About": "ನಮ್ಮ ಬಗ್ಗೆ",
    "Exhibitions": "ಪ್ರದರ್ಶನಗಳು",
    "Book a Stall": "ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸಿ",
    "Schedule": "ವೇಳಾಪಟ್ಟಿ",
    "Downloads": "ಡೌನ್‌ಲೋಡ್‌ಗಳು",
    "Events": "ಕಾರ್ಯಕ್ರಮಗಳು",
    "Contact": "ಸಂಪರ್ಕ",

    /* ---- header ---- */
    "Krishimela 2025": "ಕೃಷಿಮೇಳ 2025",
    "University of Agricultural Sciences, Bangalore": "ಕೃಷಿ ವಿಜ್ಞಾನಗಳ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಬೆಂಗಳೂರು",
    "Scientific Events": "ವೈಜ್ಞಾನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",

    /* ---- hero (home) ---- */
    "Flagship Agricultural Fair · 50+ Years": "ಪ್ರಮುಖ ಕೃಷಿ ಮೇಳ · 50+ ವರ್ಷಗಳು",
    "Four days of agricultural innovation, technology, livestock & farmer engagement — hosted at the GKVK Campus, Bengaluru. Open to farmers, exhibitors, students and the public.": "ನಾಲ್ಕು ದಿನಗಳ ಕೃಷಿ ನಾವೀನ್ಯತೆ, ತಂತ್ರಜ್ಞಾನ, ಜಾನುವಾರು ಮತ್ತು ರೈತ ಸಂವಾದ — ಬೆಂಗಳೂರಿನ ಜಿಕೆವಿಕೆ ಆವರಣದಲ್ಲಿ. ರೈತರು, ಪ್ರದರ್ಶಕರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕರಿಗೆ ಮುಕ್ತ.",
    "Book Your Stall": "ನಿಮ್ಮ ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸಿ",
    "Visitor Information": "ಸಂದರ್ಶಕರ ಮಾಹಿತಿ",

    /* ---- quick facts ---- */
    "Dates": "ದಿನಾಂಕಗಳು",
    "Thursday – Sunday": "ಗುರುವಾರ – ಭಾನುವಾರ",
    "Venue": "ಸ್ಥಳ",
    "GKVK Campus": "ಜಿಕೆವಿಕೆ ಆವರಣ",
    "Entry": "ಪ್ರವೇಶ",
    "Free for visitors": "ಸಂದರ್ಶಕರಿಗೆ ಉಚಿತ",
    "Stalls require booking": "ಮಳಿಗೆಗಳಿಗೆ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಅಗತ್ಯ",
    "Press Meet": "ಪತ್ರಿಕಾಗೋಷ್ಠಿ",

    /* ---- about ---- */
    "About the Mela": "ಮೇಳದ ಬಗ್ಗೆ",
    "India's largest farmer-focused agri exhibition": "ಭಾರತದ ಅತಿದೊಡ್ಡ ರೈತ-ಕೇಂದ್ರಿತ ಕೃಷಿ ಪ್ರದರ್ಶನ",
    "Krishimela brings together three major exhibitions under one event — the": "ಕೃಷಿಮೇಳವು ಮೂರು ಪ್ರಮುಖ ಪ್ರದರ್ಶನಗಳನ್ನು ಒಂದೇ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ —",
    "Agricultural Exhibition": "ಕೃಷಿ ಪ್ರದರ್ಶನ",
    ", the": ",",
    ", and the": ", ಮತ್ತು",
    "Agricultural Engineering Exhibition": "ಕೃಷಿ ಎಂಜಿನಿಯರಿಂಗ್ ಪ್ರದರ್ಶನ",
    "Animal Sciences Exhibition": "ಪಶು ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ",
    "— alongside the release of new crop varieties & technologies, farmer award ceremonies, live demonstrations and a marketplace of agri-businesses.": "— ಜೊತೆಗೆ ಹೊಸ ಬೆಳೆ ತಳಿಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನಗಳ ಬಿಡುಗಡೆ, ರೈತ ಪ್ರಶಸ್ತಿ ಸಮಾರಂಭಗಳು, ನೇರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಳು ಮತ್ತು ಕೃಷಿ-ಉದ್ಯಮಗಳ ಮಾರುಕಟ್ಟೆ.",
    "Each year it draws lakhs of farmers, students and industry partners to the GKVK campus for knowledge exchange and direct access to the latest in agriculture.": "ಪ್ರತಿ ವರ್ಷ ಇದು ಲಕ್ಷಾಂತರ ರೈತರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಉದ್ಯಮ ಪಾಲುದಾರರನ್ನು ಜ್ಞಾನ ವಿನಿಮಯ ಮತ್ತು ಕೃಷಿಯ ಇತ್ತೀಚಿನ ಮಾಹಿತಿಗೆ ನೇರ ಪ್ರವೇಶಕ್ಕಾಗಿ ಜಿಕೆವಿಕೆ ಆವರಣಕ್ಕೆ ಸೆಳೆಯುತ್ತದೆ.",
    "Exhibition zones": "ಪ್ರದರ್ಶನ ವಲಯಗಳು",
    "Days of programming": "ಕಾರ್ಯಕ್ರಮದ ದಿನಗಳು",
    "Expected footfall": "ನಿರೀಕ್ಷಿತ ಭಾಗವಹಿಸುವಿಕೆ",
    "Stalls & exhibits": "ಮಳಿಗೆಗಳು ಮತ್ತು ಪ್ರದರ್ಶನಗಳು",
    "50+ years": "50+ ವರ್ಷಗಳು",
    "of serving farmers": "ರೈತರ ಸೇವೆಯಲ್ಲಿ",

    /* ---- zones ---- */
    "Three Exhibitions": "ಮೂರು ಪ್ರದರ್ಶನಗಳು",
    "Explore the zones": "ವಲಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    "Each zone is curated by a dedicated faculty coordinator — jump straight to the right contact below.": "ಪ್ರತಿ ವಲಯವನ್ನು ಮೀಸಲಾದ ಬೋಧಕ ಸಂಯೋಜಕರು ನಿರ್ವಹಿಸುತ್ತಾರೆ — ಕೆಳಗಿನ ಸರಿಯಾದ ಸಂಪರ್ಕಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ.",
    "Agricultural Engineering": "ಕೃಷಿ ಎಂಜಿನಿಯರಿಂಗ್",
    "Animal Sciences": "ಪಶು ವಿಜ್ಞಾನ",
    "New crop varieties, technologies, organic & sustainable farming practices.": "ಹೊಸ ಬೆಳೆ ತಳಿಗಳು, ತಂತ್ರಜ್ಞಾನಗಳು, ಸಾವಯವ ಮತ್ತು ಸುಸ್ಥಿರ ಕೃಷಿ ಪದ್ಧತಿಗಳು.",
    "Farm mechanisation, implements, irrigation and processing technology.": "ಕೃಷಿ ಯಾಂತ್ರೀಕರಣ, ಉಪಕರಣಗಳು, ನೀರಾವರಿ ಮತ್ತು ಸಂಸ್ಕರಣ ತಂತ್ರಜ್ಞಾನ.",
    "Livestock, dairy, poultry and veterinary science demonstrations.": "ಜಾನುವಾರು, ಹೈನುಗಾರಿಕೆ, ಕೋಳಿ ಸಾಕಣೆ ಮತ್ತು ಪಶುವೈದ್ಯ ವಿಜ್ಞಾನ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಳು.",

    /* ---- booking ---- */
    "Exhibitors": "ಪ್ರದರ್ಶಕರು",
    "Book your exhibition stall": "ನಿಮ್ಮ ಪ್ರದರ್ಶನ ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸಿ",
    "Reserve your space across any of the three exhibition zones. Submit the quick enquiry and our coordinators will confirm availability and pricing.": "ಮೂರು ಪ್ರದರ್ಶನ ವಲಯಗಳಲ್ಲಿ ಯಾವುದರಲ್ಲೂ ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಕಾಯ್ದಿರಿಸಿ. ತ್ವರಿತ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ, ನಮ್ಮ ಸಂಯೋಜಕರು ಲಭ್ಯತೆ ಮತ್ತು ಬೆಲೆಯನ್ನು ದೃಢೀಕರಿಸುತ್ತಾರೆ.",
    "Choose Agriculture, Engineering or Animal Sciences zones": "ಕೃಷಿ, ಎಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಪಶು ವಿಜ್ಞಾನ ವಲಯಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "High-footfall positioning across 4 days": "4 ದಿನಗಳಲ್ಲಿ ಹೆಚ್ಚು ಜನಸಂದಣಿಯ ಸ್ಥಾನ",
    "Direct access to thousands of farmers & buyers": "ಸಾವಿರಾರು ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರಿಗೆ ನೇರ ಪ್ರವೇಶ",
    "Stall Booking Enquiry": "ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸುವಿಕೆ ವಿಚಾರಣೆ",
    "Takes under a minute · or download the full form below": "ಒಂದು ನಿಮಿಷಕ್ಕಿಂತ ಕಡಿಮೆ · ಅಥವಾ ಕೆಳಗಿನ ಪೂರ್ಣ ನಮೂನೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    "Organisation / Name": "ಸಂಸ್ಥೆ / ಹೆಸರು",
    "Phone": "ದೂರವಾಣಿ",
    "Email": "ಇಮೇಲ್",
    "Exhibition Zone": "ಪ್ರದರ್ಶನ ವಲಯ",
    "Submit Enquiry": "ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ",
    "Prefer the official form?": "ಅಧಿಕೃತ ನಮೂನೆ ಬಯಸುವಿರಾ?",
    "Download Stall Booking Form (PDF)": "ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸುವಿಕೆ ನಮೂನೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (PDF)",
    "Enquiry received": "ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
    "A coordinator will reach out shortly. (Demo form)": "ಸಂಯೋಜಕರು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ. (ಡೆಮೋ ನಮೂನೆ)",
    "Your name or company": "ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಕಂಪನಿ",
    "Mobile number": "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",

    /* ---- resources ---- */
    "Everything you need, in one place": "ನಿಮಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ",
    "Grouped by who needs it — with file type and date so you always grab the current 2025 version.": "ಯಾರಿಗೆ ಬೇಕು ಎಂಬ ಆಧಾರದಲ್ಲಿ ಗುಂಪು ಮಾಡಲಾಗಿದೆ — ಫೈಲ್ ಪ್ರಕಾರ ಮತ್ತು ದಿನಾಂಕದೊಂದಿಗೆ, ಇದರಿಂದ ನೀವು ಯಾವಾಗಲೂ ಪ್ರಸ್ತುತ 2025 ಆವೃತ್ತಿಯನ್ನು ಪಡೆಯುತ್ತೀರಿ.",
    "For Exhibitors": "ಪ್ರದರ್ಶಕರಿಗಾಗಿ",
    "For Visitors & Farmers": "ಸಂದರ್ಶಕರು ಮತ್ತು ರೈತರಿಗಾಗಿ",
    "Visitors": "ಸಂದರ್ಶಕರು",
    "Booking, committee structure and event identity assets.": "ಕಾಯ್ದಿರಿಸುವಿಕೆ, ಸಮಿತಿ ರಚನೆ ಮತ್ತು ಕಾರ್ಯಕ್ರಮ ಗುರುತಿನ ಸಂಪನ್ಮೂಲಗಳು.",
    "Posters, programme and farmer award information.": "ಪೋಸ್ಟರ್‌ಗಳು, ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ರೈತ ಪ್ರಶಸ್ತಿ ಮಾಹಿತಿ.",
    "Stall Booking Form": "ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸುವಿಕೆ ನಮೂನೆ",
    "Reserve your exhibition space · 2025": "ನಿಮ್ಮ ಪ್ರದರ್ಶನ ಸ್ಥಳ ಕಾಯ್ದಿರಿಸಿ · 2025",
    "Committees Constitution": "ಸಮಿತಿಗಳ ರಚನೆ",
    "Organising committee details · 2025": "ಸಂಘಟನಾ ಸಮಿತಿ ವಿವರಗಳು · 2025",
    "Krishimela Logo": "ಕೃಷಿಮೇಳ ಲಾಂಛನ",
    "Official event logo · high-res JPG": "ಅಧಿಕೃತ ಕಾರ್ಯಕ್ರಮ ಲಾಂಛನ · ಹೈ-ರೆಸ್ JPG",
    "Varieties & Technologies for Release": "ಬಿಡುಗಡೆಗಾಗಿ ತಳಿಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನಗಳು",
    "New crop varieties & tech · 2025": "ಹೊಸ ಬೆಳೆ ತಳಿಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನ · 2025",
    "Event Poster": "ಕಾರ್ಯಕ್ರಮ ಪೋಸ್ಟರ್",
    "Print & share · 2025": "ಮುದ್ರಿಸಿ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಿ · 2025",
    "Pamphlet / Programme": "ಕರಪತ್ರ / ಕಾರ್ಯಕ್ರಮ",
    "Schedule & highlights · 2025": "ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಮುಖ್ಯಾಂಶಗಳು · 2025",
    "Farmers Awards Notification": "ರೈತ ಪ್ರಶಸ್ತಿ ಅಧಿಸೂಚನೆ",
    "Award categories & nominees · 2025": "ಪ್ರಶಸ್ತಿ ವರ್ಗಗಳು ಮತ್ತು ನಾಮನಿರ್ದೇಶಿತರು · 2025",
    "Press Meet Invitation": "ಪತ್ರಿಕಾಗೋಷ್ಠಿ ಆಹ್ವಾನ",
    "Open": "ತೆರೆಯಿರಿ",
    "Get": "ಪಡೆಯಿರಿ",
    "View": "ವೀಕ್ಷಿಸಿ",

    /* ---- schedule ---- */
    "Programme & Live": "ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ನೇರ ಪ್ರಸಾರ",
    "Four days, day-by-day": "ನಾಲ್ಕು ದಿನಗಳು, ದಿನವಾರು",
    "Pick a day to see the programme and watch the live stream.": "ಕಾರ್ಯಕ್ರಮ ನೋಡಲು ಮತ್ತು ನೇರ ಪ್ರಸಾರ ವೀಕ್ಷಿಸಲು ಒಂದು ದಿನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    "Inauguration & opening ceremony": "ಉದ್ಘಾಟನೆ ಮತ್ತು ಆರಂಭ ಸಮಾರಂಭ",
    "Release of new crop varieties & technologies": "ಹೊಸ ಬೆಳೆ ತಳಿಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞಾನಗಳ ಬಿಡುಗಡೆ",
    "Agricultural Exhibition zone walkthrough": "ಕೃಷಿ ಪ್ರದರ್ಶನ ವಲಯ ವೀಕ್ಷಣೆ",
    "Farmer interaction session": "ರೈತ ಸಂವಾದ ಗೋಷ್ಠಿ",
    "Agricultural Engineering Exhibition demos": "ಕೃಷಿ ಎಂಜಿನಿಯರಿಂಗ್ ಪ್ರದರ್ಶನ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಳು",
    "Farm mechanisation showcase": "ಕೃಷಿ ಯಾಂತ್ರೀಕರಣ ಪ್ರದರ್ಶನ",
    "Technical seminar for farmers": "ರೈತರಿಗಾಗಿ ತಾಂತ್ರಿಕ ವಿಚಾರ ಸಂಕಿರಣ",
    "Animal Sciences Exhibition & livestock show": "ಪಶು ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ ಮತ್ತು ಜಾನುವಾರು ಪ್ರದರ್ಶನ",
    "Dairy & poultry demonstrations": "ಹೈನುಗಾರಿಕೆ ಮತ್ತು ಕೋಳಿ ಸಾಕಣೆ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಳು",
    "Cultural programme": "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ",
    "Farmers Awards ceremony": "ರೈತ ಪ್ರಶಸ್ತಿ ಸಮಾರಂಭ",
    "Valedictory & closing": "ಸಮಾರೋಪ ಮತ್ತು ಮುಕ್ತಾಯ",
    "Open exhibition (final day)": "ಮುಕ್ತ ಪ್ರದರ್ಶನ (ಕೊನೆಯ ದಿನ)",
    "Live · Day 1": "ನೇರ · ದಿನ 1",
    "Live · Day 2": "ನೇರ · ದಿನ 2",
    "Live · Day 3": "ನೇರ · ದಿನ 3",
    "Live · Day 4": "ನೇರ · ದಿನ 4",
    "Watch on YouTube": "ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ",

    /* ---- contacts ---- */
    "Coordinators": "ಸಂಯೋಜಕರು",
    "Talk to the right person": "ಸರಿಯಾದ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ",
    "Each exhibition zone has a dedicated coordinator for stall booking & enquiries.": "ಪ್ರತಿ ಪ್ರದರ್ಶನ ವಲಯವು ಮಳಿಗೆ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಮತ್ತು ವಿಚಾರಣೆಗಳಿಗೆ ಮೀಸಲಾದ ಸಂಯೋಜಕರನ್ನು ಹೊಂದಿದೆ.",
    "Professor": "ಪ್ರಾಧ್ಯಾಪಕ",
    "Special Officer": "ವಿಶೇಷ ಅಧಿಕಾರಿ",
    "Professor & Head": "ಪ್ರಾಧ್ಯಾಪಕ ಮತ್ತು ಮುಖ್ಯಸ್ಥ",
    "General enquiries:": "ಸಾಮಾನ್ಯ ವಿಚಾರಣೆಗಳು:",
    "Email:": "ಇಮೇಲ್:",

    /* ---- footer ---- */
    "UAS Bangalore": "ಯುಎಎಸ್ ಬೆಂಗಳೂರು",
    "University of Agricultural Sciences, GKVK, Bengaluru – 560065. Host of Krishimela 2025.": "ಕೃಷಿ ವಿಜ್ಞಾನಗಳ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಜಿಕೆವಿಕೆ, ಬೆಂಗಳೂರು – 560065. ಕೃಷಿಮೇಳ 2025 ಆಯೋಜಕರು.",
    "University of Agricultural Sciences, GKVK, Bengaluru – 560065.": "ಕೃಷಿ ವಿಜ್ಞಾನಗಳ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಜಿಕೆವಿಕೆ, ಬೆಂಗಳೂರು – 560065.",
    "University": "ವಿಶ್ವವಿದ್ಯಾಲಯ",
    "Portals": "ಪೋರ್ಟಲ್‌ಗಳು",
    "Quick Links": "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
    "Home": "ಮುಖಪುಟ",
    "Admissions": "ಪ್ರವೇಶಾತಿ",
    "Colleges": "ಕಾಲೇಜುಗಳು",
    "Academics": "ಶೈಕ್ಷಣಿಕ",
    "Research": "ಸಂಶೋಧನೆ",
    "Extension": "ವಿಸ್ತರಣೆ",
    "Alumni Portal": "ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ ಪೋರ್ಟಲ್",
    "Study in India": "ಸ್ಟಡಿ ಇನ್ ಇಂಡಿಯಾ",
    "Library & Publications": "ಗ್ರಂಥಾಲಯ ಮತ್ತು ಪ್ರಕಟಣೆಗಳು",
    "KVKs & Research": "ಕೆವಿಕೆ ಮತ್ತು ಸಂಶೋಧನೆ",
    "Placements · NSS / NCC": "ಉದ್ಯೋಗ · ಎನ್‌ಎಸ್‌ಎಸ್ / ಎನ್‌ಸಿಸಿ",

    /* ============ EVENTS PAGE (editorial) ============ */
    "Main page / Events": "ಮುಖಪುಟ / ಕಾರ್ಯಕ್ರಮಗಳು",
    "Krishimela & UAS events run throughout the year — from the flagship agricultural fair to conferences, seminars, training programmes and important days.": "ಕೃಷಿಮೇಳ ಮತ್ತು ಯುಎಎಸ್ ಕಾರ್ಯಕ್ರಮಗಳು ವರ್ಷವಿಡೀ ನಡೆಯುತ್ತವೆ — ಪ್ರಮುಖ ಕೃಷಿ ಮೇಳದಿಂದ ಸಮ್ಮೇಳನಗಳು, ವಿಚಾರ ಸಂಕಿರಣಗಳು, ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಮಹತ್ವದ ದಿನಗಳವರೆಗೆ.",
    "More info": "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ",
    "See more events": "ಇನ್ನಷ್ಟು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನೋಡಿ",
    "Browse by category": "ವರ್ಗದ ಮೂಲಕ ವೀಕ್ಷಿಸಿ",
    "Explore": "ಅನ್ವೇಷಿಸಿ",
    "Library": "ಗ್ರಂಥಾಲಯ",
    "7 editions · 2020–2026": "7 ಆವೃತ್ತಿಗಳು · 2020–2026",
    "National & international": "ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಅಂತಾರಾಷ್ಟ್ರೀಯ",
    "Online learning": "ಆನ್‌ಲೈನ್ ಕಲಿಕೆ",
    "Agri-startups": "ಕೃಷಿ-ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು",
    "Entrepreneurship": "ಉದ್ಯಮಶೀಲತೆ",
    "Trends & prospects": "ಪ್ರವೃತ್ತಿಗಳು ಮತ್ತು ನಿರೀಕ್ಷೆಗಳು",
    "Commemorations": "ಸ್ಮರಣೆಗಳು",
    "Annual anniversary": "ವಾರ್ಷಿಕ ವಾರ್ಷಿಕೋತ್ಸವ",
    "Calendar of Events": "ಕಾರ್ಯಕ್ರಮಗಳ ಕ್ಯಾಲೆಂಡರ್",
    "Past": "ಹಿಂದಿನ",
    "View all events": "ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "Workshop": "ಕಾರ್ಯಾಗಾರ",
    "Study of mites & ticks": "ಹುಳಗಳು ಮತ್ತು ಉಣ್ಣೆಗಳ ಅಧ್ಯಯನ",
    "Crop genetics & breeding": "ಬೆಳೆ ತಳಿಶಾಸ್ತ್ರ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿ",
    "Pest management workshop": "ಕೀಟ ನಿರ್ವಹಣಾ ಕಾರ್ಯಾಗಾರ",
    "4-week skill course": "4-ವಾರಗಳ ಕೌಶಲ ಕೋರ್ಸ್",
    "Commemoration of city's founder": "ನಗರದ ಸ್ಥಾಪಕರ ಸ್ಮರಣೆ",
    /* ============ EVENTS PAGE (cards/filters) ============ */
    "Conferences · Seminars · Workshops · Science Week": "ಸಮ್ಮೇಳನಗಳು · ವಿಚಾರ ಸಂಕಿರಣಗಳು · ಕಾರ್ಯಾಗಾರಗಳು · ವಿಜ್ಞಾನ ಸಪ್ತಾಹ",
    "Scientific Events at UAS Bangalore": "ಯುಎಎಸ್ ಬೆಂಗಳೂರಿನಲ್ಲಿ ವೈಜ್ಞಾನಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
    "Discover conferences, symposia, training programmes and flagship events advancing agricultural science — all in one place.": "ಕೃಷಿ ವಿಜ್ಞಾನವನ್ನು ಮುನ್ನಡೆಸುವ ಸಮ್ಮೇಳನಗಳು, ವಿಚಾರ ಸಂಕಿರಣಗಳು, ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಪ್ರಮುಖ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಅನ್ವೇಷಿಸಿ.",
    "Search events — e.g. Science Week, Acarology, Startup…": "ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹುಡುಕಿ — ಉದಾ. ವಿಜ್ಞಾನ ಸಪ್ತಾಹ, ಅಕರಾಲಜಿ, ಸ್ಟಾರ್ಟ್‌ಅಪ್…",
    "Search": "ಹುಡುಕಿ",
    "Upcoming events": "ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು",
    "Event categories": "ಕಾರ್ಯಕ್ರಮ ವರ್ಗಗಳು",
    "Science Week edition": "ವಿಜ್ಞಾನ ಸಪ್ತಾಹ ಆವೃತ್ತಿ",
    "Years of legacy": "ವರ್ಷಗಳ ಪರಂಪರೆ",
    "Featured": "ವೈಶಿಷ್ಟ್ಯ",
    "Spotlight event": "ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮ",
    "Flagship": "ಪ್ರಮುಖ",
    "Science Week 2026": "ವಿಜ್ಞಾನ ಸಪ್ತಾಹ 2026",
    "UAS Bangalore's flagship celebration of agricultural research — special lectures, poster & oral presentations, and live streaming across four days.": "ಕೃಷಿ ಸಂಶೋಧನೆಯ ಯುಎಎಸ್ ಬೆಂಗಳೂರಿನ ಪ್ರಮುಖ ಆಚರಣೆ — ವಿಶೇಷ ಉಪನ್ಯಾಸಗಳು, ಪೋಸ್ಟರ್ ಮತ್ತು ಮೌಖಿಕ ಪ್ರಸ್ತುತಿಗಳು, ಮತ್ತು ನಾಲ್ಕು ದಿನಗಳ ನೇರ ಪ್ರಸಾರ.",
    "GKVK Campus, Bengaluru": "ಜಿಕೆವಿಕೆ ಆವರಣ, ಬೆಂಗಳೂರು",
    "Researchers · Students · Public": "ಸಂಶೋಧಕರು · ವಿದ್ಯಾರ್ಥಿಗಳು · ಸಾರ್ವಜನಿಕರು",
    "Live streamed": "ನೇರ ಪ್ರಸಾರ",
    "Register": "ನೋಂದಣಿ",
    "View details": "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "What's on": "ಏನು ನಡೆಯುತ್ತಿದೆ",
    "Filter by type or search above to find what's relevant to you.": "ಪ್ರಕಾರದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ ಅಥವಾ ನಿಮಗೆ ಸಂಬಂಧಿಸಿದದನ್ನು ಹುಡುಕಲು ಮೇಲೆ ಹುಡುಕಿ.",
    "All": "ಎಲ್ಲಾ",
    "Conferences": "ಸಮ್ಮೇಳನಗಳು",
    "Seminars": "ವಿಚಾರ ಸಂಕಿರಣಗಳು",
    "Workshops & Training": "ಕಾರ್ಯಾಗಾರಗಳು ಮತ್ತು ತರಬೇತಿ",
    "Important Days": "ಮಹತ್ವದ ದಿನಗಳು",
    "Important Day": "ಮಹತ್ವದ ದಿನ",
    "Conference": "ಸಮ್ಮೇಳನ",
    "Seminar": "ವಿಚಾರ ಸಂಕಿರಣ",
    "Training": "ತರಬೇತಿ",
    "Announcement": "ಪ್ರಕಟಣೆ",
    "Soon": "ಶೀಘ್ರದಲ್ಲೇ",
    "Upcoming": "ಮುಂಬರುವ",
    "Dates TBA": "ದಿನಾಂಕ ಪ್ರಕಟಿಸಬೇಕಿದೆ",
    "Highlight": "ಮುಖ್ಯಾಂಶ",
    "Details": "ವಿವರಗಳು",
    "Read more": "ಇನ್ನಷ್ಟು ಓದಿ",
    "View page": "ಪುಟ ವೀಕ್ಷಿಸಿ",
    "Convocation 2026": "ಘಟಿಕೋತ್ಸವ 2026",
    "Degree conferment ceremony": "ಪದವಿ ಪ್ರದಾನ ಸಮಾರಂಭ",
    "World Bee Day 2026": "ವಿಶ್ವ ಜೇನುನೊಣ ದಿನ 2026",
    "Pollinators & sustainable agriculture": "ಪರಾಗಸ್ಪರ್ಶಕಗಳು ಮತ್ತು ಸುಸ್ಥಿರ ಕೃಷಿ",
    "Open to all": "ಎಲ್ಲರಿಗೂ ಮುಕ್ತ",
    "Walk with Agriculture Environment": "ಕೃಷಿ ಪರಿಸರದೊಂದಿಗೆ ನಡಿಗೆ",
    "Environment awareness walk": "ಪರಿಸರ ಜಾಗೃತಿ ನಡಿಗೆ",
    "Agri Startup Conclave 2.0": "ಕೃಷಿ ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಸಮಾವೇಶ 2.0",
    "Innovate, Sustain & Scale · 2026": "ಇನ್ನೋವೇಟ್, ಸಸ್ಟೈನ್ & ಸ್ಕೇಲ್ · 2026",
    "Startups & entrepreneurs": "ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಉದ್ಯಮಿಗಳು",
    "AERA Seminar 2026": "AERA ವಿಚಾರ ಸಂಕಿರಣ 2026",
    "Agricultural economics research": "ಕೃಷಿ ಅರ್ಥಶಾಸ್ತ್ರ ಸಂಶೋಧನೆ",
    "Lectures · posters · presentations": "ಉಪನ್ಯಾಸಗಳು · ಪೋಸ್ಟರ್‌ಗಳು · ಪ್ರಸ್ತುತಿಗಳು",
    "Krishimela 2026": "ಕೃಷಿಮೇಳ 2026",
    "Flagship agricultural fair": "ಪ್ರಮುಖ ಕೃಷಿ ಮೇಳ",
    "Innovative Startups in Agriculture": "ಕೃಷಿಯಲ್ಲಿ ನವೀನ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು",
    "Entrepreneurship programme": "ಉದ್ಯಮಶೀಲತೆ ಕಾರ್ಯಕ್ರಮ",
    "Founders & students": "ಸಂಸ್ಥಾಪಕರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳು",
    "IIRF Ranking — #7 for UASB": "IIRF ಶ್ರೇಯಾಂಕ — UASB ಗೆ #7",
    "National recognition": "ರಾಷ್ಟ್ರೀಯ ಮಾನ್ಯತೆ",
    "Institutional achievement": "ಸಾಂಸ್ಥಿಕ ಸಾಧನೆ",
    "Browse by type": "ಪ್ರಕಾರದ ಮೂಲಕ ವೀಕ್ಷಿಸಿ",
    "Explore the full archive across recurring programme tracks.": "ಪುನರಾವರ್ತಿತ ಕಾರ್ಯಕ್ರಮ ವಿಭಾಗಗಳಾದ್ಯಂತ ಸಂಪೂರ್ಣ ಸಂಗ್ರಹವನ್ನು ಅನ್ವೇಷಿಸಿ.",
    "Science Week": "ವಿಜ್ಞಾನ ಸಪ್ತಾಹ",
    "Annual research celebration, 2020–2026.": "ವಾರ್ಷಿಕ ಸಂಶೋಧನಾ ಆಚರಣೆ, 2020–2026.",
    "7 editions →": "7 ಆವೃತ್ತಿಗಳು →",
    "National & international conferences and symposia.": "ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಅಂತಾರಾಷ್ಟ್ರೀಯ ಸಮ್ಮೇಳನಗಳು ಮತ್ತು ವಿಚಾರ ಸಂಕಿರಣಗಳು.",
    "Browse →": "ವೀಕ್ಷಿಸಿ →",
    "Virtual Courses": "ವರ್ಚುವಲ್ ಕೋರ್ಸ್‌ಗಳು",
    "Online learning, incl. Climate Change global learning.": "ಆನ್‌ಲೈನ್ ಕಲಿಕೆ, ಹವಾಮಾನ ಬದಲಾವಣೆ ಜಾಗತಿಕ ಕಲಿಕೆ ಸೇರಿದಂತೆ.",
    "Winter Schools": "ವಿಂಟರ್ ಸ್ಕೂಲ್‌ಗಳು",
    "Agri-startups & entrepreneurship development.": "ಕೃಷಿ-ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ ಅಭಿವೃದ್ಧಿ.",
    "Training (NTPEDP)": "ತರಬೇತಿ (NTPEDP)",
    "Empowerment & entrepreneurship training.": "ಸಬಲೀಕರಣ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ ತರಬೇತಿ.",
    "Biotech — BTFP": "ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ — BTFP",
    "Biotechnological trends & prospects.": "ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಪ್ರವೃತ್ತಿಗಳು ಮತ್ತು ನಿರೀಕ್ಷೆಗಳು.",
    "Commemorations & observances.": "ಸ್ಮರಣೆಗಳು ಮತ್ತು ಆಚರಣೆಗಳು.",
    "Foundation Day": "ಸ್ಥಾಪನಾ ದಿನ",
    "Annual university anniversary.": "ವಾರ್ಷಿಕ ವಿಶ್ವವಿದ್ಯಾಲಯ ವಾರ್ಷಿಕೋತ್ಸವ.",
    "Archive": "ಸಂಗ್ರಹ",
    "Past events": "ಹಿಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು",
    "A record of recently concluded events with media & proceedings.": "ಮಾಧ್ಯಮ ಮತ್ತು ಕಲಾಪಗಳೊಂದಿಗೆ ಇತ್ತೀಚೆಗೆ ಮುಗಿದ ಕಾರ್ಯಕ್ರಮಗಳ ದಾಖಲೆ.",
    "View full archive": "ಸಂಪೂರ್ಣ ಸಂಗ್ರಹ ವೀಕ್ಷಿಸಿ",
    "60th Foundation Day 2025": "60ನೇ ಸ್ಥಾಪನಾ ದಿನ 2025",
    "University anniversary celebration": "ವಿಶ್ವವಿದ್ಯಾಲಯ ವಾರ್ಷಿಕೋತ್ಸವ ಆಚರಣೆ",
    "National Symposium in Acarology 2025": "ಅಕರಾಲಜಿ ರಾಷ್ಟ್ರೀಯ ವಿಚಾರ ಸಂಕಿರಣ 2025",
    "National Conference — CHANAS": "ರಾಷ್ಟ್ರೀಯ ಸಮ್ಮೇಳನ — CHANAS",
    "National conference": "ರಾಷ್ಟ್ರೀಯ ಸಮ್ಮೇಳನ",
    "National conference on crop genetics & breeding": "ಬೆಳೆ ತಳಿಶಾಸ್ತ್ರ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿ ಕುರಿತ ರಾಷ್ಟ್ರೀಯ ಸಮ್ಮೇಳನ",
    "Freshwater Pearl Culture Training": "ಸಿಹಿನೀರಿನ ಮುತ್ತು ಕೃಷಿ ತರಬೇತಿ",
    "Hands-on training programme": "ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮ",
    "Workshop on Root Grub Management": "ಬೇರು ಹುಳು ನಿರ್ವಹಣೆ ಕಾರ್ಯಾಗಾರ",
    "4-Week Baking Course": "4-ವಾರಗಳ ಬೇಕಿಂಗ್ ಕೋರ್ಸ್",
    "59th Foundation Day 2024": "59ನೇ ಸ್ಥಾಪನಾ ದಿನ 2024",
    "Kempegowda Jayanthi": "ಕೆಂಪೇಗೌಡ ಜಯಂತಿ",
    "Science Week 2024 · ConSept 2024": "ವಿಜ್ಞಾನ ಸಪ್ತಾಹ 2024 · ConSept 2024",
    "Annual research week": "ವಾರ್ಷಿಕ ಸಂಶೋಧನಾ ಸಪ್ತಾಹ",
    "Hosting or attending an event?": "ಕಾರ್ಯಕ್ರಮ ಆಯೋಜಿಸುತ್ತಿದ್ದೀರಾ ಅಥವಾ ಭಾಗವಹಿಸುತ್ತಿದ್ದೀರಾ?",
    "Register for upcoming events, request to host a programme, or subscribe to get notified about new scientific events at UAS Bangalore.": "ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ನೋಂದಾಯಿಸಿ, ಕಾರ್ಯಕ್ರಮ ಆಯೋಜಿಸಲು ವಿನಂತಿಸಿ, ಅಥವಾ ಯುಎಎಸ್ ಬೆಂಗಳೂರಿನ ಹೊಸ ವೈಜ್ಞಾನಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ಬಗ್ಗೆ ತಿಳಿಯಲು ಚಂದಾದಾರರಾಗಿ.",
    "Browse events": "ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "Notify me": "ನನಗೆ ತಿಳಿಸಿ",
    "Categories": "ವರ್ಗಗಳು",
    "Past Events": "ಹಿಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು",
    "Krishimela 2025 ": "ಕೃಷಿಮೇಳ 2025 "
  };

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };

  function walk(el, toKn) {
    var n = el.firstChild;
    while (n) {
      if (n.nodeType === 3) {
        var raw = n.nodeValue, t = raw.replace(/\s+/g, " ").trim();
        if (t) {
          if (toKn) {
            if (KN[t] !== undefined) {
              if (n._en === undefined) n._en = raw;
              n.nodeValue = raw.replace(t, KN[t]); // preserve surrounding whitespace
            }
          } else if (n._en !== undefined) {
            n.nodeValue = n._en;
          }
        }
      } else if (n.nodeType === 1 && !SKIP[n.tagName] && !(n.dataset && "noi18n" in n.dataset)) {
        // translate placeholder attributes too
        if (n.hasAttribute && n.hasAttribute("placeholder")) {
          var p = n.getAttribute("placeholder").trim();
          if (toKn) {
            if (KN[p] !== undefined) { if (n._enPh === undefined) n._enPh = n.getAttribute("placeholder"); n.setAttribute("placeholder", KN[p]); }
          } else if (n._enPh !== undefined) { n.setAttribute("placeholder", n._enPh); }
        }
        walk(n, toKn);
      }
      n = n.nextSibling;
    }
  }

  function apply(lang) {
    var toKn = lang === "kn";
    walk(document.body, toKn);
    document.documentElement.lang = lang;
    var en = document.getElementById("enBtn"), kn = document.getElementById("knBtn");
    if (en && kn) { en.classList.toggle("active", !toKn); kn.classList.toggle("active", toKn); }
    try { localStorage.setItem("uasb-lang", lang); } catch (e) {}
  }

  function init() {
    var en = document.getElementById("enBtn"), kn = document.getElementById("knBtn");
    if (en) en.addEventListener("click", function () { apply("en"); });
    if (kn) kn.addEventListener("click", function () { apply("kn"); });
    var saved = "en";
    try { saved = localStorage.getItem("uasb-lang") || "en"; } catch (e) {}
    if (saved === "kn") apply("kn");
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
