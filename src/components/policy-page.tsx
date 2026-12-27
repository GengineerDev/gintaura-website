import type { Metadata } from "next";
import { policyNavigation } from "@/config/navigation";
import { getPolicy } from "@/features/content/queries";
import type { PolicySlug } from "@/features/content/types";
import { pageMetadata } from "@/lib/metadata";
import { ButtonLink, Container, DraftMark, PageIntro, Paragraphs } from "./ui";

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-PH", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

function policyTitle(slug: PolicySlug): string {
  return policyNavigation.find(({ href }) => href === `/${slug}`)?.label ?? "Policy";
}

export async function policyMetadata(slug: PolicySlug): Promise<Metadata> {
  const title = policyTitle(slug);
  return pageMetadata({
    title,
    description: `${title} for gintaura.com.`,
    path: `/${slug}`,
    index: (await getPolicy(slug))?.status === "published",
  });
}

export async function PolicyPage({ slug }: { slug: PolicySlug }) {
  const policy = await getPolicy(slug);
  return (
    <>
      <PageIntro title={policyTitle(slug)}>
        {!policy && (
          <p>
            We are finalizing this policy. It will be published here before ordering opens.
          </p>
        )}
      </PageIntro>
      <Container className="pb-20">
        {policy ? (
          <div className="space-y-10">
            <div>
              <DraftMark status={policy.status} />
              <p>
                {policy.effectiveOn
                  ? `This policy takes effect on ${formatDate(policy.effectiveOn)}.`
                  : "The effective date will be set when this policy is published."}
              </p>
            </div>
            {policy.sections.map(({ heading, body }) => (
              <section key={heading}>
                <h2 className="mb-3 text-2xl">{heading}</h2>
                <Paragraphs body={body} />
              </section>
            ))}
          </div>
        ) : (
          <ButtonLink href="/">Back to Home</ButtonLink>
        )}
      </Container>
    </>
  );
}
