"use client";
import React from "react";

import { Icon, type IconProps } from "@/components/ui/pds-re-export";

// Centers the icon on the text's cap height: 0.727em is Inter's cap height, 1.125rem the l icon.
const capCenter = "calc((0.727em - 1.125rem) / 2)";

export const Mark = ({
  className,
  iconName,
  label,
}: {
  className: string;
  iconName: IconProps["iconName"];
  label: string;
}) => {
  return (
    <>
      <Icon
        iconName={iconName}
        size="l"
        className={`pantheon-mark ${className}`}
        verticalAlign={capCenter}
      />
      <span className="visually-hidden">{label}</span>
    </>
  );
};
