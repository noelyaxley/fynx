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

const path = "/guides/prefab-home-loan-off-site-payments";
const checked = "5 December 2026";

export const metadata = pageMetadata(path);

const sources = {
  cbaPrefab: "https://www.commbank.com.au/home-loans/prefab-homes.html",
  cbaNews:
    "https://www.commbank.com.au/articles/newsroom/2025/01/CBA-backs-prefab-construction-industry.html",
  anz: "https://www.anz.com.au/personal/home-loans/tips-and-guides/how-to-use-your-construction-loan/",
  nab: "https://www.nab.com.au/personal/home-loans/construction-loan",
  westpac: "https://www.westpac.com.au/home-loans/construction-loan",
  fabulrSemis: "https://www.fabulr.com.au/typologies/prefab-duplex-semis",
};

const faqs: Faq[] = [
  {
    q: "Can I get a prefab home loan in Australia?",
    a: "Yes. CommBank publishes a prefab policy that funds part of the build while the home is built off-site. The ANZ, NAB and Westpac construction loan pages we checked on 5 December 2026 describe progress payments for on-site stages and do not publish a separate off-site policy, so ask each lender how it treats payments due before the home reaches your land.",
  },
  {
    q: "How much will the bank pay before the house arrives on site?",
    a: "At CommBank, checked on 5 December 2026: up to 80% of the build contract price with a CommBank Assessed Manufacturer, capped at the lesser of 80% of the contract or 150% of the land equity, and up to 60% of the build contract price or 120% of the land equity with other manufacturers. These are published limits, not an approval.",
  },
  {
    q: "What happens if my prefab builder goes bust before delivery?",
    a: "Until the home is affixed to your land, the land is the lender's only security. CommBank's prefab page says builder non-completion or liquidation before that point may leave you in negative equity, and you will still have to repay the loan. Your contract's title, insurance and payment clauses are your main protection, so have a lawyer review them before you sign.",
  },
  {
    q: "Is this guide financial advice?",
    a: "No. It is general information based on lenders' public pages on the date shown. It does not consider your objectives, financial situation or needs. FYNX does not provide financial product advice or credit advice, and any finance is subject to eligibility, assessment and approval.",
  },
];

export default function OffSitePaymentsGuidePage() {
  return (
    <>
      <BreadcrumbSchema path={path} />
      <FaqSchema faqs={faqs} />

      <PageHero label="Guide" title="How off-site progress payments work" accent="for prefab homes">
        <p>
          The walls are framed. The windows are in. The kitchen is on a pallet with your
          name on it. All of it is in a factory you have never been inside.
        </p>
        <p>
          Back on your block there is bare dirt, a pegged-out slab and a loan statement
          showing most of the build price already drawn. That is prefab finance in one
          picture: the house is being built somewhere else, and the money has to follow
          it there.
        </p>
        <p className="text-sm text-fynx-text-muted">
          Lender pages checked on {checked}. Sources are linked in the text.
        </p>
      </PageHero>

      <div className="max-w-7xl mx-auto px-6">
        <GeneralInfoNote checked={checked} />
      </div>

      <ContentSection label="Published limits" title="What the bank will actually fund">
        <p>
          Take CommBank, because it publishes its rules. If your manufacturer is a
          CommBank Assessed Manufacturer, you can draw up to 80% of the build contract
          price while the home is built off-site. That is capped at the lesser of 80% of
          the contract or 150% of your land equity. With any other manufacturer, the limit
          is up to 60% of the build contract price or 120% of the land equity. The rest is
          released once the home is permanently fixed to the land and connected to
          services such as water, power and sewerage (
          <TextLink href={sources.cbaPrefab}>CommBank prefab homes</TextLink>).
        </p>
        <p>
          On a $600,000 build contract, the difference between the two tiers is up to
          $120,000 (80% is $480,000, 60% is $360,000) before any land equity cap. That is
          cash you either find yourself or don&apos;t have to.
        </p>
        <p>
          CommBank says it is the first major bank to offer finance during off-site
          construction, and it announced the policy in January 2025 (
          <TextLink href={sources.cbaNews}>CommBank newsroom</TextLink>). As at{" "}
          {checked}, we found no published prefab off-site policy from ANZ, NAB or
          Westpac. Their construction loan pages (
          <TextLink href={sources.anz}>ANZ</TextLink>,{" "}
          <TextLink href={sources.nab}>NAB</TextLink>,{" "}
          <TextLink href={sources.westpac}>Westpac</TextLink>) describe progress payments
          as stages are completed on your land. That does not mean they will refuse a
          prefab build, so ask them directly. The full side-by-side is in{" "}
          <TextLink href="/guides/australian-bank-prefab-loan-policies-compared">
            prefab home loans: bank policies compared
          </TextLink>
          .
        </p>
      </ContentSection>

      <ContentSection dark label="The fine print" title="Until delivery, your land is the only security">
        <p>
          CommBank says it plainly. If you draw progress payments before the home is
          affixed, the land is the sole security until the home is transported to site.
          If the builder fails to complete or goes into liquidation before then, you may
          end up in negative equity and you will still have to repay the loan. It also
          notes that customer protections vary from state to state (
          <TextLink href={sources.cbaPrefab}>CommBank prefab homes</TextLink>).
        </p>
        <p>
          That isn&apos;t a reason to avoid prefab. It is a reason to structure the deal
          as someone who has read that sentence.
        </p>
      </ContentSection>

      <ContentSection label="Before you sign" title="Five things to lock down before you sign">
        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <strong className="text-fynx-text">Is the manufacturer bank-assessed?</strong>{" "}
            At CommBank that is the difference between up to 80% and up to 60% of the
            contract during the factory stage. Ask which lenders have assessed your
            manufacturer and get it in writing. CommBank says it does not endorse or
            guarantee its Assessed Manufacturers, so the choice of manufacturer is still
            yours to check.
          </li>
          <li>
            <strong className="text-fynx-text">Who owns the modules before delivery?</strong>{" "}
            Ask whether your contract passes title to each module or component as you pay
            for it, and whether finished work is identified as yours in the factory. Have
            a lawyer check this clause in particular.
          </li>
          <li>
            <strong className="text-fynx-text">What insurance covers the factory stage?</strong>{" "}
            Ask the manufacturer in writing whether your contract is covered by home
            building insurance or a warranty scheme in your state, and from what point.
          </li>
          <li>
            <strong className="text-fynx-text">Do payments match milestones you can see?</strong>{" "}
            Tie each payment to a factory milestone with photos and a dated sign-off, not
            to a calendar date.
          </li>
          <li>
            <strong className="text-fynx-text">Is the site ready before the house is?</strong>{" "}
            Slab or footings, services and crane access should be done before the final
            modules leave the factory. A finished home with nowhere to go can mean storage
            costs and delay.
          </li>
        </ol>
        <p>
          To see how the published limits change the cash you need before delivery, run
          your own numbers in the{" "}
          <TextLink href="/calculator/prefab-progress-payment-estimator">
            prefab progress payment estimator
          </TextLink>
          .
        </p>
      </ContentSection>

      <ContentSection dark label="Why bother" title="Why it is worth the extra work">
        <p>
          Factories don&apos;t get rained out, and work is checked on a production line
          rather than in a muddy trench. CommBank says a traditional build takes around
          12 months on average, while a prefab home can be ready in as little as 12 weeks (
          <TextLink href={sources.cbaPrefab}>CommBank prefab homes</TextLink>). A shorter
          build can mean fewer months of paying interest on drawn construction funds
          before the home is finished.
        </p>
        <p>
          Mass-timber kits change the schedule again.{" "}
          <TextLink href={sources.fabulrSemis}>Fabulr Semis</TextLink> are mirrored
          semi-detached pairs in cross-laminated and glue-laminated timber, cut by CNC,
          shipped flat-pack and assembled on site. With a kit, more of the work happens on
          your land than with a finished module, so the payment schedule can line up
          differently with a lender&apos;s stages.
        </p>
        <p className="text-sm text-fynx-text-muted">
          Fabulr is a FYNX delivery partner. FYNX and Fabulr are separate businesses with
          independent governance and credit assessment processes.
        </p>
      </ContentSection>

      <ContentSection label="FAQ" title="Off-site payment questions">
        <FaqList faqs={faqs} />
      </ContentSection>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <GeneralInfoNote checked={checked} />
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/prefab-home-finance">Prefab and modular home loans with FYNX</Button>
            <Button href="/contact" variant="outline">
              Talk to FYNX
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
