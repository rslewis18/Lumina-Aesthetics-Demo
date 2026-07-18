"use client";

import Image from "next/image";
import { useId, useState } from "react";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  const controlId = useId();

  return (
    <div className="results-demo">
      <div className="comparison-frame" aria-label="Fictional before and after demonstration">
        <div className="comparison-layer comparison-layer--before">
          <Image
            src="/images/lumina-results-demo.png"
            alt="Baseline fictional skin demonstration crop"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
            priority={false}
          />
        </div>
        <div
          className="comparison-layer comparison-layer--after"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <Image
            src="/images/lumina-results-demo.png"
            alt="Refreshed fictional skin demonstration crop"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
            priority={false}
          />
        </div>
        <div className="comparison-handle" style={{ left: `${position}%` }}>
          <span aria-hidden="true" />
        </div>
        <span className="comparison-label comparison-label--before">Demo baseline</span>
        <span className="comparison-label comparison-label--after">Demo refreshed</span>
      </div>
      <label className="comparison-control" htmlFor={controlId}>
        Adjust demonstration comparison
        <input
          id={controlId}
          type="range"
          min="12"
          max="88"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </label>
      <noscript>
        <p className="fine-print">
          JavaScript is required for the interactive comparison control. The
          static demonstration image remains visible.
        </p>
      </noscript>
    </div>
  );
}
