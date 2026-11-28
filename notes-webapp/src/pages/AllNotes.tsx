import type { ReactElement } from "react";
import { PageContent, PageTitle } from "@wso2/oxygen-ui";

// Placeholder: the screen body is built by a later item.
export function AllNotesPage(): ReactElement {
  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>All notes</PageTitle.Header>
      </PageTitle>
    </PageContent>
  );
}
