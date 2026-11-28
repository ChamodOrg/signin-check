import { useCallback, useEffect, useState, type ReactElement } from "react";
import {
  Alert,
  AlertTitle,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  ListingTable,
  PageContent,
  PageTitle,
  Stack,
  Typography,
} from "@wso2/oxygen-ui";
import { notesApi } from "../api";
import type { components } from "../generated/notes-api";

type Note = components["schemas"]["Note"];

const PAGE_SIZE = 50;

function formatCreated(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

export function AllNotesPage(): ReactElement {
  const [notes, setNotes] = useState<Note[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const load = useCallback(async (offset: number) => {
    setLoadFailed(false);
    try {
      const { data, error } = await notesApi.GET("/notes", {
        params: { query: { limit: PAGE_SIZE, offset } },
      });
      if (error || !data) {
        setLoadFailed(true);
      } else {
        setNotes((prev) => (offset === 0 ? data.data : [...prev, ...data.data]));
        setTotal(data.count);
        setHasMore(offset + data.data.length < data.count);
      }
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    void load(0);
  }, [load]);

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>All notes</PageTitle.Header>
      </PageTitle>
      <Stack spacing={3}>
        {loadFailed && (
          <Alert severity="error">
            <AlertTitle>Notes could not be loaded</AlertTitle>
            The all-notes list is unavailable right now. Try again in a moment.
          </Alert>
        )}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="overline">All notes</Typography>
                <Typography variant="h4">{total}</Typography>
                <Typography variant="caption" color="text.secondary">
                  from every user
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h6">Every note</Typography>
          <Chip size="small" label={total} />
          <Typography variant="body2" color="text.secondary">
            Newest first. Read only.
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
                  <ListingTable.Cell>Author</ListingTable.Cell>
                  <ListingTable.Cell>Note</ListingTable.Cell>
                  <ListingTable.Cell>Created</ListingTable.Cell>
                </ListingTable.Row>
              </ListingTable.Head>
              <ListingTable.Body>
                {notes.length === 0 ? (
                  <ListingTable.Row>
                    <ListingTable.Cell colSpan={3}>
                      <ListingTable.EmptyState
                        title="No notes yet"
                        description="Notes from any user appear here."
                      />
                    </ListingTable.Cell>
                  </ListingTable.Row>
                ) : (
                  notes.map((n) => (
                    <ListingTable.Row key={n.id}>
                      <ListingTable.Cell>{n.authorName}</ListingTable.Cell>
                      <ListingTable.Cell>{n.body}</ListingTable.Cell>
                      <ListingTable.Cell>{formatCreated(n.createdAt)}</ListingTable.Cell>
                    </ListingTable.Row>
                  ))
                )}
              </ListingTable.Body>
            </ListingTable>
          </ListingTable.Container>
        )}

        {hasMore && (
          <Stack direction="row" justifyContent="center">
            <Button
              variant="outlined"
              disabled={loadingMore}
              onClick={() => {
                setLoadingMore(true);
                void load(notes.length);
              }}
            >
              Load more
            </Button>
          </Stack>
        )}
      </Stack>
    </PageContent>
  );
}
