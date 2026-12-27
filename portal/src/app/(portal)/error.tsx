"use client";

import { buttonStyle } from "@/components/ui";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="space-y-4">
      <h1>This page did not load</h1>
      <p>Check your internet connection. Nothing was changed.</p>
      <button onClick={() => retry()} className={buttonStyle}>
        Try again
      </button>
    </div>
  );
}
