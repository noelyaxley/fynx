interface FAQ {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

interface FAQCategory {
  category: string;
  questions: FAQ[];
}

export const faqs: FAQCategory[] = [
  {
    category: "Prefab & Modular Home Finance",
    questions: [
      {
        q: "Can I get a construction loan for a prefab or modular home?",
        a: "Yes. While traditional construction loans can be harder to access for prefab builds, FYNX specialises in exactly this type of finance. We structure loans around off-site manufacturing milestones, so your funding matches how your home is actually being built — not how a conventional house would be.",
        link: { href: "/prefab-home-finance", label: "Learn more about prefab home finance →" },
      },
      {
        q: "Can I borrow while my home is being built off-site in a factory?",
        a: "This is one of the core problems FYNX solves. Traditional lenders often won't release funds until work happens on your land. FYNX provides progress funding during the off-site manufacturing process, particularly when you're working with an accredited manufacturer in our network. One major bank (CommBank) has begun offering similar capability, but the rest of the market is largely unchanged.",
        link: { href: "/how-it-works", label: "See how our milestone funding works →" },
      },
      {
        q: "Can I use my land as security for a modular home loan?",
        a: "Yes. Your land forms part of the security for the finance arrangement. Before the home is delivered and affixed, the land may be the primary security. FYNX understands this dynamic and structures the finance accordingly.",
      },
      {
        q: "What happens if the manufacturer or builder fails during construction?",
        a: "This is a real risk. In 2023–24, about 27% of Australian companies entering external administration for the first time were in construction (ASIC insolvency statistics, Series 1, checked 5 December 2026). FYNX mitigates this through our manufacturer accreditation process, which assesses financial stability, completion history, and insurance coverage. We also structure milestone payments to limit exposure at each stage. This doesn't eliminate risk, but it manages it more carefully than a generic lender would.",
      },
      {
        q: "Do I need a fixed-price building contract?",
        a: "Contract requirements vary depending on the finance structure and the manufacturer. FYNX works with a range of contract formats common in the modular industry, including those that don't perfectly fit the standard HIA or Master Builders templates. A standard-form contract for modern methods of construction is currently being developed by prefabAUS with CommBank sponsorship — this will help standardise the market over time.",
      },
      {
        q: "Can I finance land, siteworks, transport, and installation together?",
        a: "FYNX can structure finance that covers the full delivery journey — from land acquisition through siteworks, factory manufacture, transport, craning, installation, and service connections. The specific structure depends on your project and financial position.",
        link: { href: "/how-it-works", label: "See the full milestone model →" },
      },
    ],
  },
  {
    category: "Developer Finance",
    questions: [
      {
        q: "Can developers get modular construction finance through FYNX?",
        a: "Yes. FYNX provides specialist construction finance for developers building modular residential projects — townhouses, infill developments, affordable housing, regional projects, and medium density. We offer three product lines: FYNX Develop (construction finance), FYNX Stack (capital structuring), and FYNX Community (affordable/social housing).",
        link: { href: "/developer-finance", label: "Learn more about developer finance →" },
      },
      {
        q: "What types of developer projects does FYNX fund?",
        a: "Our focus is on modular and prefab residential development: townhouses, apartments, affordable housing, regional workforce housing, build-to-rent, and mixed-use projects with modular residential components. Projects typically range from 3 to 50+ dwellings.",
        link: { href: "/developer-finance", label: "See project types →" },
      },
      {
        q: "Can FYNX help with mezzanine or layered capital structures?",
        a: "Yes. Through FYNX Stack, we can assist with structuring across the capital stack — senior debt, mezzanine, preferred equity, and residual stock finance. This is particularly useful for developers who need more than a single-layer debt solution.",
      },
      {
        q: "How does FYNX differ from other development finance providers?",
        a: "Most development finance providers — banks, private credit managers, specialist lenders — treat modular projects like conventional builds. Same draw schedules, same monitoring, same underwriting. FYNX is purpose-built for off-site construction: factory-aligned draw schedules, production data-driven monitoring, manufacturer accreditation, and flexible presale logic for modular exit strategies.",
      },
    ],
  },
  {
    category: "About FYNX",
    questions: [
      {
        q: "Is FYNX a bank?",
        a: "No. FYNX is a specialist finance platform. We are not a bank or authorised deposit-taking institution. We work with funding partners and capital providers to deliver finance solutions specifically designed for prefab and modular construction.",
      },
      {
        q: "How is FYNX related to Fabulr?",
        a: "Fabulr is a preferred design and delivery partner for modular timber housing. FYNX and Fabulr are separate entities with independent governance and credit assessment processes. FYNX works with multiple accredited manufacturers and delivery partners — Fabulr is one of them.",
        link: { href: "/about", label: "More about our independence →" },
      },
      {
        q: "Do you lend outside Sydney?",
        a: "Yes. FYNX is headquartered in Sydney but serves projects across Australia. Our initial focus is NSW, Victoria, and Queensland, with coverage expanding to other states. Digital origination means we can work with borrowers and developers nationally.",
      },
      {
        q: "What information do I need to start an enquiry?",
        a: "To start a conversation, we just need the basics: your name, contact details, and a brief description of your project — what you're building, where, and roughly when. We'll guide you through everything else from there.",
        link: { href: "/contact", label: "Start an enquiry →" },
      },
    ],
  },
];
