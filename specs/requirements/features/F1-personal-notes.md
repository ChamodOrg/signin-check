# Personal notes

## Purpose

A signed-in user creates notes and reads their own notes.

## User Stories

- F1.1 As a member, I create a note by writing its text.
- F1.2 As a member, I see my own notes in one list, newest first.
- F1.3 As an admin, I create notes and see my own notes the same way a member does.

## Decisions

- A note is its body text only; it has no title.
- A member's list shows only notes they wrote; other members' notes are never shown to them.
- Each note shows when it was created.

## Out of Scope

- Editing or deleting a note.
- Sharing a note with another member.

