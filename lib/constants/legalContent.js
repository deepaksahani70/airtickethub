/*
  Text of /privacy-policy and /terms.
  This is SAMPLE text for a travel booking site - have your lawyer review it and
  replace company name / address / email before going live.
  Section: { id, title, paragraphs?: string[], list?: string[] }
*/

export const COMPANY = {
    name: "AirTicketHub",
    email: "support@airtickethub.com",
    updated: "26 November 2026",
};

export const privacyPolicy = {
    title: "Privacy Policy",
    intro: `${COMPANY.name} ("we", "us") respects your privacy. This policy explains what information we collect when you search or book flights, trains and hotels, how we use it and the choices you have.`,
    sections: [
        {
            id: "information-we-collect",
            title: "Information we collect",
            paragraphs: ["We collect information you give us and information created when you use the site."],
            list: [
                "Account details: name, email address, mobile number and password.",
                "Booking details: traveller names, date of birth, gender, ID or passport details required by airlines, railways and hotels.",
                "Payment details: processed by our payment partners. We do not store full card numbers.",
                "Device and usage data: IP address, browser, pages viewed and searches made.",
            ],
        },
        {
            id: "how-we-use-it",
            title: "How we use your information",
            list: [
                "To search, book, change or cancel tickets and rooms for you.",
                "To send booking confirmations, e-tickets, reminders and service messages.",
                "To provide customer support and prevent fraud.",
                "To improve the site and show offers that may interest you (you can opt out anytime).",
            ],
        },
        {
            id: "sharing",
            title: "Sharing your information",
            paragraphs: ["We share data only when needed to complete your booking or when the law requires it. We never sell your personal information."],
            list: [
                "Airlines, railways, hotels and other travel suppliers you book with.",
                "Payment gateways and banks to process payments and refunds.",
                "Service providers such as email, SMS and analytics partners, under confidentiality terms.",
                "Government or law enforcement when required by law.",
            ],
        },
        {
            id: "cookies",
            title: "Cookies",
            paragraphs: ["We use cookies to keep you logged in, remember your searches and measure site performance. You can block cookies in your browser settings, but some features may stop working."],
        },
        {
            id: "security",
            title: "Data security",
            paragraphs: ["We use encryption (HTTPS) and access controls to protect your data. No online service is completely secure, so please keep your password private."],
        },
        {
            id: "retention",
            title: "How long we keep data",
            paragraphs: ["We keep booking records for as long as needed for support, accounting and legal requirements, then delete or anonymise them."],
        },
        {
            id: "your-rights",
            title: "Your choices and rights",
            list: [
                "View or update your profile details in your account.",
                "Ask us to delete your account or data, subject to legal record-keeping.",
                "Unsubscribe from promotional emails and SMS using the link in each message.",
            ],
        },
        {
            id: "children",
            title: "Children",
            paragraphs: ["Our services are meant for adults. Tickets for children are booked by a parent or guardian who provides the child's details."],
        },
        {
            id: "changes",
            title: "Changes to this policy",
            paragraphs: ["We may update this policy from time to time. The date at the top shows when it was last changed."],
        },
        {
            id: "contact",
            title: "Contact us",
            paragraphs: [`Questions about privacy? Write to us at ${COMPANY.email}.`],
        },
    ],
};

export const terms = {
    title: "Terms & Conditions",
    intro: `By using ${COMPANY.name} you agree to these terms. Please read them before booking.`,
    sections: [
        {
            id: "our-role",
            title: "Our role",
            paragraphs: [`${COMPANY.name} is an online travel platform that helps you book flights, trains and hotels. The travel service itself is provided by the airline, railway or hotel, and their own rules also apply to your booking.`],
        },
        {
            id: "account",
            title: "Your account",
            list: [
                "You must give correct and complete information.",
                "You are responsible for activity on your account and for keeping your password safe.",
                "You must be 18 or older to make a booking.",
            ],
        },
        {
            id: "bookings-prices",
            title: "Bookings and prices",
            paragraphs: ["Prices, seat availability and offers can change until the booking is confirmed. A booking is final only after payment succeeds and you receive a confirmation."],
            list: [
                "Traveller names must match the government ID or passport exactly.",
                "Taxes and fees shown at checkout are included in the total.",
                "Coupon codes have their own conditions and cannot be combined unless stated.",
            ],
        },
        {
            id: "payments",
            title: "Payments",
            paragraphs: ["Payments are processed by secure third-party gateways. If money is deducted but the booking fails, the amount is refunded to the original payment method, usually within 5 to 7 working days."],
        },
        {
            id: "cancellation",
            title: "Cancellation, changes and refunds",
            list: [
                "Flights: airline cancellation and date change fees apply, plus our service fee.",
                "Trains: railway rules apply. Tatkal and Premium Tatkal tickets are generally not refundable.",
                "Hotels: the cancellation policy shown for your chosen room applies. Non-refundable rates cannot be cancelled.",
                "Refunds are issued after the supplier confirms the cancellation.",
            ],
        },
        {
            id: "travel-documents",
            title: "Travel documents",
            paragraphs: ["You are responsible for valid ID, passport, visa, health and other documents required for your trip. We are not liable if you are denied travel for missing documents."],
        },
        {
            id: "liability",
            title: "Limits of liability",
            paragraphs: [`${COMPANY.name} is not responsible for delays, cancellations, schedule changes or poor service by airlines, railways, hotels or other suppliers. Our liability, where it exists, is limited to the amount you paid us for the booking.`],
        },
        {
            id: "acceptable-use",
            title: "Acceptable use",
            paragraphs: ["Do not misuse the site: no fake bookings, automated scraping, attempts to break security, or resale of tickets without permission."],
        },
        {
            id: "changes",
            title: "Changes to these terms",
            paragraphs: ["We may update these terms. Continued use of the site after a change means you accept the new terms."],
        },
        {
            id: "governing-law",
            title: "Governing law",
            paragraphs: ["These terms are governed by the laws of India. Disputes are subject to the courts of your registered business city."],
        },
        {
            id: "contact",
            title: "Contact us",
            paragraphs: [`For help with a booking write to ${COMPANY.email}.`],
        },
    ],
};
