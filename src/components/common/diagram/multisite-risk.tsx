import React from "react";

import { colors, line, type DiagramData } from "./shared";

const { foreground, shade, surface, brand } = colors;

export const multisiteRisk: DiagramData = {
  width: 600,
  height: 380,
  render: () => (
    <>
      <text x="150" y="22" fill={foreground} fontSize="14" textAnchor="middle">Website 1</text>
      <rect x="98" y="34" width="104" height="76" fill={surface} stroke={foreground} {...line}/>
      <path d="M98 49.2H202" stroke={foreground} {...line}/>
      <circle cx="104" cy="41.6" r="1.6" fill={foreground}/>
      <circle cx="110" cy="41.6" r="1.6" fill={foreground}/>
      <circle cx="116" cy="41.6" r="1.6" fill={foreground}/>
      <rect x="110.48" y="59.2" width="79.04" height="16.72" fill={shade}/>
      <path d="M110.48 82.92H189.52" stroke={foreground} {...line}/>
      <path d="M110.48 88.92H157.9" stroke={foreground} {...line}/>
      <text x="300" y="22" fill={foreground} fontSize="14" textAnchor="middle">Website 2</text>
      <rect x="248" y="34" width="104" height="76" fill={surface} stroke={foreground} {...line}/>
      <path d="M248 49.2H352" stroke={foreground} {...line}/>
      <circle cx="254" cy="41.6" r="1.6" fill={foreground}/>
      <circle cx="260" cy="41.6" r="1.6" fill={foreground}/>
      <circle cx="266" cy="41.6" r="1.6" fill={foreground}/>
      <rect x="260.48" y="59.2" width="79.04" height="16.72" fill={shade}/>
      <path d="M260.48 82.92H339.52" stroke={foreground} {...line}/>
      <path d="M260.48 88.92H307.9" stroke={foreground} {...line}/>
      <text x="450" y="22" fill={foreground} fontSize="14" textAnchor="middle">Website n</text>
      <rect x="398" y="34" width="104" height="76" fill={surface} stroke={foreground} {...line}/>
      <path d="M398 49.2H502" stroke={foreground} {...line}/>
      <circle cx="404" cy="41.6" r="1.6" fill={foreground}/>
      <circle cx="410" cy="41.6" r="1.6" fill={foreground}/>
      <circle cx="416" cy="41.6" r="1.6" fill={foreground}/>
      <rect x="410.48" y="59.2" width="79.04" height="16.72" fill={shade}/>
      <path d="M410.48 82.92H489.52" stroke={foreground} {...line}/>
      <path d="M410.48 88.92H457.9" stroke={foreground} {...line}/>
      <path d="M150 110V140" stroke={foreground} {...line}/>
      <path d="M300 110V140" stroke={foreground} {...line}/>
      <path d="M450 110V140" stroke={foreground} {...line}/>
      <path d="M150 140H450" stroke={foreground} {...line}/>
      <path d="M300 140V164" stroke={foreground} {...line}/>
      <circle cx="300" cy="212" r="48" fill="none" stroke={brand} strokeWidth="4"/>
      <path d="M272 187H286" stroke={foreground} {...line}/>
      <path d="M292 187H314" stroke={foreground} {...line}/>
      <path d="M284 197H314" stroke={foreground} {...line}/>
      <path d="M284 207H296" stroke={foreground} {...line}/>
      <path d="M302 207H326" stroke={foreground} {...line}/>
      <path d="M296 217H322" stroke={foreground} {...line}/>
      <path d="M284 227H302" stroke={foreground} {...line}/>
      <path d="M272 237H282" stroke={foreground} {...line}/>
      <path d="M288 237H314" stroke={foreground} {...line}/>
      <text x="368" y="208" fill={foreground} fontSize="14" textAnchor="start">Monolithic</text>
      <text x="368" y="226" fill={foreground} fontSize="14" textAnchor="start">codebase</text>
      <path d="M300 260V294" stroke={foreground} {...line}/>
      <path d="M266 304V352A34 10 0 0 0 334 352V304" fill={surface} stroke={foreground} {...line}/>
      <path d="M266 320A34 10 0 0 0 334 320" stroke={foreground} {...line}/>
      <path d="M266 336A34 10 0 0 0 334 336" stroke={foreground} {...line}/>
      <ellipse cx="300" cy="304" rx="34" ry="10" fill={brand} stroke={foreground} {...line}/>
      <text x="368" y="322" fill={foreground} fontSize="14" textAnchor="start">Shared</text>
      <text x="368" y="340" fill={foreground} fontSize="14" textAnchor="start">database</text>
      <circle cx="150" cy="79.6" r="18" fill={foreground} stroke={foreground} {...line}/>
      <path d="M142.8 72.4L157.2 86.8M157.2 72.4L142.8 86.8" stroke={surface} {...line}/>
      <circle cx="300" cy="79.6" r="18" fill={foreground} stroke={foreground} {...line}/>
      <path d="M292.8 72.4L307.2 86.8M307.2 72.4L292.8 86.8" stroke={surface} {...line}/>
      <circle cx="450" cy="79.6" r="18" fill={foreground} stroke={foreground} {...line}/>
      <path d="M442.8 72.4L457.2 86.8M457.2 72.4L442.8 86.8" stroke={surface} {...line}/>
    </>
  ),
};
