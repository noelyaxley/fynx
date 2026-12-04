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

const path = "/multi-dwelling-modular-developer-finance";

export const metadata = pageMetadata(path);

const typologies = [
  {
    type: "Duplexes and dual occupancy",
    shape: "Two dwellings on one lot, often with a shared wall.",
    plan: "Whether you sell one, both or hold. Subdivision timing affects when a sale can settle and what the lender counts as the exit.",
  },
  {
    type: "Terraces and row homes",
    shape: "Three or more attached homes, often repeated modules or panel sets.",
    plan: "Repetition helps cost certainty. Delivery may be staged, so match factory payments and site works to each stage rather than to the whole project.",
  },
  {
    type: "Manor houses and small multi-unit buildings",
    shape: "Several dwellings in one building on a single lot.",
    plan: "Strata or subdivision steps, shared services and common property all sit between the crane day and a sale. Build them into the programme the lender reviews.",
  },
  {
    type: "Regional worker accommodation",
    shape: "Groups of dwellings for workforces in regional areas, sometimes relocatable.",
    plan: "Whether the buildings are permanently affixed, who the tenant or operator is, and how long the income runs all shape what a lender will accept as security.",
  },
];

const faqs: Faq[] = [
  {
    q: "How is finance for a modular multi-dwelling project different?",
    a: "A large share of the build cost is paid to the manufacturer before the dwellings reach site. Standard construction facilities release funds against on-site progress, so the gap between factory payments and site milestones has to be covered by equity, a facility that funds off-site work, or a mix.",
  },
  {
    q: "What will a lender want to see for a modular development?",
    a: "Typically site control and approvals, a feasibility, the manufacturing contract and its payment schedule, the installer or builder's licences and insurance, a transport and crane plan, the exit strategy such as presales or a hold, and evidence of the manufacturer's track record and financial position.",
  },
  {
    q: "What if I'm building a single prefab home?",
    a: "This page covers multi-dwelling projects. FYNX's prefab home finance page covers single homes for owner-occupiers and investors. Any finance is subject to eligibility, assessment and approval.",
  },
  {
    q: "Is this page financial advice?",
    a: "No. It is general information about how modular multi-dwelling projects are commonly financed. It does not consider your objectives, financial situation or needs. FYNX does not provide financial product advice.",
  },
];

export default function MultiDwellingModularDeveloperFinancePage() {
  return (
    <>
      <BreadcrumbSchema path={path} />
      <FaqSchema faqs={faqs} />

      <PageHero
        label="For Developers"
        title="Multi-dwelling modular development"
        accent="finance"
      >
        <p>
          Duplexes, terraces, manor houses and regional worker accommodation built
          off-site share one finance problem: the manufacturer wants paying while the
          dwellings are still in the factory, and most construction facilities pay
          against progress on site. This page sets out what changes and what to prepare.
        </p>
      </PageHero>

      <div className="max-w-7xl mx-auto px-6">
        <GeneralInfoNote />
      </div>

      <ContentSection label="The problem" title="Factory payments arrive before site progress">
        <p>
          On a conventional build, a construction facility funds slab, frame, lock-up,
          fit-out and completion as each stage is checked on your site. On a modular
          project, the equivalent work happens in a factory. Deposits and fabrication
          payments fall due weeks or months before the dwellings are delivered, and
          until then the lender&apos;s security is mostly the land.
        </p>
        <p>
          Across several dwellings, that gap scales with every module or kit in the
          production run, so it belongs in the feasibility from day one.
        </p>
      </ContentSection>

      <ContentSection
        dark
        label="Project types"
        title="What to plan for, by building type"
        wide={
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm border border-fynx-border">
              <caption className="sr-only">
                Finance planning points for modular multi-dwelling project types
              </caption>
              <thead className="bg-fynx-surface font-display text-xs uppercase tracking-wider text-fynx-text-muted">
                <tr>
                  <th scope="col" className="p-4 w-56">Project type</th>
                  <th scope="col" className="p-4">Typical shape</th>
                  <th scope="col" className="p-4">Finance points to plan for</th>
                </tr>
              </thead>
              <tbody>
                {typologies.map((row) => (
                  <tr key={row.type} className="border-t border-fynx-border align-top">
                    <th scope="row" className="p-4 font-display font-semibold text-fynx-text">
                      {row.type}
                    </th>
                    <td className="p-4 text-fynx-text-secondary">{row.shape}</td>
                    <td className="p-4 text-fynx-text-secondary">{row.plan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        }
      >
        <p>
          The finance logic is similar across these types. What changes is how the
          dwellings are titled, delivered and sold or held.
        </p>
      </ContentSection>

      <ContentSection label="Before you approach a lender" title="What to have ready">
        <ul className="list-disc pl-5 space-y-2">
          <li>Site control, planning approval or a clear approvals pathway.</li>
          <li>A feasibility with land, build, site works, transport, crane, fees and contingency.</li>
          <li>
            The manufacturing contract and its payment schedule, mapped against your
            site programme.
          </li>
          <li>Licences and insurance for whoever installs and completes the work on site.</li>
          <li>The manufacturer&apos;s track record and financial position.</li>
          <li>Your exit: presales, a staged sell-down, or a hold with refinance.</li>
        </ul>
        <p>
          To see how a single factory payment schedule plays out, try the{" "}
          <TextLink href="/calculator/prefab-progress-payment-estimator">
            prefab progress payment estimator
          </TextLink>
          . For how the major banks describe their stage payments, read{" "}
          <TextLink href="/guides/australian-bank-prefab-loan-policies-compared">
            prefab home loans: bank policies compared
          </TextLink>
          .
        </p>
      </ContentSection>

      <ContentSection dark label="Mass timber" title="Financing mass-timber and CLT prefab homes like Fabulr">
        <p>
          <TextLink href="https://www.fabulr.com.au">Fabulr</TextLink> designs row homes,
          semi-detached pairs, terraces and larger detached homes in cross-laminated and
          glue-laminated timber, delivered as CNC-fabricated kits assembled on site. Kit
          systems put more of the work on your land than fully finished modules do, so
          the payment schedule and the lender&apos;s stages can line up differently.
          Check the contract&apos;s stages early.
        </p>
        <p className="text-sm text-fynx-text-muted">
          Fabulr is a FYNX delivery partner. FYNX and Fabulr are separate businesses with
          independent governance and credit assessment processes.
        </p>
      </ContentSection>

      <ContentSection label="How FYNX fits" title="Where FYNX comes in">
        <p>
          FYNX focuses on finance for off-site construction. For the broader picture of
          how we approach developer capital, including project types and structures, see{" "}
          <TextLink href="/developer-finance">developer finance</TextLink>. Any finance
          is subject to eligibility, assessment and approval.
        </p>
      </ContentSection>

      <ContentSection dark label="FAQ" title="Modular development finance questions">
        <FaqList faqs={faqs} />
      </ContentSection>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <GeneralInfoNote />
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/contact">Discuss your project</Button>
            <Button href="/developer-finance" variant="outline">
              Developer finance
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
