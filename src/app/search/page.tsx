import { Suspense } from "react";
import { DocsPage } from "@/components/docs-page";
import { SearchProvider } from "@/components/search/search-provider";
import {
  SearchHeader,
  SearchResultsList,
} from "@/components/search/search-ui";

export default function SearchPage() {
  return (
    // useSearchParams needs a Suspense boundary.
    <Suspense>
      <SearchProvider>
        <DocsPage
          activePage="/search"
          hasBreadcrumb={false}
          header={<SearchHeader />}
          headerClassName="pan-docs-search-header"
        >
          <SearchResultsList />
        </DocsPage>
      </SearchProvider>
    </Suspense>
  );
}
