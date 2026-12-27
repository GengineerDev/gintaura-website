"use client";

import jsQR from "jsqr";
import { useEffect, useRef, useState } from "react";
import { buttonStyle } from "@/components/ui";

const WIDTH = 640;

/** Reads QR codes on the phone itself. No picture is saved or sent anywhere. */
export function Camera({ onText }: { onText: (text: string) => void }) {
  const [on, setOn] = useState(false);
  const [problem, setProblem] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const callback = useRef(onText);
  useEffect(() => {
    callback.current = onText;
  }, [onText]);

  useEffect(() => {
    if (!on) return;
    let stream: MediaStream | undefined;
    let stopped = false;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true })!;

    const timer = setInterval(() => {
      const video = videoRef.current;
      if (!video || video.readyState < 2 || !video.videoWidth) return;
      canvas.width = WIDTH;
      canvas.height = Math.round((WIDTH * video.videoHeight) / video.videoWidth);
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      const found = jsQR(data, canvas.width, canvas.height, { inversionAttempts: "dontInvert" });
      if (found?.data) callback.current(found.data);
    }, 200);

    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 } } });
        if (stopped) return stream.getTracks().forEach((track) => track.stop());
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch {
        if (stopped) return;
        setProblem("The camera is not available. Allow camera access in your browser, or type the code below.");
        setOn(false);
      }
    })();

    return () => {
      stopped = true;
      clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [on]);

  if (!on) {
    return (
      <div>
        <button type="button" className={`${buttonStyle} w-full`} onClick={() => { setProblem(""); setOn(true); }}>
          Turn on camera
        </button>
        {problem && <p role="alert" className="mt-3 font-semibold text-alert">{problem}</p>}
      </div>
    );
  }
  return (
    <div>
      <video ref={videoRef} muted playsInline aria-label="Camera view" className="aspect-square w-full rounded-xl bg-forest-deep object-cover" />
      <button type="button" className="mt-2 min-h-11 font-semibold underline underline-offset-4" onClick={() => setOn(false)}>
        Turn off camera
      </button>
    </div>
  );
}
