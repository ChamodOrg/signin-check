// In-process note store. Notes are lost on restart (requirement P2).
isolated class NoteStore {
    private final Note[] notes = [];

    isolated function add(Note note) {
        lock {
            self.notes.push(note.clone());
        }
    }

    isolated function all() returns Note[] {
        lock {
            return self.notes.clone();
        }
    }
}

final NoteStore noteStore = new;
