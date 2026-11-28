# Technical decisions

- \[architecture\] The backend keeps notes in a process-memory list and no database, as P2 requires. *assumed* (all)
- \[notes-api\] The author's display name is taken from the signed gateway assertion when a note is created and stored on the note. *assumed* (F1, F2)
- \[notes-api\] The all-notes list returns 50 notes per page. *assumed* (F2)
- \[security\] Admins hold both the own-notes and the all-notes handles, so the admin's own notes screen and the all-notes screen each load their own operation. *assumed* (F1, F2)