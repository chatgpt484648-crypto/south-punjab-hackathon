/**
 * Every word, number and payment detail on the site comes from this file.
 */
export const event = {
  name: "Muzaffargarh Hackathon",
  brandFirst: "Muzaffargarh",
  brandSecond: "Hackathon",
  year: "2026",
  dates: "31 December",
  dateLong: "31 December 2026",
  city: "Muzaffargarh, Pakistan",
  cityShort: "Muzaffargarh",
  venue: "Venue to be announced",
  headline: "Your ideas. Our city's future.",
  description:
    "A place for bold thinkers and young builders to turn real-world challenges into extraordinary solutions.",
  tagline: "Innovate. Collaborate. Create.",
  footnote: "Big ideas start with one small step.",
  fee: 2000,
  currency: "Rs.",
  prizes: [
    { place: "1st Position", amount: 50000 },
    { place: "2nd Position", amount: 25000 },
    { place: "3rd Position", amount: 10000 },
  ],
  contact: {
    phone: "+92 300 000 0000",
    whatsapp: "+92 300 000 0000",
    email: "info@muzaffargarhhackathon.pk",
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

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Rules", href: "/#rules" },
  { label: "Prizes", href: "/#prizes" },
  { label: "FAQ", href: "/#faq" },
];

export const values = [
  "BUILD WITH PURPOSE",
  "FIND YOUR PEOPLE",
  "THINK BEYOND THE ORDINARY",
  "MAKE AN IMPACT",
];

export const pillars = [
  {
    num: "01",
    icon: "code",
    title: "Build something real",
    text: "Take an idea from ‘what if’ to a working solution. Create something that matters to your community.",
  },
  {
    num: "02",
    icon: "users",
    title: "Better, together",
    text: "Meet people who see the world differently. Bring your skills, share your perspective, and collaborate.",
  },
  {
    num: "03",
    icon: "trophy",
    title: "Make your mark",
    text: "Put your ideas in the spotlight. Share your work and celebrate what you can create together.",
  },
];

export const benefits = [
  "Register solo or with your team",
  "Developers, designers & big thinkers",
  "One city. Endless possibilities.",
];

export const rulesCard = {
  kicker: "A LEVEL PLAYING FIELD",
  title: "Good ideas. Fair play.",
  text: "Be original, respect your fellow builders, and give credit where it’s due. Every participant must register individually and pay the Rs. 2,000 entry fee; teams can have up to 4 members and all code must be written during the event.",
  tag: "Detailed guidelines coming soon",
};

export const prizeCard = {
  kicker: "SOMETHING WORTH BUILDING FOR",
  title: "Great work deserves a spotlight.",
  text: "Bring your best ideas and show what’s possible. The top three teams take home cash prizes, and every participant leaves with a certificate, meals and mentorship.",
  tag: "Judging criteria announced with the problem statements",
};

export const faqs = [
  {
    q: "Who can participate?",
    a: "Students, developers, designers, and curious problem-solvers can register. Final eligibility details will be announced by the organizers.",
  },
  {
    q: "Can I register without a team?",
    a: "Yes. Choose Solo in the registration form to participate individually, or choose Team if you already have a team of up to 4 members.",
  },
  {
    q: "What should I bring?",
    a: "Bring your own laptop (BYOL) and charger, your student card, and your CNIC or B-Form. The organizers will share the final checklist and schedule before the event.",
  },
  {
    q: "How do I pay the entry fee?",
    a: "Send Rs. 2,000 to the JazzCash or Easypaisa number shown in the registration form (bank transfer also works), then upload the payment screenshot and the transaction ID. No merchant account or card is needed.",
  },
  {
    q: "What happens after I register?",
    a: "Your details and payment proof reach the organizers, who verify the payment and confirm your seat by email or WhatsApp.",
  },
];
