import React from "react";

import { colors, line, type DiagramData } from "./shared";

const { foreground, line: lineColor, shade, surface, brand } = colors;

export const upstreamUpdates: DiagramData = {
  width: 600,
  height: 298,
  render: () => (
    <>
      <g transform="translate(0 -60)">
      <circle cx="300" cy="119" r="53" fill="none" stroke={brand} strokeWidth="4"/>
      <rect x="264" y="92" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M264 102.8H336" stroke={foreground} {...line}/>
      <circle cx="270" cy="97.4" r="1.6" fill={foreground}/>
      <circle cx="276" cy="97.4" r="1.6" fill={foreground}/>
      <circle cx="282" cy="97.4" r="1.6" fill={foreground}/>
      <path d="M291 118L285 124L291 130" stroke={foreground} {...line}/>
      <path d="M303 116L297 132" stroke={foreground} {...line}/>
      <path d="M309 118L315 124L309 130" stroke={foreground} {...line}/>
      <circle cx="332" cy="97" r="11" fill={foreground} stroke={foreground} {...line}/>
      <path d="M332 91.5V102.5M326.5 97H337.5" stroke={surface} {...line}/>
      <rect x="64" y="234" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M64 244.8H136" stroke={lineColor} {...line}/>
      <circle cx="70" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="76" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="82" cy="239.4" r="1.6" fill={lineColor}/>
      <rect x="72.64" y="254.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M72.64 273.68H127.36" stroke={lineColor} {...line}/>
      <path d="M72.64 279.68H105.47" stroke={lineColor} {...line}/>
      <path d="M300 174L107.72 225.91" stroke={foreground} {...line}/>
      <path d="M106.55 221.57L100 228L108.9 230.26Z" fill={foreground} stroke={foreground} {...line}/>
      <rect x="164" y="234" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M164 244.8H236" stroke={lineColor} {...line}/>
      <circle cx="170" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="176" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="182" cy="239.4" r="1.6" fill={lineColor}/>
      <rect x="172.64" y="254.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M172.64 273.68H227.36" stroke={lineColor} {...line}/>
      <path d="M172.64 279.68H205.47" stroke={lineColor} {...line}/>
      <path d="M300 174L207.04 224.2" stroke={foreground} {...line}/>
      <path d="M204.9 220.24L200 228L209.18 228.16Z" fill={foreground} stroke={foreground} {...line}/>
      <rect x="264" y="234" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M264 244.8H336" stroke={lineColor} {...line}/>
      <circle cx="270" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="276" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="282" cy="239.4" r="1.6" fill={lineColor}/>
      <rect x="272.64" y="254.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M272.64 273.68H327.36" stroke={lineColor} {...line}/>
      <path d="M272.64 279.68H305.47" stroke={lineColor} {...line}/>
      <path d="M300 174L300 220" stroke={foreground} {...line}/>
      <path d="M295.5 220L300 228L304.5 220Z" fill={foreground} stroke={foreground} {...line}/>
      <rect x="364" y="234" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M364 244.8H436" stroke={lineColor} {...line}/>
      <circle cx="370" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="376" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="382" cy="239.4" r="1.6" fill={lineColor}/>
      <rect x="372.64" y="254.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M372.64 273.68H427.36" stroke={lineColor} {...line}/>
      <path d="M372.64 279.68H405.47" stroke={lineColor} {...line}/>
      <path d="M300 174L392.96 224.2" stroke={foreground} {...line}/>
      <path d="M390.82 228.16L400 228L395.1 220.24Z" fill={foreground} stroke={foreground} {...line}/>
      <rect x="464" y="234" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M464 244.8H536" stroke={lineColor} {...line}/>
      <circle cx="470" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="476" cy="239.4" r="1.6" fill={lineColor}/>
      <circle cx="482" cy="239.4" r="1.6" fill={lineColor}/>
      <rect x="472.64" y="254.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M472.64 273.68H527.36" stroke={lineColor} {...line}/>
      <path d="M472.64 279.68H505.47" stroke={lineColor} {...line}/>
      <path d="M300 174L492.28 225.91" stroke={foreground} {...line}/>
      <path d="M491.1 230.26L500 228L493.45 221.57Z" fill={foreground} stroke={foreground} {...line}/>
      <rect x="14" y="302" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M14 312.8H86" stroke={lineColor} {...line}/>
      <circle cx="20" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="26" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="32" cy="307.4" r="1.6" fill={lineColor}/>
      <rect x="22.64" y="322.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M22.64 341.68H77.36" stroke={lineColor} {...line}/>
      <path d="M22.64 347.68H55.47" stroke={lineColor} {...line}/>
      <rect x="114" y="302" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M114 312.8H186" stroke={lineColor} {...line}/>
      <circle cx="120" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="126" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="132" cy="307.4" r="1.6" fill={lineColor}/>
      <rect x="122.64" y="322.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M122.64 341.68H177.36" stroke={lineColor} {...line}/>
      <path d="M122.64 347.68H155.47" stroke={lineColor} {...line}/>
      <rect x="214" y="302" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M214 312.8H286" stroke={lineColor} {...line}/>
      <circle cx="220" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="226" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="232" cy="307.4" r="1.6" fill={lineColor}/>
      <rect x="222.64" y="322.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M222.64 341.68H277.36" stroke={lineColor} {...line}/>
      <path d="M222.64 347.68H255.47" stroke={lineColor} {...line}/>
      <rect x="314" y="302" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M314 312.8H386" stroke={lineColor} {...line}/>
      <circle cx="320" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="326" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="332" cy="307.4" r="1.6" fill={lineColor}/>
      <rect x="322.64" y="322.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M322.64 341.68H377.36" stroke={lineColor} {...line}/>
      <path d="M322.64 347.68H355.47" stroke={lineColor} {...line}/>
      <rect x="414" y="302" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M414 312.8H486" stroke={lineColor} {...line}/>
      <circle cx="420" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="426" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="432" cy="307.4" r="1.6" fill={lineColor}/>
      <rect x="422.64" y="322.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M422.64 341.68H477.36" stroke={lineColor} {...line}/>
      <path d="M422.64 347.68H455.47" stroke={lineColor} {...line}/>
      <rect x="514" y="302" width="72" height="54" fill={surface} stroke={lineColor} {...line}/>
      <path d="M514 312.8H586" stroke={lineColor} {...line}/>
      <circle cx="520" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="526" cy="307.4" r="1.6" fill={lineColor}/>
      <circle cx="532" cy="307.4" r="1.6" fill={lineColor}/>
      <rect x="522.64" y="322.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M522.64 341.68H577.36" stroke={lineColor} {...line}/>
      <path d="M522.64 347.68H555.47" stroke={lineColor} {...line}/>
      </g>
    </>
  ),
};
