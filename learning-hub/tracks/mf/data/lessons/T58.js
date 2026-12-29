// T58: Source and change management
D.lessons.T58 = {
  "title": "Source and change management",
  "summary": "Change tools control who can change code, how it is built, and how it moves through environments to production.",
  "lead": "Change tools control who can change code, how it is built, and how it moves through environments to production.",
  "html": [
    "<h3>Why they exist</h3>\n",
    "<p>Production code must be traceable, tested, and reversible. Change management tools record who changed what and when, and make sure the code in production is exactly what was approved.</p>\n",
    "<h3>Tools</h3>\n",
    "<p><strong>Endevor</strong> (Broadcom) and <strong>ChangeMan ZMF</strong> are common source and change management products on z/OS. Others exist, and some sites now use Git-based flows with controlled promotion.</p>\n",
    "<h3>Common concepts</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Concept</th><th>Meaning</th></tr></thead><tbody><tr><td><strong>Environment / stage</strong></td><td>DEV, QA (test), UAT, PROD</td></tr><tr><td><strong>Element</strong></td><td>A source member under control (COBOL, copybook, JCL)</td></tr><tr><td><strong>Type</strong></td><td>The kind of element, which decides how it is built</td></tr><tr><td><strong>Signout</strong></td><td>You check out an element so no one else changes it</td></tr><tr><td><strong>Generate</strong></td><td>Compile and link using a standard process</td></tr><tr><td><strong>Move / promote</strong></td><td>Send the approved version to the next stage</td></tr><tr><td><strong>Back out</strong></td><td>Return to the previous version if a change fails</td></tr><tr><td><strong>Impact analysis</strong></td><td>Find every program that uses a changed copybook</td></tr></tbody></table></div>\n",
    "<h3>Typical change flow</h3>\n",
    "<ol><li>A change request (ticket) is approved.</li><li>You <strong>sign out</strong> the program in DEV, edit and generate it, then test.</li><li>The change moves to QA or UAT with other related items.</li><li>After approval, the change is moved to PROD in a scheduled window.</li><li>If a problem occurs, you <strong>back out</strong> to the earlier version.</li></ol>\n",
    "<h3>Good practice</h3>\n",
    "<p>Always change copybooks with an impact analysis, record test evidence, keep changes small and describe them clearly in the ticket.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you make sure the right version of a program goes to production?\" Describe stages, controlled promotion and audit trails.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Draw a flow chart of a change from ticket to production, noting where testing and approval occur and where back-out is possible.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T58 = [
  ["What is a signout?", "Locking a source element for your changes so no one else changes it at the same time."],
  ["What is a back-out?", "Returning to the previous version after a failed change."],
  ["Why do impact analysis for copybook changes?", "To find every program that uses the copybook and needs recompiling and testing."]
];
