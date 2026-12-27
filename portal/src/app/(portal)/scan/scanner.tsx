"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { Card, Field, buttonStyle, inputStyle, quietButtonStyle } from "@/components/ui";
import { readCode } from "@/lib/codes";
import type { PackageState } from "@/lib/types";
import { type MoveOutcome, movePackages } from "../actions";
import { Camera } from "./camera";

const taskNames: Partial<Record<PackageState, string>> = {
  available: "Add to stock",
  on_hold: "Put on hold",
  damaged: "Report damage",
  released: "Left the farm",
};

type Scan = { code: string; status: "saving" | "failed" | MoveOutcome };

const messages: Record<Scan["status"], string> = {
  saving: "Saving…",
  saved: "Saved",
  unchanged: "Already recorded",
  not_allowed: "Not saved. This package cannot be changed this way",
  needs_note: "Not saved. Write a reason",
  not_found: "Not saved. Code not found",
  failed: "NOT SAVED. Check your connection",
};
const isGood = (status: Scan["status"]) => status === "saved" || status === "unchanged";

export function Scanner({ tasks }: { tasks: PackageState[] }) {
  const router = useRouter();
  const [task, setTask] = useState<PackageState | "look_up">("look_up");
  const [note, setNote] = useState("");
  const [typed, setTyped] = useState("");
  const [problem, setProblem] = useState("");
  const [scans, setScans] = useState<Scan[]>([]);
  const handled = useRef(new Set<string>());
  const needsNote = task !== "look_up" && task !== "available";
  const ready = !needsNote || note.trim() !== "";

  const send = useCallback(async (code: string, state: PackageState, reason: string) => {
    const show = (status: Scan["status"]) =>
      setScans((all) => [{ code, status }, ...all.filter((scan) => scan.code !== code)]);
    show("saving");
    try {
      const reply = await movePackages([code], state, reason);
      show("error" in reply ? "failed" : reply.results[0].outcome);
    } catch {
      show("failed");
    }
  }, []);

  const onText = useCallback(
    (text: string) => {
      const code = readCode(text);
      if (!code) return setProblem("That is not a GINTAURA package code.");
      setProblem("");
      if (task === "look_up") return router.push(`/packages/${code}`);
      // The camera reads the same sticker many times a second.
      if (handled.current.has(code)) return;
      handled.current.add(code);
      navigator.vibrate?.(80);
      void send(code, task, note);
    },
    [task, note, router, send],
  );

  function choose(next: typeof task) {
    setTask(next);
    setNote("");
    setScans([]);
    setProblem("");
    handled.current.clear();
  }

  const waiting = scans.filter(({ status }) => !isGood(status) && status !== "saving").length;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        {tasks.length > 0 && (
          <fieldset>
            <legend className="mb-2 font-semibold">What are you doing?</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["look_up", ...tasks] as const).map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={task === name}
                  onClick={() => choose(name)}
                  className={task === name ? buttonStyle : quietButtonStyle}
                >
                  {name === "look_up" ? "Look up" : taskNames[name]}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {needsNote && (
          <Field label="Reason" hint="Do not write customer names or contact details here.">
            <input value={note} maxLength={300} onChange={(event) => setNote(event.target.value)} className={inputStyle} />
          </Field>
        )}
        {ready ? <Camera onText={onText} /> : <Card>Write a reason first, then scan.</Card>}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const code = readCode(typed);
            if (code) handled.current.delete(code);
            onText(typed);
            if (code) setTyped("");
          }}
          className="space-y-3"
        >
          <Field label="Or type the code">
            <input value={typed} onChange={(event) => setTyped(event.target.value)} placeholder="GTA-0000-0000"
              autoCapitalize="characters" autoComplete="off" spellCheck={false} className={inputStyle} />
          </Field>
          <button disabled={!ready} className={quietButtonStyle}>Enter code</button>
        </form>
        <p role="alert" className="font-semibold text-alert">{problem}</p>
      </div>
      {task !== "look_up" && (
        <Card>
          <h2>{taskNames[task]}</h2>
          <p aria-live="polite" className="mt-1 mb-4">
            {scans.filter(({ status }) => isGood(status)).length} recorded
            {waiting > 0 && <strong className="text-alert"> · {waiting} not saved</strong>}
          </p>
          <ul className="divide-y divide-forest/15">
            {scans.map(({ code, status }) => (
              <li key={code} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span>
                  <strong>{code}</strong>
                  <br />
                  <span className={isGood(status) || status === "saving" ? "text-forest" : "font-semibold text-alert"}>
                    {messages[status]}
                  </span>
                </span>
                {status === "failed" && (
                  <button type="button" className={quietButtonStyle} onClick={() => send(code, task, note)}>
                    Try again
                  </button>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
