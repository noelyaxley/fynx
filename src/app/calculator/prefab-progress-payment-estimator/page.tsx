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
import { PrefabProgressPaymentEstimator } from "./estimator";

const path = "/calculator/prefab-progress-payment-estimator";
const checked = "4 December 2026";

export const metadata = pageMetadata(path);

const faqs: Faq[] = [
  {
    q: "What does the prefab progress payment estimator calculate?",
    a: "It estimates the cash you may need to pay your manufacturer before the home reaches your site, under two lender scenarios: one that funds on-site stages only, and one that funds part of the build during off-site construction. It is an illustrative estimate, not a quote, offer or approval.",
  },
  {
    q: "Where do the default numbers come from?",
    a: "The land value, contract price and the 70% share paid before delivery are example values only. Replace them with your own figures. The Scenario B presets come from CommBank's prefab home loan page, checked on 4 December 2026: up to 60% of the build contract price or 120% of the land equity for most manufacturers, and up to 80% (the lesser of 80% of the contract or 150% of the land equity) for CommBank Assessed Manufacturers.",
  },
  {
    q: "Why does land equity matter?",
    a: "Before the home is delivered and affixed, the land is usually the lender's main security. CommBank caps off-site funding partly by reference to land equity, which the estimator treats as land value less the amount owing on the land.",
  },
  {
    q: "What does the estimator leave out?",
    a: "Borrowing capacity, deposit and loan-to-value rules, interest during construction, fees, valuations, site works, transport and crane costs, and contingency. A lender will assess all of these, so your real figures may differ.",
  },
];

export default function PrefabProgressPaymentEstimatorPage() {
  return (
    <>
      <BreadcrumbSchema path={path} />
      <FaqSchema faqs={faqs} />

      <PageHero label="Calculator" title="Prefab progress payment" accent="estimator">
        <p>
          With a prefab home, the manufacturer usually asks for payments while the home is
          still in the factory. A standard construction loan pays against stages on your
          land. This estimator shows how much of the factory payments you might have to
          fund yourself, and how that changes if your lender funds part of the build
          before delivery.
        </p>
      </PageHero>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] gap-10 items-start">
          <PrefabProgressPaymentEstimator />
          <div className="space-y-6">
            <GeneralInfoNote checked={checked} />
            <div className="border border-fynx-border p-5 text-sm text-fynx-text-secondary leading-relaxed space-y-3">
              <h2 className="font-display text-base font-semibold text-fynx-text">
                Want the policy detail?
              </h2>
              <p>
                Read how CommBank, ANZ, NAB and Westpac describe their progress payments in{" "}
                <TextLink href="/guides/australian-bank-prefab-loan-policies-compared">
                  prefab home loans: bank policies compared
                </TextLink>
                , and what to check before you sign in{" "}
                <TextLink href="/guides/prefab-home-loan-off-site-payments">
                  how off-site progress payments work
                </TextLink>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContentSection dark label="Method" title="How the estimate is worked out">
        <p>Every figure below comes from an input you can change.</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong className="text-fynx-text">Land equity</strong> = land value minus the
            amount owing on the land (never below $0).
          </li>
          <li>
            <strong className="text-fynx-text">Payments due before delivery</strong> =
            contract price × share of the contract paid before delivery.
          </li>
          <li>
            <strong className="text-fynx-text">Scenario A lender funding</strong> = the
            lower of the payments due before delivery and contract price × Scenario A
            funding %.
          </li>
          <li>
            <strong className="text-fynx-text">Scenario B lender funding</strong> = the
            lowest of the payments due before delivery, contract price × contract cap %,
            and land equity × land equity cap %.
          </li>
          <li>
            <strong className="text-fynx-text">You fund before delivery</strong> =
            payments due before delivery minus lender funding, for each scenario.
          </li>
        </ol>
      </ContentSection>

      <ContentSection label="Assumptions" title="What the estimator assumes">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            The share of the contract paid before delivery defaults to 70% as an example.
            Your manufacturer&apos;s payment schedule sets the real figure.
          </li>
          <li>
            Scenario A defaults to 0%: a lender that releases nothing until the home is
            on your land. Change it if your lender has told you otherwise.
          </li>
          <li>
            Scenario B defaults to CommBank&apos;s published limits for manufacturers that
            are not CommBank Assessed Manufacturers (60% of the build contract price, 120%
            of land equity), as shown on{" "}
            <TextLink href="https://www.commbank.com.au/home-loans/prefab-homes.html">
              commbank.com.au
            </TextLink>{" "}
            on {checked}. The estimator applies the lower of the two caps. Confirm how any
            lender applies its limits to your application.
          </li>
          <li>
            Payments made after delivery, site works, transport and crane costs are not
            included.
          </li>
        </ul>
      </ContentSection>

      <ContentSection dark label="FAQ" title="Estimator questions">
        <FaqList faqs={faqs} />
      </ContentSection>

      <section className="py-16 md:py-24">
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
