import type { ReactElement } from "react";
import { Button, Layout, Stack, Typography } from "@wso2/oxygen-ui";

export function SignedOutPage(): ReactElement {
  // A full load of a protected route: the app's own guard (App.tsx) signs the visitor in.
  return (
    <Layout.Content>
      <Stack alignItems="center" justifyContent="center" spacing={2} sx={{ minHeight: "100vh" }}>
        <Typography variant="h4">You are signed out</Typography>
        <Button variant="contained" onClick={() => window.location.assign("/my-notes")}>
          Sign in
        </Button>
      </Stack>
    </Layout.Content>
  );
}
