import { useState, type ReactNode } from "react";
import {
  Alert, AppShell, Button, EmptyState, Field, Form, Heading, Screen, Section, Stat, StatGroup,
  Table, ValidationSummary, defineApp, useCollection, useDisplayState, useRole, useToday,
} from "@wso2/prototype-kit";

interface Note { id: string; body: string; authorId: string; authorName: string; createdAt: string }

const notes: Note[] = [
  { id: "note.1", body: "Book the meeting room for Thursday's planning session.", authorId: "u-maya", authorName: "Maya Fernando", createdAt: "2026-01-12 09:15" },
  { id: "note.2", body: "Send the Q1 budget draft to finance before Friday.", authorId: "u-ravi", authorName: "Ravi Perera", createdAt: "2026-01-13 14:40" },
  { id: "note.3", body: "Ask IT about the replacement laptop charger.", authorId: "u-maya", authorName: "Maya Fernando", createdAt: "2026-01-14 11:05" },
  { id: "note.4", body: "Review the onboarding checklist with Ana.", authorId: "u-ana", authorName: "Ana Silva", createdAt: "2026-01-14 16:30" },
  { id: "note.5", body: "Pick up the printed handouts from reception.", authorId: "u-ana", authorName: "Ana Silva", createdAt: "2026-01-15 08:50" },
];

const members = { id: "u-maya", name: "Maya Fernando", email: "maya@acme.example" };
const admins = { id: "u-ravi", name: "Ravi Perera", email: "ravi@acme.example" };

function newestFirst(list: readonly Note[]): Note[] {
  return [...list].reverse().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function Shell({ children }: { children: ReactNode }) {
  const role = useRole();
  const user = role === "Admin" ? admins : members;
  return (
    <AppShell
      id="shell"
      user={{ name: user.name, email: user.email }}
      nav={[
        { id: "nav.my-notes", label: "My notes", to: "screen.my-notes" },
        { id: "nav.all-notes", label: "All notes", to: "screen.all-notes" },
      ]}
      account="screen.account"
      signOut="screen.signed-out"
    >
      {children}
    </AppShell>
  );
}

function MyNotes() {
  const role = useRole();
  const state = useDisplayState();
  const today = useToday();
  const all = useCollection<Note>("notes");
  const user = role === "Admin" ? admins : members;
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const mine = state === "state.empty" ? [] : newestFirst(all.items.filter((n) => n.authorId === user.id));
  return (
    <Shell>
      <Heading id="heading.my-notes" text="My notes" />
      {state === "state.failed" && (
        <Alert id="alert.load-failed" tone="error" title="Notes could not be loaded" text="Your notes are unavailable right now. Try again in a moment." />
      )}
      {saved && <Alert id="alert.saved" tone="success" text="Note saved." />}
      <StatGroup>
        <Stat id="stat.mine" label="My notes" value={String(mine.length)} hint="written by you" icon="FileText" />
      </StatGroup>
      <Section id="section.new-note" title="New note" subtitle="Write the text of your note.">
        <Form
          id="form.new-note"
          onSubmit={(values) => {
            const body = (values.body ?? "").trim();
            if (body === "") return;
            all.create({ body, authorId: user.id, authorName: user.name, createdAt: `${today} 12:00` });
            setText("");
            setSaved(true);
          }}
          actions={<Button id="btn.save-note" label="Save note" emphasis="primary" submit />}
        >
          {state === "state.validation-error" && (
            <ValidationSummary id="summary.new-note" issues={["A note cannot be empty."]} />
          )}
          <Field
            id="field.body"
            name="body"
            label="Note"
            type="textarea"
            required
            value={text}
            onChange={(v) => { setText(v); setSaved(false); }}
            error={state === "state.validation-error" ? "Write something before saving" : undefined}
          />
        </Form>
      </Section>
      <Section id="section.my-notes" title="Your notes" count={mine.length} subtitle="Newest first.">
        <Table
          id="table.my-notes"
          columns={["Note", "Created"]}
          rows={mine.map((n) => ({ id: `note.row.${n.id}`, cells: [n.body, n.createdAt] }))}
          empty={<EmptyState id="empty.my-notes" title="No notes yet" text="Notes you save appear here." />}
        />
      </Section>
    </Shell>
  );
}

function AllNotes() {
  const state = useDisplayState();
  const all = useCollection<Note>("notes");
  const everything = state === "state.empty" ? [] : newestFirst(all.items);
  return (
    <Shell>
      <Heading id="heading.all-notes" text="All notes" />
      {state === "state.failed" && (
        <Alert id="alert.all-failed" tone="error" title="Notes could not be loaded" text="The all-notes list is unavailable right now. Try again in a moment." />
      )}
      <StatGroup>
        <Stat id="stat.all" label="All notes" value={String(everything.length)} hint="from every user" icon="Users" />
      </StatGroup>
      <Section id="section.all-notes" title="Every note" count={everything.length} subtitle="Newest first. Read only.">
        <Table
          id="table.all-notes"
          columns={["Author", "Note", "Created"]}
          rows={everything.map((n) => ({ id: `note.all.${n.id}`, cells: [n.authorName, n.body, n.createdAt] }))}
          empty={<EmptyState id="empty.all-notes" title="No notes yet" text="Notes from any user appear here." />}
        />
      </Section>
    </Shell>
  );
}

function Account() {
  const role = useRole();
  const user = role === "Admin" ? admins : members;
  return (
    <Shell>
      <Heading id="heading.account" text="Account" />
      <Section id="section.account" title="Your details">
        <Field id="field.account-name" label="Name" value={user.name} />
        <Field id="field.account-email" label="Email" value={user.email} />
        <Field id="field.account-role" label="Role" value={role} />
      </Section>
    </Shell>
  );
}

function SignedOut() {
  return (
    <Screen>
      <Heading id="heading.signed-out" text="You are signed out" />
      <Button id="btn.sign-in" label="Sign in" emphasis="primary" to="screen.my-notes" />
    </Screen>
  );
}

export default defineApp({
  screens: {
    "screen.my-notes": MyNotes,
    "screen.all-notes": AllNotes,
    "screen.account": Account,
    "screen.signed-out": SignedOut,
  },
  data: { notes },
});
