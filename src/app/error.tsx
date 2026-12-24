"use client";

import { useEffect } from "react";
import { ButtonLink, Container, PageIntro } from "@/components/ui";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <PageIntro title="Something went wrong">
        <p>This page did not load properly. Please try again.</p>
      </PageIntro>
      <Container className="flex flex-wrap gap-4 pb-24">
        <button
          type="button"
          onClick={() => retry()}
          className="min-h-13 rounded-full bg-forest px-7 font-semibold text-cream hover:bg-forest-deep"
        >
          Try Again
        </button>
        <ButtonLink href="/" variant="secondary">
          Back to Home
        </ButtonLink>
      </Container>
    </>
  );
}
