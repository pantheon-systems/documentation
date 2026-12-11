import React from "react";

import { colors, line, type DiagramData } from "./shared";

const { foreground, line: lineColor, shade, surface, brand, tint } = colors;

export const buildToolsToGithub: DiagramData = {
  width: 620,
  height: 118,
  displayWidth: 720,
  spacious: true,
  render: () => (
    <>
      <rect x="250" y="0" width="140" height="118" fill={tint}/>
      <text x="110" y="32" fill={foreground} fontSize="14" textAnchor="middle">Pantheon</text>
      <text x="320" y="32" fill={foreground} fontSize="14" textAnchor="middle">CircleCI</text>
      <text x="520" y="32" fill={foreground} fontSize="14" textAnchor="middle">GitHub</text>
      <text x="24" y="84" fill={foreground} fontSize="12" textAnchor="start">Multidev</text>
      <path d="M79 80H99.5" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <g transform="translate(104 57.05) scale(0.85)">
      <rect x="0" y="0" width="72" height="54" fill={surface} stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M0 10.8H72" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <circle cx="6" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <circle cx="12" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <circle cx="18" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <rect x="8.64" y="20.8" width="54.72" height="11.88" fill={shade} vectorEffect="non-scaling-stroke"/>
      <path d="M8.64 39.68H63.36" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M8.64 45.68H41.47" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      </g>
      <path d="M170 80H182.5" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <circle cx="191" cy="80" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <path d="M200 80H259" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M262 75.5L270 80L262 84.5Z" fill={foreground} stroke={foreground} {...line}/>
      <circle cx="302" cy="82" r="13" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="322" cy="70" r="18" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="340" cy="81" r="14" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <rect x="302" y="81" width="38" height="14" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="302" cy="82" r="13" fill={surface}/>
      <circle cx="322" cy="70" r="18" fill={surface}/>
      <circle cx="340" cy="81" r="14" fill={surface}/>
      <rect x="302" y="81" width="38" height="14" fill={surface}/>
      <path d="M316.45 74.66L318.68 72.79L320.21 73.66L319.73 76.54L320.51 77.54L323.41 77.79L323.87 79.5L321.5 81.19L321.34 82.45L323.21 84.68L322.34 86.21L319.46 85.73L318.46 86.51L318.21 89.41L316.5 89.87L314.81 87.5L313.55 87.34L311.32 89.21L309.79 88.34L310.27 85.46L309.49 84.46L306.59 84.21L306.13 82.5L308.5 80.81L308.66 79.55L306.79 77.32L307.66 75.79L310.54 76.27L311.54 75.49L311.79 72.59L313.5 72.13L315.19 74.5Z" fill={foreground} stroke={foreground} {...line}/><circle cx="315" cy="81" r="2.6" fill={surface}/>
      <path d="M329.14 67.9L331.48 67.19L332.52 68.53L331.24 70.62L331.4 71.78L333.18 73.46L332.54 75.03L330.09 74.97L329.16 75.69L328.6 78.07L326.92 78.3L325.75 76.15L324.66 75.7L322.32 76.41L321.28 75.07L322.56 72.98L322.4 71.82L320.62 70.14L321.26 68.57L323.71 68.63L324.64 67.91L325.2 65.53L326.88 65.3L328.05 67.45Z" fill={foreground} stroke={foreground} {...line}/><circle cx="326.9" cy="71.8" r="1.8" fill={surface}/>
      <path d="M366 80H437" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M440 75.5L448 80L440 84.5Z" fill={foreground} stroke={foreground} {...line}/>
      <path d="M454 80H466.5" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <circle cx="475" cy="80" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <path d="M485 80H497.5" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <circle cx="506" cy="80" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <path d="M516 80H528.5" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <text x="534" y="84" fill={foreground} fontSize="12" textAnchor="start">PR branch</text>
    </>
  ),
};
