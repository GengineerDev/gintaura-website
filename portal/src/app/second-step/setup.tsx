"use client";

import { useState, useTransition } from "react";
import { buttonStyle } from "@/components/ui";
import { type Setup, startSetup } from "./actions";
import { CodeForm } from "./code-form";

export function SecondStepSetup() {
  const [setup, setSetup] = useState<Setup>();
  const [pending, start] = useTransition();
  if (setup && "factorId" in setup) {
    return (
      <div className="space-y-4">
        <p>Scan this with your authenticator app, then enter the 6-digit code it shows.</p>
        {/* eslint-disable-next-line @next/next/no-img-element -- generated for this person only */}
        <img src={setup.picture} alt="Setup code for your authenticator app" className="w-52 bg-white p-2" />
        <p>
          Cannot scan? Type this key into the app: <strong className="break-all">{setup.secret}</strong>
        </p>
        <CodeForm factorId={setup.factorId} />
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <p>
        Administrators need a code from an authenticator app each time they sign in. Install Google
        Authenticator or a similar app on your phone first.
      </p>
      <button
        disabled={pending}
        className={buttonStyle}
        onClick={() => start(async () => setSetup(await startSetup()))}
      >
        {pending ? "Starting…" : "Set up my app"}
      </button>
      {setup && "error" in setup && <p role="alert" className="font-semibold text-alert">{setup.error}</p>}
    </div>
  );
}
