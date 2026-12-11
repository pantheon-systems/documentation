import React from "react";
import Link from "next/link";

import { Panel } from "@/components/ui/pds-re-export";

// TODO: FIX this @aniketbiprojit
import styles from "./style.module.css";
import { cn } from "@/lib/utils";

export async function IntegrationGuideItem(props: {
  url: string;
  image: string;
  name: string;
}) {
  const { url, image, name } = props;

  const imagePath = (await import(`@/source/images/assets/${image}`)).default;

  return (
    <Link
      href={url}
      // className={cn(
      //   "platform-integration__link",
      //   styles.platformIntegrationLink
      // )}
    >
      <Panel
        className={cn(
          "platform-integration__container",
          styles.platformIntegrationContainer
        )}
      >
        <img
          alt={name}
          className={styles.platformIntegrationImage}
          src={imagePath.src}
        />
      </Panel>
    </Link>
  );
}
