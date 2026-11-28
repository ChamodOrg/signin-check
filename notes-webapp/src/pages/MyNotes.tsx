import { useCallback, useEffect, useState, type FormEvent, type ReactElement } from "react";
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Form,
  ListingTable,
  PageContent,
  PageTitle,
  Stack,
  TextField,
  Typography,
} from "@wso2/oxygen-ui";
import { notesApi } from "../api";
import type { components } from "../generated/notes-api";
import { Can } from "../authz/gates";

type Note = components["schemas"]["Note"];

function formatCreated(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

export function MyNotesPage(): ReactElement {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [text, setText] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const load = useCallback(async () => {
    setLoadFailed(false);
    try {
      const { data, error } = await notesApi.GET("/me/notes", {});
      if (error || !data) {
        setLoadFailed(true);
      } else {
        setNotes(data.data);
      }
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const body = text.trim();
    setSaved(false);
    setSaveFailed(false);
    if (body === "") {
      setFieldError("Write something before saving");
      return;
    }
    setFieldError(null);
    setSaving(true);
    try {
      const { error, response } = await notesApi.POST("/me/notes", { body: { body } });
      if (error) {
        if (response.status === 400) setFieldError("Write something before saving");
        else setSaveFailed(true);
      } else {
        setText("");
        setSaved(true);
        await load();
      }
    } catch {
      setSaveFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>My notes</PageTitle.Header>
      </PageTitle>
      <Stack spacing={3}>
        {loadFailed && (
          <Alert severity="error">
            <AlertTitle>Notes could not be loaded</AlertTitle>
            Your notes are unavailable right now. Try again in a moment.
          </Alert>
        )}
        {saved && <Alert severity="success">Note saved.</Alert>}
        {saveFailed && <Alert severity="error">The note could not be saved. Try again in a moment.</Alert>}

        <Can op="POST /me/notes">
          <Card variant="outlined">
            <CardContent>
              <Box component="form" onSubmit={onSubmit} noValidate>
                <Form.Section>
                  <Form.Header>New note</Form.Header>
                  <Form.Subheader>Write the text of your note.</Form.Subheader>
                  <Form.Stack spacing={2}>
                    {fieldError && (
                      <Alert severity="error">A note cannot be empty.</Alert>
                    )}
                    <TextField
                      label="Note"
                      multiline
                      minRows={3}
                      required
                      value={text}
                      onChange={(ev) => {
                        setText(ev.target.value);
                        setSaved(false);
                      }}
                      error={fieldError !== null}
                      helperText={fieldError ?? undefined}
                    />
                    <Stack direction="row" justifyContent="flex-end" spacing={2}>
                      <Button type="submit" variant="contained" disabled={saving}>
                        Save note
                      </Button>
                    </Stack>
                  </Form.Stack>
                </Form.Section>
              </Box>
            </CardContent>
          </Card>
        </Can>

        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h6">Your notes</Typography>
          <Chip size="small" label={notes.length} />
          <Typography variant="body2" color="text.secondary">
            Newest first.
          </Typography>
        </Stack>

        {loading ? (
          <Stack alignItems="center" p={4}>
            <CircularProgress aria-label="Loading notes" />
          </Stack>
        ) : (
          <ListingTable.Container>
            <ListingTable>
              <ListingTable.Head>
                <ListingTable.Row>
                  <ListingTable.Cell>Note</ListingTable.Cell>
                  <ListingTable.Cell>Created</ListingTable.Cell>
                </ListingTable.Row>
              </ListingTable.Head>
              <ListingTable.Body>
                {notes.length === 0 ? (
                  <ListingTable.Row>
                    <ListingTable.Cell colSpan={2}>
                      <ListingTable.EmptyState
                        title="No notes yet"
                        description="Notes you save appear here."
                      />
                    </ListingTable.Cell>
                  </ListingTable.Row>
                ) : (
                  notes.map((n) => (
                    <ListingTable.Row key={n.id}>
                      <ListingTable.Cell>{n.body}</ListingTable.Cell>
                      <ListingTable.Cell>{formatCreated(n.createdAt)}</ListingTable.Cell>
                    </ListingTable.Row>
                  ))
                )}
              </ListingTable.Body>
            </ListingTable>
          </ListingTable.Container>
        )}
      </Stack>
    </PageContent>
  );
}
