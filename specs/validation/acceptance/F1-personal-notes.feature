Feature: F1 Personal notes

  @story-F1.1
  Rule: A signed-in user can create a note from its text

    Scenario: Maya saves a note
      Given Maya the member is signed in and has no notes
      When Maya saves a note with the text "Ask IT about the replacement laptop charger"
      Then Maya's list has exactly one note
      And that note reads "Ask IT about the replacement laptop charger"

    @negative
    Scenario: A blank note is not saved
      Given Maya the member is signed in and has no notes
      When Maya tries to save a note with no text
      Then Maya's list still has no notes

    @negative
    Scenario: Someone who is not signed in cannot create a note
      Given Dan has not signed in
      When Dan tries to create a note with the text "Hello"
      Then no note is created

  @story-F1.2
  Rule: A member sees their own notes in one list, newest first, each with its creation time

    Scenario: Newest note is on top
      Given Maya the member is signed in and has no notes
      And Maya saved the note "First thought" and then the note "Second thought"
      When Maya opens her notes
      Then "Second thought" is listed above "First thought"
      And each note shows when it was created

  @story-F1.2
  Rule: Only a note's own author sees it in their own list

    @negative
    Scenario: Another member's note is not shown
      Given Maya the member is signed in and has no notes
      And Ana the member has saved the note "Pick up the printed handouts"
      When Maya opens her notes
      Then Maya's list has no notes

  @story-F1.3
  Rule: An admin creates and reads their own notes the same way a member does

    Scenario: Ravi saves and sees his own note
      Given Ravi the admin is signed in and has no notes of his own
      When Ravi saves a note with the text "Send the Q1 budget draft to finance"
      Then Ravi's own notes list has exactly one note
      And that note reads "Send the Q1 budget draft to finance"
