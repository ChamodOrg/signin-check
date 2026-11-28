# Domain model

The notes app holds one record type, the note. Users and roles live in the identity provider, so the app keeps only each note's author reference. Notes are held in memory by the backend service.

```mermaid
erDiagram
    USER ||--o{ NOTE : writes
    USER {
        string id "identity provider subject"
        string name
        string role "Member or Admin"
    }
    NOTE {
        string id
        string body
        string authorId
        string authorName
        datetime createdAt
    }
```

`User` is owned by the identity provider; the service stores `authorId` and `authorName` on each note when it is created.