// Copy for the /trains content + FAQ sections. Edit the text here.
// The FAQ schema (JSON-LD) is built from the same list, so they always match.

export const trainContent = {
    title: "Book Train Tickets Online with AirTicketHub",
    intro: "Planning a rail journey? Search trains between major stations, compare classes and timings, and book your seat in a few simple steps.",
    highlights: [
        {
            id: "search",
            title: "Search by station or city",
            text: "Type a station name or code such as NDLS or BCT and pick from the suggestions.",
        },
        {
            id: "class",
            title: "Choose your class",
            text: "From Sleeper to First AC, pick the class that suits your budget and comfort.",
        },
        {
            id: "check",
            title: "Check before you book",
            text: "Review timings, duration and fares for each train before you pay.",
        },
    ],
    steps: [
        "Select your From and To stations.",
        "Choose your travel date and class.",
        "Compare trains, timings and fares.",
        "Add passenger details and complete the payment.",
    ],
    classes: [
        { code: "SL", name: "Sleeper", text: "Non-AC sleeping berths, a budget-friendly choice" },
        { code: "3A", name: "Third AC", text: "AC coaches with three-tier berths" },
        { code: "2A", name: "Second AC", text: "AC coaches with two-tier berths and more space" },
        { code: "1A", name: "First AC", text: "Private AC cabins for the most comfort" },
        { code: "CC", name: "Chair Car", text: "AC seats, common on day trains" },
        { code: "2S", name: "Second Sitting", text: "Non-AC seats for short, low-cost trips" },
    ],
};

export const trainFaqs = [
    {
        question: "How do I book a train ticket on AirTicketHub?",
        answer: "Enter your From and To stations, choose your travel date and class, then click Search Trains. Compare the results, pick a train, fill in the passenger details and complete the payment.",
    },
    {
        question: "What do CNF, RAC and WL mean?",
        answer: "CNF means your seat is confirmed. RAC means reservation against cancellation: you can travel, and a full berth may be allotted if other passengers cancel. WL means waitlisted: your ticket is confirmed only if enough confirmed tickets are cancelled before the chart is prepared.",
    },
    {
        question: "Which class should I choose?",
        answer: "Sleeper and Second Sitting are the most economical. Third AC is a popular choice for overnight journeys, while Second AC and First AC offer more space and privacy. Chair Car is common on day trains.",
    },
    {
        question: "Can I cancel my train ticket?",
        answer: "Yes. Cancellation and refund rules are set by the railway and depend on the class and how close you are to departure. You can manage your tickets from My Bookings, and you can read our Cancellation Policy before you book.",
    },
    {
        question: "How early should I book my train ticket?",
        answer: "Popular routes and festival dates fill up quickly, so booking early gives you more choice of trains and classes. The exact booking window is set by the railway.",
    },
];