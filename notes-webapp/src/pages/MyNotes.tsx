import type { ReactElement } from "react";
import { PageContent, PageTitle } from "@wso2/oxygen-ui";

// Placeholder: the screen body is built by a later item.
export function MyNotesPage(): ReactElement {
  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>My notes</PageTitle.Header>
      </PageTitle>
    </PageContent>
  );
}
