"use client";
import React from "react";
import Link from "next/link";

import { Tile, type PDSIcon } from "@pantheon-systems/pds-toolkit-react";

// This component translates the yaml data into something useful for PDS implementation of tiles.
// V2 tiles show an icon instead of an illustration, so each topic names a PDS icon.

export function TopicsGrid(props: {
  topics: {
    icon: PDSIcon;
    headingText: string;
    summary: string;
    url: string;
  }[];
}) {
  const { topics } = props;

  return (
    <div className="pds-grid pds-grid--gap-l">
      {topics &&
        topics.map((topic, index) => (
          <Tile
            key={index}
            className="pds-grid-item pds-grid-item--md-6 pds-grid-item--lg-4 pds-grid-item--xl-3"
            headingLevel="h3"
            icon={topic.icon}
            headingText={topic.headingText}
            summary={topic.summary}
            linkContent={
              /^https?:\/\//.test(topic.url) ? (
                <a href={topic.url} target="_blank" rel="noopener noreferrer" />
              ) : (
                <Link href={topic.url} />
              )
            }
          />
        ))}
    </div>
  );
}
