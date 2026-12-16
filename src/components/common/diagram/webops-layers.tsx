import React from "react";

import { colors, type DiagramData } from "./shared";

const { foreground, shade, surface, brand, onBrand } = colors;

export const webopsLayers: DiagramData = {
  width: 350,
  height: 290,
  displayWidth: 400,
  spacious: true,
  render: () => (
    <>
      <path d="M175 10L175 10L227.56 96L122.44 96Z" fill={brand}/>
      <text x="175" y="74.48" fill={onBrand} fontSize="16" textAnchor="middle">Impact</text>
      <path d="M118.78 102L231.22 102L283.78 188L66.22 188Z" fill={shade}/>
      <text x="175" y="151" fill={foreground} fontSize="16" textAnchor="middle">Productivity</text>
      <path d="M62.56 194L287.44 194L340 280L10 280Z" fill={foreground}/>
      <text x="175" y="243" fill={surface} fontSize="16" textAnchor="middle">Credibility</text>
    </>
  ),
};
