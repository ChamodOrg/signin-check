import { useEffect, useState, type ReactElement } from "react";
import { Card, CardContent, PageContent, PageTitle, Stack, TextField } from "@wso2/oxygen-ui";
import { useAuthz, useHeldRoles } from "../authz/gates";
import { currentUser } from "../authz/session";

export function AccountPage(): ReactElement {
  const { username } = useAuthz();
  const roles = useHeldRoles();
  const [email, setEmail] = useState("");

  useEffect(() => {
    let live = true;
    void currentUser().then((user) => {
      const value = user?.profile?.email;
      if (live && typeof value === "string") setEmail(value);
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Account</PageTitle.Header>
      </PageTitle>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <TextField label="Name" value={username} slotProps={{ input: { readOnly: true } }} />
            <TextField label="Email" value={email} slotProps={{ input: { readOnly: true } }} />
            <TextField
              label="Role"
              value={roles.join(", ")}
              slotProps={{ input: { readOnly: true } }}
            />
          </Stack>
        </CardContent>
      </Card>
    </PageContent>
  );
}
