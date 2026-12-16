"use client";
import React, { useId } from "react";

import type { DiagramData } from "./shared";
import { buildToolsPrWorkflow } from "./build-tools-pr-workflow";
import { buildToolsToGithub } from "./build-tools-to-github";
import { buildToolsToMultidev } from "./build-tools-to-multidev";
import { multisiteRisk } from "./multisite-risk";
import { webopsLayers } from "./webops-layers";
import { upstreamUpdates } from "./upstream-updates";

const diagrams: Record<string, DiagramData> = {
  "build-tools-pr-workflow": buildToolsPrWorkflow,
  "build-tools-to-github": buildToolsToGithub,
  "build-tools-to-multidev": buildToolsToMultidev,
  "multisite-risk": multisiteRisk,
  "upstream-updates": upstreamUpdates,
  "webops-layers": webopsLayers,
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
      className={
        data.spacious
          ? "pan-docs-diagram pan-docs-diagram--spacious"
          : "pan-docs-diagram"
      }
      fill="none"
      role="img"
      viewBox={`0 0 ${data.width} ${data.height}`}
      width={data.displayWidth ?? data.width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={titleId}>{alt}</title>
      {data.render()}
    </svg>
  );
};
