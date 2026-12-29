// T47: Response handling and the EIB
D.lessons.T47 = {
  "title": "Response handling and the EIB",
  "summary": "Check the response of every CICS command, and know the fields CICS fills in for you in the EXEC Interface Block.",
  "lead": "Check the response of every CICS command, and know the fields CICS fills in for you in the EXEC Interface Block.",
  "html": [
    "<h3>RESP and RESP2</h3>\n",
    "<p>Adding <code>RESP(WS-RESP)</code> to a command stops CICS from abending when something goes wrong, and returns a code you test with <code>DFHRESP</code>:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Condition</th><th>Typical cause</th></tr></thead><tbody><tr><td><code>NORMAL</code></td><td>Success</td></tr><tr><td><code>NOTFND</code></td><td>Record not found</td></tr><tr><td><code>DUPREC</code></td><td>Duplicate record on write</td></tr><tr><td><code>DUPKEY</code></td><td>Duplicate key</td></tr><tr><td><code>ENDFILE</code></td><td>End of browse</td></tr><tr><td><code>MAPFAIL</code></td><td>Screen returned with no data</td></tr><tr><td><code>PGMIDERR</code></td><td>Program not defined or cannot be loaded</td></tr><tr><td><code>INVREQ</code></td><td>Invalid request</td></tr><tr><td><code>LENGERR</code></td><td>Length mismatch</td></tr><tr><td><code>NOTAUTH</code></td><td>Not authorised</td></tr></tbody></table></div>\n",
    "<p><code>RESP2</code> gives more detail for some conditions.</p>\n",
    "<h3>Why not just let it abend?</h3>\n",
    "<p>If you do not check a condition, CICS raises an abend such as <code>AEI9</code> for <code>MAPFAIL</code> or <code>AEI0</code> for <code>PGMIDERR</code>. These are noisy for users and hard for support to read, so applications handle expected conditions themselves.</p>\n",
    "<h3>The EIB</h3>\n",
    "<p>The <strong>EXEC Interface Block</strong> is a read-only area CICS provides to every program, with fields such as:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Field</th><th>Content</th></tr></thead><tbody><tr><td><code>EIBTRNID</code></td><td>The transaction ID</td></tr><tr><td><code>EIBTRMID</code></td><td>The terminal ID</td></tr><tr><td><code>EIBAID</code></td><td>The key the user pressed (Enter, PF3, Clear...)</td></tr><tr><td><code>EIBCALEN</code></td><td>Length of the COMMAREA passed in</td></tr><tr><td><code>EIBDATE</code>, <code>EIBTIME</code></td><td>Date and time the task started</td></tr><tr><td><code>EIBRESP</code>, <code>EIBRESP2</code></td><td>Response codes of the last command</td></tr><tr><td><code>EIBCPOSN</code></td><td>Cursor position</td></tr></tbody></table></div>\n",
    "<h3>Older style</h3>\n",
    "<p><code>HANDLE CONDITION</code>, <code>HANDLE AID</code> and <code>IGNORE CONDITION</code> use branches (<code>GO TO</code>) and are global to the program, so they are easy to misuse. Modern code uses <code>RESP</code>.</p>\n",
    "<h3>Worked example: RESP outcomes for one READ</h3>\n",
    "<p><code>EXEC CICS READ FILE('CUSTFILE') ... RESP(WS-RESP)</code> can return:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Situation</th><th><code>WS-RESP</code> equals</th><th>Suggested action</th></tr></thead><tbody><tr><td>Key exists</td><td><code>DFHRESP(NORMAL)</code></td><td>Process the record</td></tr><tr><td>Key does not exist</td><td><code>DFHRESP(NOTFND)</code></td><td>Show \"customer not found\"</td></tr><tr><td>File exists in the region but is closed</td><td><code>DFHRESP(NOTOPEN)</code></td><td>Show \"service unavailable\"; alert support</td></tr><tr><td>File name is not defined in the region</td><td><code>DFHRESP(FILENOTFOUND)</code></td><td>Check the file name and region definitions</td></tr><tr><td>Area to receive the record is the wrong length</td><td><code>DFHRESP(LENGERR)</code></td><td>Check the record layout against the file</td></tr></tbody></table></div>\n",
    "<p>Treat <code>NOTFND</code> as a normal business outcome and the rest as problems for support.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> <code>RESP</code> only covers the command it is on. Testing <code>EIBRESP</code> later can give the code of a different command.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you handle a record-not-found condition?\" and \"What is EIBAID?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Take your earlier file program and add <code>RESP</code> to every command, with a paragraph that translates each result into a user-friendly message.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T47 = [
  ["Which condition is raised when a record is not found?", "<code>NOTFND</code>."],
  ["Why prefer RESP to HANDLE CONDITION?", "It handles each command explicitly and avoids global branching."],
  ["What does EIBAID contain?", "The attention key the user pressed."]
];
