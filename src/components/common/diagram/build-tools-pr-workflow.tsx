import React from "react";

import { colors, line, type DiagramData } from "./shared";

const { foreground, line: lineColor, shade, surface, brand, tint } = colors;

export const buildToolsPrWorkflow: DiagramData = {
  width: 620,
  height: 183,
  displayWidth: 720,
  spacious: true,
  render: () => (
    <>
      <rect x="250" y="0" width="140" height="183" fill={tint}/>
      <text x="125" y="32" fill={foreground} fontSize="14" textAnchor="middle">GitHub</text>
      <text x="320" y="32" fill={foreground} fontSize="14" textAnchor="middle">CircleCI</text>
      <text x="491" y="32" fill={foreground} fontSize="14" textAnchor="middle">Pantheon</text>
      <circle cx="20" cy="145" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <circle cx="40" cy="145" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <circle cx="60" cy="145" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <path d="M24.5 145H35.5M44.5 145H55.5" stroke={lineColor} {...line}/>
      <path d="M64.5 145Q76 145 76 133V92Q76 80 83.5 80" stroke={lineColor} {...line}/>
      <circle cx="88" cy="80" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <path d="M92.5 80H103.5" stroke={lineColor} {...line}/>
      <circle cx="108" cy="80" r="4.5" fill={brand} stroke={foreground} {...line}/>
      <path d="M118 80H135" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M138 75.5L146 80L138 84.5Z" fill={foreground} stroke={foreground} {...line}/>
      <path d="M80 145H135" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M138 140.5L146 145L138 149.5Z" fill={foreground} stroke={foreground} {...line}/>
      <text x="154" y="84" fill={foreground} fontSize="12" textAnchor="start">PR branch</text>
      <path d="M221 80H267" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M270 75.5L278 80L270 84.5Z" fill={foreground} stroke={foreground} {...line}/>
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
      <path d="M362 80H409" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M412 75.5L420 80L412 84.5Z" fill={foreground} stroke={foreground} {...line}/>
      <text x="430" y="84" fill={foreground} fontSize="12" textAnchor="start">Multidev</text>
      <g transform="translate(492 57.05) scale(0.85)">
      <rect x="0" y="0" width="72" height="54" fill={surface} stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M0 10.8H72" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <circle cx="6" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <circle cx="12" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <circle cx="18" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <rect x="8.64" y="20.8" width="54.72" height="11.88" fill={shade} vectorEffect="non-scaling-stroke"/>
      <path d="M8.64 39.68H63.36" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M8.64 45.68H41.47" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      </g>
      <text x="154" y="149" fill={foreground} fontSize="12" textAnchor="start">Master</text>
      <path d="M202 145H267" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M270 140.5L278 145L270 149.5Z" fill={foreground} stroke={foreground} {...line}/>
      <circle cx="302" cy="147" r="13" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="322" cy="135" r="18" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="340" cy="146" r="14" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <rect x="302" y="146" width="38" height="14" fill={surface} stroke={lineColor} strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="302" cy="147" r="13" fill={surface}/>
      <circle cx="322" cy="135" r="18" fill={surface}/>
      <circle cx="340" cy="146" r="14" fill={surface}/>
      <rect x="302" y="146" width="38" height="14" fill={surface}/>
      <path d="M316.45 139.66L318.68 137.79L320.21 138.66L319.73 141.54L320.51 142.54L323.41 142.79L323.87 144.5L321.5 146.19L321.34 147.45L323.21 149.68L322.34 151.21L319.46 150.73L318.46 151.51L318.21 154.41L316.5 154.87L314.81 152.5L313.55 152.34L311.32 154.21L309.79 153.34L310.27 150.46L309.49 149.46L306.59 149.21L306.13 147.5L308.5 145.81L308.66 144.55L306.79 142.32L307.66 140.79L310.54 141.27L311.54 140.49L311.79 137.59L313.5 137.13L315.19 139.5Z" fill={foreground} stroke={foreground} {...line}/><circle cx="315" cy="146" r="2.6" fill={surface}/>
      <path d="M329.14 132.9L331.48 132.19L332.52 133.53L331.24 135.62L331.4 136.78L333.18 138.46L332.54 140.03L330.09 139.97L329.16 140.69L328.6 143.07L326.92 143.3L325.75 141.15L324.66 140.7L322.32 141.41L321.28 140.07L322.56 137.98L322.4 136.82L320.62 135.14L321.26 133.57L323.71 133.63L324.64 132.91L325.2 130.53L326.88 130.3L328.05 132.45Z" fill={foreground} stroke={foreground} {...line}/><circle cx="326.9" cy="136.8" r="1.8" fill={surface}/>
      <path d="M362 145H409" stroke={foreground} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6"/>
      <path d="M412 140.5L420 145L412 149.5Z" fill={foreground} stroke={foreground} {...line}/>
      <text x="430" y="149" fill={foreground} fontSize="12" textAnchor="start">Dev</text>
      <g transform="translate(492 122.05) scale(0.85)">
      <rect x="0" y="0" width="72" height="54" fill={surface} stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M0 10.8H72" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <circle cx="6" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <circle cx="12" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <circle cx="18" cy="5.4" r="1.6" fill={lineColor} vectorEffect="non-scaling-stroke"/>
      <rect x="8.64" y="20.8" width="54.72" height="11.88" fill={shade} vectorEffect="non-scaling-stroke"/>
      <path d="M8.64 39.68H63.36" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M8.64 45.68H41.47" stroke={lineColor} {...line} vectorEffect="non-scaling-stroke"/>
      </g>
    </>
  ),
};
