import ballerina/time;

// In-process note store. Notes are lost on restart (requirement P2).
isolated class NoteStore {
    private final Note[] notes = [];
    private int lastId = 0;

    isolated function add(Note note) {
        lock {
            self.notes.push(note.clone());
        }
    }

    // Creates a note owned by `ownerId` (stored as the note's authorId).
    isolated function create(string ownerId, string authorName, string body) returns Note {
        lock {
            self.lastId += 1;
            Note note = {
                id: self.lastId.toString(),
                body: body,
                authorId: ownerId,
                authorName: authorName,
                createdAt: time:utcToString(time:utcNow())
            };
            self.notes.push(note.clone());
            return note.clone();
        }
    }

    isolated function all() returns Note[] {
        lock {
            return self.notes.clone();
        }
    }

    // One page of every note from every user, newest first, and the total.
    isolated function pageAll(int 'limit, int offset) returns [Note[], int] {
        lock {
            Note[] newest = [];
            int index = self.notes.length() - 1;
            while index >= 0 {
                newest.push(self.notes[index].clone());
                index -= 1;
            }
            int total = newest.length();
            int startAt = offset > total ? total : offset;
            int endAt = startAt + 'limit > total ? total : startAt + 'limit;
            return [newest.slice(startAt, endAt).clone(), total];
        }
    }

    // One page of the owner's notes, newest first, and the owner's total.
    isolated function pageByOwner(string ownerId, int 'limit, int offset) returns [Note[], int] {
        lock {
            Note[] mine = [];
            int index = self.notes.length() - 1;
            while index >= 0 {
                Note current = self.notes[index];
                if current.authorId == ownerId {
                    mine.push(current.clone());
                }
                index -= 1;
            }
            int total = mine.length();
            int startAt = offset > total ? total : offset;
            int endAt = startAt + 'limit > total ? total : startAt + 'limit;
            return [mine.slice(startAt, endAt).clone(), total];
        }
    }
}

final NoteStore noteStore = new;
