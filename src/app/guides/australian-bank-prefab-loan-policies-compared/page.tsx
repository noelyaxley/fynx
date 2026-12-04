import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { Button } from "@/components/button";
import {
  ContentSection,
  FaqList,
  FaqSchema,
  GeneralInfoNote,
  PageHero,
  TextLink,
  type Faq,
} from "@/components/content-page";

const path = "/guides/australian-bank-prefab-loan-policies-compared";
const checked = "4 December 2026";

export const metadata = pageMetadata(path);

const sources = {
  cbaPrefab: "https://www.commbank.com.au/home-loans/prefab-homes.html",
  cbaConstruction: "https://www.commbank.com.au/home-loans/construction-loan.html",
  cbaNews:
    "https://www.commbank.com.au/articles/newsroom/2025/01/CBA-backs-prefab-construction-industry.html",
  anz: "https://www.anz.com.au/personal/home-loans/tips-and-guides/how-to-use-your-construction-loan/",
  nab: "https://www.nab.com.au/personal/home-loans/construction-loan",
  westpac: "https://www.westpac.com.au/home-loans/construction-loan",
};

const lenders = [
  {
    lender: "CommBank (prefab homes)",
    says: [
      "Funds part of the build while the home is built off-site.",
      "CommBank Assessed Manufacturer: up to 80% of the build contract price during off-site construction, capped at the lesser of 80% of the build contract or 150% of the land equity. The rest is released once the home is affixed to the land.",
      "Other manufacturers: up to 60% of the build contract price or 120% of the land equity.",
      "Until the home is transported to site, the land is the sole security.",
    ],
    source: sources.cbaPrefab,
    sourceLabel: "commbank.com.au: Prefab homes",
  },
  {
    lender: "CommBank (construction loan)",
    says: [
      "Progress payments typically run across 5 to 6 stages.",
      "Construction must start within 12 months of the loan's disclosure date and finish within 24 months of the first progress payment.",
      "Off-site funding options are available for new prefab homes up to $1.5 million.",
    ],
    source: sources.cbaConstruction,
    sourceLabel: "commbank.com.au: Construction loan",
  },
  {
    lender: "ANZ",
    says: [
      "Progress payments are requested at the completion of each stage in the payment schedule of your fixed price building contract.",
      "Typical stages: base, frame, lock-up, fixing, completion.",
      "ANZ may arrange progress inspections, and arranges a final valuation before the final payment.",
    ],
    source: sources.anz,
    sourceLabel: "anz.com.au: How to use your construction loan",
  },
  {
    lender: "NAB",
    says: [
      "Each time your builder finishes a stage, you ask NAB to release the money for that stage.",
      "Its worked example uses slab, roofing and tiling, lock-up, internals and a final payment.",
      "Valuation before building starts, then at the first and final progress claims.",
    ],
    source: sources.nab,
    sourceLabel: "nab.com.au: Construction loan",
  },
  {
    lender: "Westpac",
    says: [
      "Funds are released in stages, with each progress payment approved by you.",
      "Its stage guide gives fund allocation estimates of slab 20%, frame 20%, lock-up 30%, fit-out 20% and completion 10%.",
      "Westpac says it supports a range of build types, including kit homes.",
    ],
    source: sources.westpac,
    sourceLabel: "westpac.com.au: Construction loan",
  },
];

const stages = [
  {
    onsite: "Slab or base: site prepared, foundations laid.",
    factory: "Deposit on signing the manufacturing contract.",
  },
  {
    onsite: "Frame: structural frame and roof supports built.",
    factory: "Fabrication: frame, wall or CLT panels produced in the factory.",
  },
  {
    onsite: "Lock-up: walls, roof, windows and doors installed.",
    factory: "Module or kit complete and closed up in the factory.",
  },
  {
    onsite: "Fit-out or fixing: internal fixtures, plumbing, electrical.",
    factory: "Transport, crane and installation onto the prepared slab or footings.",
  },
  {
    onsite: "Completion: final fittings, painting, handover.",
    factory: "Connection to services, completion and any occupation certificate required in your state.",
  },
];

const faqs: Faq[] = [
  {
    q: "Do Australian banks lend for prefab and modular homes?",
    a: "Yes, but most construction loans release progress payments as stages are completed on your land. CommBank publishes a prefab policy that funds part of the build while the home is built off-site. The ANZ, NAB and Westpac construction loan pages we checked on 4 December 2026 describe on-site stage payments and do not set out a separate off-site funding policy, so ask each lender how it treats payments due before the home reaches your site.",
  },
  {
    q: "How much will CommBank fund during off-site construction?",
    a: "CommBank's prefab page, checked on 4 December 2026, says up to 80% of the build contract price with a CommBank Assessed Manufacturer (the lesser of 80% of the contract or 150% of the land equity), and up to 60% of the build contract price or 120% of the land equity with other manufacturers. These are published limits, not an approval. CommBank assesses each application and can change its policy.",
  },
  {
    q: "Why is the land the main security before delivery?",
    a: "Until the home is transported to site and affixed, the lender cannot take security over a building on your land. CommBank's page says the land is the sole security until then, and that if the builder fails to complete or goes into liquidation before the home is affixed, you may end up in negative equity and still have to repay the loan.",
  },
  {
    q: "What should I ask a lender about a prefab build?",
    a: "Ask whether it funds any payments before the home is on site, how much and on what security, whether it needs the manufacturer to be on an approved list, which documents it needs for each payment, how it values the home before and after installation, and what happens if the manufacturer cannot finish.",
  },
  {
    q: "Is this guide financial advice?",
    a: "No. It is general information about how lenders describe their construction lending, based on their public pages on the date shown. It does not consider your situation. FYNX does not provide financial product advice, and any finance is subject to eligibility, assessment and approval.",
  },
];

function LenderTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm border border-fynx-border">
        <caption className="sr-only">
          Construction and prefab lending policies published by major Australian banks, checked {checked}
        </caption>
        <thead className="bg-fynx-surface font-display text-xs uppercase tracking-wider text-fynx-text-muted">
          <tr>
            <th scope="col" className="p-4 w-48">Lender</th>
            <th scope="col" className="p-4">What its public page says</th>
            <th scope="col" className="p-4 w-56">Source</th>
          </tr>
        </thead>
        <tbody>
          {lenders.map((row) => (
            <tr key={row.lender} className="border-t border-fynx-border align-top">
              <th scope="row" className="p-4 font-display font-semibold text-fynx-text">
                {row.lender}
              </th>
              <td className="p-4 text-fynx-text-secondary">
                <ul className="list-disc pl-5 space-y-1">
                  {row.says.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </td>
              <td className="p-4">
                <TextLink href={row.source}>{row.sourceLabel}</TextLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-xs text-fynx-text-muted max-w-3xl">
        CommBank announced the prefab policy change on 31 January 2025 (
        <TextLink href={sources.cbaNews}>CommBank newsroom</TextLink>). CommBank says it
        does not endorse or guarantee its Assessed Manufacturers.
      </p>
    </div>
  );
}

function StageTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm border border-fynx-border">
        <caption className="sr-only">
          Typical on-site construction loan stages compared with an example prefab payment schedule
        </caption>
        <thead className="bg-fynx-surface font-display text-xs uppercase tracking-wider text-fynx-text-muted">
          <tr>
            <th scope="col" className="p-4 w-16">Step</th>
            <th scope="col" className="p-4">Typical on-site construction loan stage</th>
            <th scope="col" className="p-4">Example prefab payment milestone</th>
          </tr>
        </thead>
        <tbody>
          {stages.map((row, i) => (
            <tr key={row.onsite} className="border-t border-fynx-border align-top">
              <th scope="row" className="p-4 font-display text-fynx-gold">{i + 1}</th>
              <td className="p-4 text-fynx-text-secondary">{row.onsite}</td>
              <td className="p-4 text-fynx-text-secondary">{row.factory}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm text-fynx-text-secondary max-w-3xl leading-relaxed">
        In the on-site model, the lender&apos;s security grows as the house goes up on
        your land. In the factory model, steps 1 to 3 happen somewhere else, so until
        delivery the lender is mostly relying on the land.
      </p>
    </div>
  );
}

export default function BankPrefabPoliciesGuidePage() {
  return (
    <>
      <BreadcrumbSchema path={path} />
      <FaqSchema faqs={faqs} />

      <PageHero label="Guide" title="Prefab home loans in Australia:" accent="bank policies compared">
        <p>
          A standard construction loan pays your builder as each stage is finished on
          your land. A prefab home is mostly built in a factory, so a large share of the
          contract price can fall due before anything arrives on site. This guide sets
          out what the major banks publish about progress payments and where the gap
          sits.
        </p>
        <p className="text-sm text-fynx-text-muted">
          Lender pages checked on {checked}. Sources are linked in the table.
        </p>
      </PageHero>

      <div className="max-w-7xl mx-auto px-6">
        <GeneralInfoNote checked={checked} />
      </div>

      <ContentSection label="Short answer" title="The gap is timing, not appetite">
        <p>
          Each of the four major banks offers construction loans. The difference is when the money moves.
          Their construction loan pages describe progress payments released as on-site
          stages are completed and checked. With a prefab or modular home, the
          manufacturer usually wants deposits and progress payments while the home is
          still in the factory.
        </p>
        <p>
          If your lender only funds on-site stages, you cover those factory payments
          from your own cash or equity until the home is delivered.
          Of the four major banks&apos; pages we checked, only CommBank&apos;s sets out a
          prefab-specific policy for funding during off-site construction. That does not
          mean other lenders will refuse a prefab build: ask them directly.
        </p>
      </ContentSection>

      <ContentSection
        dark
        label="Published policies"
        title="What each bank says, in its own words"
        wide={<LenderTable />}
      >
        <p>
          Summaries of each lender&apos;s public pages, checked on {checked}. Limits are
          maximums, not approvals, and every application is assessed on its own facts.
        </p>
      </ContentSection>

      <ContentSection
        label="Stage by stage"
        title="On-site drawdowns versus factory milestones"
        wide={<StageTable />}
      >
        <p>
          The left column follows the stage names the banks use. The right column is an
          example of how a prefab contract might schedule payments. Your manufacturer&apos;s
          contract sets the real stages and amounts.
        </p>
      </ContentSection>

      <ContentSection dark label="Worked example" title="What the published limits mean in dollars">
        <p>
          CommBank&apos;s own example uses a $350,000 build contract. At 80% with an
          Assessed Manufacturer, up to $280,000 could be available during off-site
          construction. At 60% with another manufacturer, up to $210,000. In both cases
          the land equity test can lower the figure, and the rest of the contract is paid
          once the home is affixed and connected to services.
        </p>
        <p>
          A lender that only funds on-site stages would release none of that before
          delivery. The cash you need up front is whatever your manufacturer asks for
          before the home reaches site.
        </p>
        <p>
          Run your own numbers in the{" "}
          <TextLink href="/calculator/prefab-progress-payment-estimator">
            prefab progress payment estimator
          </TextLink>
          . Every assumption in it is an input you can change.
        </p>
        <p>
          For what to lock down in the contract before the factory stage starts, read{" "}
          <TextLink href="/guides/prefab-home-loan-off-site-payments">
            how off-site progress payments work for prefab homes
          </TextLink>
          .
        </p>
      </ContentSection>

      <ContentSection label="Risks" title="What to check before you sign">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-fynx-text">Manufacturer failure.</strong> If the
            manufacturer stops work before delivery, money already paid may be hard to
            recover. CommBank warns this can leave you in negative equity while you still
            owe the loan.
          </li>
          <li>
            <strong className="text-fynx-text">Payment schedule.</strong> Compare the
            contract&apos;s payment stages with what your lender will fund at each one.
            Any gap is cash you need to hold.
          </li>
          <li>
            <strong className="text-fynx-text">Insurance and warranty.</strong> Lenders
            commonly ask for builder insurance and home warranty documents before paying.
            Confirm what applies to off-site work in your state.
          </li>
          <li>
            <strong className="text-fynx-text">Timeframes.</strong> Lenders can set start
            and finish deadlines. CommBank, for example, requires construction to start
            within 12 months of the disclosure date and finish within 24 months of the
            first progress payment. Factory slots, transport and crane bookings need to
            fit inside them.
          </li>
          <li>
            <strong className="text-fynx-text">Valuation.</strong> Ask how the lender
            values the home before and after installation, and who pays for inspections.
          </li>
        </ul>
      </ContentSection>

      <ContentSection dark label="Mass timber" title="Financing mass-timber and CLT prefab homes like Fabulr">
        <p>
          Mass-timber systems can change the schedule again.{" "}
          <TextLink href="https://www.fabulr.com.au">Fabulr</TextLink> designs homes in
          cross-laminated timber (CLT) and glue-laminated timber (GLT), engineered as
          CNC-fabricated kits that ship flat-pack and are assembled on site. With a kit system, more of the
          construction happens on your land than with a fully finished module, so the
          payment schedule may line up differently with a lender&apos;s stages. Read the
          contract&apos;s payment stages before you compare lenders.
        </p>
        <p className="text-sm text-fynx-text-muted">
          Fabulr is a FYNX delivery partner. FYNX and Fabulr are separate businesses with
          independent governance and credit assessment processes.
        </p>
      </ContentSection>

      <ContentSection label="FAQ" title="Prefab home loan questions">
        <FaqList faqs={faqs} />
      </ContentSection>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <GeneralInfoNote checked={checked} />
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/prefab-home-finance">How FYNX approaches prefab finance</Button>
            <Button href="/contact" variant="outline">
              Talk to FYNX
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
