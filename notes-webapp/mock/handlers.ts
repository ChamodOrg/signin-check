import { http, HttpResponse } from "msw";
import type { components } from "../src/generated/notes-api";

type Note = components["schemas"]["Note"];

// The caller this mock speaks for. State lives in the page: any full page load
// re-runs this module and restores the seed rows; only in-app navigation
// carries a change forward.
export const mockCaller = {
  userId: "mock-user-maya",
  username: "Maya Fernando",
};

// Seed rows are the prototype's records mapped onto the schema; some belong to
// other authors so /me/notes and /notes differ.
let notes: Note[] = [
  { id: "note-1", body: "Book the meeting room for Thursday's planning session.", authorId: mockCaller.userId, authorName: "Maya Fernando", createdAt: "2026-01-12T09:15:00Z" },
  { id: "note-2", body: "Send the Q1 budget draft to finance before Friday.", authorId: "mock-user-ravi", authorName: "Ravi Perera", createdAt: "2026-01-13T14:40:00Z" },
  { id: "note-3", body: "Ask IT about the replacement laptop charger.", authorId: mockCaller.userId, authorName: "Maya Fernando", createdAt: "2026-01-14T11:05:00Z" },
  { id: "note-4", body: "Review the onboarding checklist with Ana.", authorId: "mock-user-ana", authorName: "Ana Silva", createdAt: "2026-01-14T16:30:00Z" },
  { id: "note-5", body: "Pick up the printed handouts from reception.", authorId: "mock-user-ana", authorName: "Ana Silva", createdAt: "2026-01-15T08:50:00Z" },
];

function page(list: Note[], url: URL) {
  const limit = Number(url.searchParams.get("limit") ?? 20);
  const offset = Number(url.searchParams.get("offset") ?? 0);
  const sorted = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { count: sorted.length, next: offset + limit < sorted.length ? `?offset=${offset + limit}&limit=${limit}` : null, previous: null, data: sorted.slice(offset, offset + limit) };
}

export const handlers = [
  http.get("/api/me/notes", ({ request }) =>
    HttpResponse.json(page(notes.filter((n) => n.authorId === mockCaller.userId), new URL(request.url))),
  ),
  http.post("/api/me/notes", async ({ request }) => {
    const input = (await request.json()) as { body?: string };
    if (!input?.body || input.body.trim() === "") {
      return HttpResponse.json({ code: 400, message: "The note body is empty" }, { status: 400 });
    }
    const created: Note = {
      id: `note-${notes.length + 1}`,
      body: input.body,
      authorId: mockCaller.userId,
      authorName: mockCaller.username,
      createdAt: new Date().toISOString(),
    };
    notes = [...notes, created];
    return HttpResponse.json(created, { status: 201 });
  }),
  http.get("/api/notes", ({ request }) => HttpResponse.json(page(notes, new URL(request.url)))),
];
