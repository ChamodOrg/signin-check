Feature: F2 Admin note review

  @story-F2.1 @story-F2.2
  Rule: An admin sees every note from every user in one list, newest first, with its author and creation time

    Scenario: Notes from two members appear together
      Given Maya the member has saved the note "Ask IT about the charger"
      And Ana the member has saved the note "Review the onboarding checklist" after Maya's
      When Ravi the admin opens the all-notes list
      Then the list includes both notes
      And "Review the onboarding checklist" is listed above "Ask IT about the charger"
      And each of the two notes shows its author and when it was created

  @story-F2.3
  Rule: Only an admin may open the all-notes list

    @negative
    Scenario: A member cannot read all notes
      Given Maya the member is signed in
      When Maya tries to open the all-notes list
      Then no notes from other users are shown to Maya

    @negative
    Scenario: Someone who is not signed in cannot read all notes
      Given Dan has not signed in
      When Dan tries to open the all-notes list
      Then no notes are shown to Dan

  @story-F2.1
  Rule: An admin is read-only on other users' notes

    @negative
    Scenario: An admin cannot change another user's note
      Given Maya the member has saved the note "Ask IT about the charger"
      When Ravi the admin looks at that note in the all-notes list
      Then no way to edit or delete it is offered
      And the note still reads "Ask IT about the charger"
