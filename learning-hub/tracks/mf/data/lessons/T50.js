// T50: CEMT and CEDF
D.lessons.T50 = {
  "title": "CEMT and CEDF",
  "summary": "CEMT inspects and controls live resources; CEDF steps through a transaction one command at a time.",
  "lead": "CEMT inspects and controls live resources; CEDF steps through a transaction one command at a time.",
  "html": [
    "<h3>Master terminal commands</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Use</th></tr></thead><tbody><tr><td><code>CEMT INQUIRE PROGRAM(name)</code></td><td>Check a program's status and use count</td></tr><tr><td><code>CEMT INQUIRE TRANSACTION(xxxx)</code></td><td>Check a transaction's program and status</td></tr><tr><td><code>CEMT INQUIRE FILE(name)</code></td><td>Check whether a file is open and enabled</td></tr><tr><td><code>CEMT INQUIRE TASK</code></td><td>List running tasks</td></tr><tr><td><code>CEMT SET PROGRAM(name) NEWCOPY</code></td><td>Load a fresh copy after you relinked it</td></tr><tr><td><code>CEMT SET PROGRAM(name) PHASEIN</code></td><td>Phase in a new version gradually</td></tr><tr><td><code>CEMT SET FILE(name) CLOSED</code> / <code>OPEN</code></td><td>Close or open a file (for example, before a batch job)</td></tr><tr><td><code>CEMT SET TASK(n) PURGE</code></td><td>End a task; <code>FORCEPURGE</code> if it will not stop</td></tr></tbody></table></div>\n",
    "<p>Type <code>CEMT I TA</code> for a short form. Many commands can be abbreviated, and a plus sign expands a line.</p>\n",
    "<h3>The most common developer workflow</h3>\n",
    "<ol><li>Compile and link your program into the load library that CICS uses.</li><li>Run <code>CEMT SET PROGRAM(yourpgm) NEWCOPY</code> so CICS uses the new version.</li><li>Run the transaction and test.</li></ol>\n",
    "<h3>CEDF: the execution diagnostic facility</h3>\n",
    "<p>Type <code>CEDF</code> on a terminal to turn it on, then run your transaction on the same terminal. EDF stops <strong>before and after each <code>EXEC CICS</code> command</strong> and shows the command, its arguments and its response. Press Enter to continue, and use the keys listed on the screen to look at working storage, change values, or stop. Switch it off with <code>CEDF,OFF</code>.</p>\n",
    "<h3>Other useful transactions</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Transaction</th><th>Purpose</th></tr></thead><tbody><tr><td><code>CESN</code></td><td>Sign on</td></tr><tr><td><code>CESF LOGOFF</code></td><td>Sign off</td></tr><tr><td><code>CECI</code></td><td>Run EXEC CICS commands interactively</td></tr><tr><td><code>CEDA</code></td><td>Define and install resources</td></tr><tr><td><code>CEBR</code></td><td>Browse temporary storage queues</td></tr></tbody></table></div>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Closing a file with <code>CEMT</code> while tasks are using it makes them wait or fail, so check <code>INQUIRE TASK</code> first.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you get a new program version into CICS?\" (<code>NEWCOPY</code>/<code>PHASEIN</code>) and \"How do you debug a CICS program interactively?\" (<code>CEDF</code>).</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Change a program, relink it, run <code>NEWCOPY</code>, and then step through the transaction with <code>CEDF</code>, watching the <code>RESP</code> values.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T50 = [
  ["Which command loads a new copy of a program?", "<code>CEMT SET PROGRAM(name) NEWCOPY</code> (or <code>PHASEIN</code>)."],
  ["What does CEDF do?", "Steps through a transaction showing each EXEC CICS command and its response."],
  ["Which transaction signs you on?", "<code>CESN</code>."]
];
