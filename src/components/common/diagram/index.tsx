"use client";
import React, { useId } from "react";

import type { DiagramData } from "./shared";
import { multisiteRisk } from "./multisite-risk";
import { upstreamUpdates } from "./upstream-updates";

const diagrams: Record<string, DiagramData> = {
  "multisite-risk": multisiteRisk,
  "upstream-updates": upstreamUpdates,
};

// Drawn inline, not as an <img>, so the illustration tokens follow the theme.
export const Diagram = ({ alt, name }: { alt: string; name: string }) => {
  const titleId = useId();
  const data = diagrams[name];

  if (!data) {
    return null;
  }

  return (
    <svg
      aria-labelledby={titleId}
      className="pan-docs-diagram"
      fill="none"
      role="img"
      viewBox={`0 0 ${data.width} ${data.height}`}
      width={data.width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={titleId}>{alt}</title>
      {data.render()}
    </svg>
  );
};
