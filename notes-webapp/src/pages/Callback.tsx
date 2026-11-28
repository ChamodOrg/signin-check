import { useEffect, useRef, useState, type ReactElement } from "react";
import { Alert, CircularProgress, Stack } from "@wso2/oxygen-ui";
import { handleCallback } from "../authz/session";

// The redirect lands here. handleCallback() dispatches the redirect and silent
// legs; it runs once (StrictMode mounts twice in dev) and then goes home.
export function CallbackPage(): ReactElement {
  const started = useRef(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    handleCallback()
      .then(() => window.location.replace("/"))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Sign-in failed"));
  }, []);

  if (error) return <Alert severity="error">Sign-in failed: {error}</Alert>;
  return (
    <Stack alignItems="center" justifyContent="center" sx={{ minHeight: "100vh" }}>
      <CircularProgress />
    </Stack>
  );
}
