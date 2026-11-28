# Notes

## Problem Statement

People want a simple place to jot down notes that only they can see, while an administrator needs to be able to oversee what has been written.

## Solution

A small notes app: users sign in, members create and read their own notes, and admins can read every note. Notes are held in memory only. It is delivered as one web app and one backend service.

## Actors

- Member: signs in, creates notes and reads their own notes.
- Admin: signs in and reads every note written by any user.

## Features

- F1 [Personal notes](features/F1-personal-notes.md)
- F2 [Admin note review](features/F2-admin-note-review.md)

## Product-wide

See [Product-wide](product-wide.md).

## Out of Scope

- A database or any persistent storage of notes.
- Editing or deleting notes. *assumed*
- Sharing notes between members. *assumed*
- Mobile apps.

## Open Questions

1. Can an admin also create notes of their own, as a member can? *assumed* yes — see F1.

