/**
 * Edit this file to change every detail shown on the site.
 * All event copy, prizes, dates and payment details live here.
 */
export const event = {
  name: "South Punjab Hackathon",
  year: "2027",
  tagline: "Innovate • Collaborate • Create",
  headline: "Let's Build Together!",
  subline:
    "South Punjab's biggest student hackathon. 36 hours, real problems, real mentors, and a chance to build something that matters.",
  edition: "South Punjab Hackathon 2027",
  dates: "March 20 – 21, 2027",
  venue: "Ghazi University, Dera Ghazi Khan",
  city: "Dera Ghazi Khan, South Punjab",
  registrationDeadline: "March 5, 2027",
  fee: 2000,
  currency: "Rs.",
  prizes: [
    { place: "1st Position", amount: 50000, note: "Winner" },
    { place: "2nd Position", amount: 25000, note: "Runner-up" },
    { place: "3rd Position", amount: 10000, note: "Second runner-up" },
  ],
  perks: [
    "Certificates for all participants",
    "Lunch, snacks & refreshments",
    "Mentorship from industry experts",
    "Swag, goodies & networking",
  ],
  organizers: { name: "Ghazi Aslam", org: "GA Tech Lab" },
  contact: {
    phone: "+92 300 000 0000",
    whatsapp: "+92 300 000 0000",
    email: "info@southpunjabhackathon.pk",
    website: "www.southpunjabhackathon.pk",
  },
  socials: {
    facebook: "#",
    x: "#",
    instagram: "#",
    linkedin: "#",
  },
  payment: {
    jazzcash: {
      label: "JazzCash",
      number: process.env.NEXT_PUBLIC_JAZZCASH_NUMBER || "0300-0000000",
      name: process.env.NEXT_PUBLIC_JAZZCASH_NAME || "Ghazi Aslam",
    },
    easypaisa: {
      label: "Easypaisa",
      number: process.env.NEXT_PUBLIC_EASYPAISA_NUMBER || "0300-0000000",
      name: process.env.NEXT_PUBLIC_EASYPAISA_NAME || "Ghazi Aslam",
    },
    bank: {
      label: "Bank Transfer",
      bank: process.env.NEXT_PUBLIC_BANK_NAME || "Meezan Bank",
      account: process.env.NEXT_PUBLIC_BANK_ACCOUNT || "0000-0000000000",
      title: process.env.NEXT_PUBLIC_BANK_TITLE || "Ghazi Aslam",
    },
  },
};

export const tracks = [
  {
    title: "AI & Automation",
    desc: "Agents, computer vision and tools that take real work off people's hands.",
  },
  {
    title: "AgriTech & Water",
    desc: "Crop intelligence, irrigation scheduling and fair-price tools for South Punjab.",
  },
  {
    title: "Health & Education",
    desc: "Accessible learning, tele-health and screening tools for underserved districts.",
  },
  {
    title: "Fintech & Commerce",
    desc: "Payments, credit and logistics built around how Pakistan actually buys and sells.",
  },
  {
    title: "Civic & Climate",
    desc: "Heatwaves, flooding, waste and public services, solved with open data.",
  },
  {
    title: "Open Innovation",
    desc: "Anything bold. If it solves a real problem, we want to see it.",
  },
];

export const timeline = [
  { when: "Now", title: "Registration open", desc: "Submit your details and Rs. 2,000 entry fee via JazzCash, Easypaisa or bank transfer." },
  { when: "March 5, 2027", title: "Registrations close", desc: "Teams are confirmed once payment proof is verified." },
  { when: "March 10, 2027", title: "Idea submission", desc: "Shortlist and problem statements shared with confirmed teams." },
  { when: "March 20 – 21, 2027", title: "Hackathon weekend", desc: "36 hours of building, mentoring, judging and the closing ceremony." },
];

export const rules = [
  "Teams of 1 to 4 members. Solo participants are welcome and can be matched with a team.",
  "Every participant must register individually and pay the Rs. 2,000 entry fee.",
  "Bring your own laptop (BYOL) and charger. Internet will be provided.",
  "All code must be written during the hackathon. Pre-built boilerplates and open-source libraries are allowed.",
  "No plagiarism. Any project copied from an existing product or repository is disqualified.",
  "Judging is based on problem relevance, working demo, technical difficulty and presentation.",
  "The organisers' decision on judging and disqualification is final.",
];

export const faqs = [
  {
    q: "Who can participate?",
    a: "Any student from a college or university in South Punjab (and across Pakistan). Beginners are welcome, and there is no minimum experience level.",
  },
  {
    q: "How do I pay the Rs. 2,000 fee?",
    a: "Send Rs. 2,000 to the JazzCash or Easypaisa number shown on this page (or use bank transfer), then upload the payment screenshot and the transaction ID while registering. No merchant account is needed.",
  },
  {
    q: "When is my registration confirmed?",
    a: "As soon as our team verifies your payment proof. We confirm approved registrations by email and WhatsApp, so make sure your contact details are correct.",
  },
  {
    q: "Do I need a team to register?",
    a: "No. Register as solo and we will help you find teammates, or register as a team of up to 4 members.",
  },
  {
    q: "Is accommodation provided?",
    a: "The hackathon runs for 36 hours at the venue with meals and refreshments included. Out-of-city participants should arrange their own stay.",
  },
  {
    q: "What should I bring?",
    a: "Your laptop and charger, your student card, and your CNIC or B-Form for verification at the desk.",
  },
];
