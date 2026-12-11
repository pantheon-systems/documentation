import { ButtonLink } from "@/components/ui/pds-re-export";

/** The "Subscribe to RSS feed" button of the PDS docs site release notes pages. */
export const RssButton = ({ href }: { href: string }) => (
  <ButtonLink
    displayType="icon-start"
    iconName="rss"
    linkContent={
      <a href={href} rel="noreferrer" target="_blank">
        Subscribe to RSS feed
      </a>
    }
    variant="subtle"
  />
);
