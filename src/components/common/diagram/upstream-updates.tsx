import React from "react";

import { colors, line, type DiagramData } from "./shared";

const { foreground, shade, surface, brand } = colors;

export const upstreamUpdates: DiagramData = {
  width: 600,
  height: 333,
  render: () => (
    <>
      <g transform="translate(0 -27)">
      <g transform="translate(300 194) scale(0.85) translate(-300 -194)">
      <circle cx="300" cy="104" r="90" fill="none" stroke={brand} strokeWidth="4" vectorEffect="non-scaling-stroke"/>
      <rect x="240" y="62" width="120" height="84" fill={surface} stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M240 78.8H360" stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      <circle cx="246" cy="70.4" r="1.6" fill={foreground} vectorEffect="non-scaling-stroke"/>
      <circle cx="252" cy="70.4" r="1.6" fill={foreground} vectorEffect="non-scaling-stroke"/>
      <circle cx="258" cy="70.4" r="1.6" fill={foreground} vectorEffect="non-scaling-stroke"/>
      <path d="M285 95L276 105L285 115" stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M303 93L297 117" stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M315 95L324 105L315 115" stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      <circle cx="351" cy="71" r="13" fill={surface} stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      <path d="M351 64.5V77.5M344.5 71H357.5" stroke={foreground} {...line} vectorEffect="non-scaling-stroke"/>
      </g>
      <rect x="64" y="234" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M64 244.8H136" stroke={foreground} {...line}/>
      <circle cx="70" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="76" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="82" cy="239.4" r="1.6" fill={foreground}/>
      <rect x="72.64" y="249.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M72.64 268.68H127.36" stroke={foreground} {...line}/>
      <path d="M72.64 274.68H105.47200000000001" stroke={foreground} {...line}/>
      <path d="M300 196L100 228" stroke={foreground} {...line}/>
      <path d="M106.60 230.34L100 228" stroke={foreground} {...line}/>
      <path d="M105.54 223.72L100 228" stroke={foreground} {...line}/>
      <rect x="164" y="234" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M164 244.8H236" stroke={foreground} {...line}/>
      <circle cx="170" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="176" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="182" cy="239.4" r="1.6" fill={foreground}/>
      <rect x="172.64" y="249.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M172.64 268.68H227.35999999999999" stroke={foreground} {...line}/>
      <path d="M172.64 274.68H205.47199999999998" stroke={foreground} {...line}/>
      <path d="M300 196L200 228" stroke={foreground} {...line}/>
      <path d="M206.87 229.32L200 228" stroke={foreground} {...line}/>
      <path d="M204.83 222.93L200 228" stroke={foreground} {...line}/>
      <rect x="264" y="234" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M264 244.8H336" stroke={foreground} {...line}/>
      <circle cx="270" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="276" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="282" cy="239.4" r="1.6" fill={foreground}/>
      <rect x="272.64" y="249.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M272.64 268.68H327.36" stroke={foreground} {...line}/>
      <path d="M272.64 274.68H305.472" stroke={foreground} {...line}/>
      <path d="M300 196L300 228" stroke={foreground} {...line}/>
      <path d="M303.36 221.86L300 228" stroke={foreground} {...line}/>
      <path d="M296.64 221.86L300 228" stroke={foreground} {...line}/>
      <rect x="364" y="234" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M364 244.8H436" stroke={foreground} {...line}/>
      <circle cx="370" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="376" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="382" cy="239.4" r="1.6" fill={foreground}/>
      <rect x="372.64" y="249.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M372.64 268.68H427.36" stroke={foreground} {...line}/>
      <path d="M372.64 274.68H405.472" stroke={foreground} {...line}/>
      <path d="M300 196L400 228" stroke={foreground} {...line}/>
      <path d="M395.17 222.93L400 228" stroke={foreground} {...line}/>
      <path d="M393.13 229.32L400 228" stroke={foreground} {...line}/>
      <rect x="464" y="234" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M464 244.8H536" stroke={foreground} {...line}/>
      <circle cx="470" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="476" cy="239.4" r="1.6" fill={foreground}/>
      <circle cx="482" cy="239.4" r="1.6" fill={foreground}/>
      <rect x="472.64" y="249.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M472.64 268.68H527.36" stroke={foreground} {...line}/>
      <path d="M472.64 274.68H505.472" stroke={foreground} {...line}/>
      <path d="M300 196L500 228" stroke={foreground} {...line}/>
      <path d="M494.46 223.72L500 228" stroke={foreground} {...line}/>
      <path d="M493.40 230.34L500 228" stroke={foreground} {...line}/>
      <rect x="14" y="302" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M14 312.8H86" stroke={foreground} {...line}/>
      <circle cx="20" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="26" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="32" cy="307.4" r="1.6" fill={foreground}/>
      <rect x="22.64" y="317.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M22.64 336.68H77.36" stroke={foreground} {...line}/>
      <path d="M22.64 342.68H55.472" stroke={foreground} {...line}/>
      <rect x="114" y="302" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M114 312.8H186" stroke={foreground} {...line}/>
      <circle cx="120" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="126" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="132" cy="307.4" r="1.6" fill={foreground}/>
      <rect x="122.64" y="317.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M122.64 336.68H177.36" stroke={foreground} {...line}/>
      <path d="M122.64 342.68H155.472" stroke={foreground} {...line}/>
      <rect x="214" y="302" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M214 312.8H286" stroke={foreground} {...line}/>
      <circle cx="220" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="226" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="232" cy="307.4" r="1.6" fill={foreground}/>
      <rect x="222.64" y="317.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M222.64 336.68H277.36" stroke={foreground} {...line}/>
      <path d="M222.64 342.68H255.47199999999998" stroke={foreground} {...line}/>
      <rect x="314" y="302" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M314 312.8H386" stroke={foreground} {...line}/>
      <circle cx="320" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="326" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="332" cy="307.4" r="1.6" fill={foreground}/>
      <rect x="322.64" y="317.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M322.64 336.68H377.36" stroke={foreground} {...line}/>
      <path d="M322.64 342.68H355.472" stroke={foreground} {...line}/>
      <rect x="414" y="302" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M414 312.8H486" stroke={foreground} {...line}/>
      <circle cx="420" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="426" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="432" cy="307.4" r="1.6" fill={foreground}/>
      <rect x="422.64" y="317.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M422.64 336.68H477.36" stroke={foreground} {...line}/>
      <path d="M422.64 342.68H455.472" stroke={foreground} {...line}/>
      <rect x="514" y="302" width="72" height="54" fill={surface} stroke={foreground} {...line}/>
      <path d="M514 312.8H586" stroke={foreground} {...line}/>
      <circle cx="520" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="526" cy="307.4" r="1.6" fill={foreground}/>
      <circle cx="532" cy="307.4" r="1.6" fill={foreground}/>
      <rect x="522.64" y="317.8" width="54.72" height="11.88" fill={shade}/>
      <path d="M522.64 336.68H577.36" stroke={foreground} {...line}/>
      <path d="M522.64 342.68H555.472" stroke={foreground} {...line}/>
      </g>
    </>
  ),
};
