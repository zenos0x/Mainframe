// T45: Pseudo-conversational design
D.lessons.T45 = {
  "title": "Pseudo-conversational design",
  "summary": "Pseudo-conversational programs end after each screen and are restarted by the next keypress, so no task or memory is held while the user thinks.",
  "lead": "Pseudo-conversational programs end after each screen and are restarted by the next keypress, so no task or memory is held while the user thinks.",
  "html": [
    "<h3>Conversational versus pseudo-conversational</h3>\n",
    "<p>A <strong>conversational</strong> program waits at the terminal for the user, holding a task and its storage (and often locks) the whole time. With thousands of users, that is wasteful. A <strong>pseudo-conversational</strong> program sends a screen, <strong>ends the task</strong>, and tells CICS which transaction to start when the user next presses a key.</p>\n",
    "<h3>Pattern</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"k\">WORKING-STORAGE</span> <span class=\"k\">SECTION</span>.\n       <span class=\"n\">01</span>  WS-COMM.\n           <span class=\"n\">05</span>  WS-STATE        <span class=\"k\">PIC</span> X.\n           <span class=\"n\">05</span>  WS-CUST-ID      <span class=\"k\">PIC</span> X(<span class=\"n\">6</span>).\n       <span class=\"k\">LINKAGE</span> <span class=\"k\">SECTION</span>.\n       <span class=\"n\">01</span>  DFHCOMMAREA         <span class=\"k\">PIC</span> X(<span class=\"n\">7</span>).\n       <span class=\"k\">PROCEDURE</span> <span class=\"k\">DIVISION</span>.\n           <span class=\"k\">IF</span> EIBCALEN = <span class=\"n\">0</span>\n              <span class=\"k\">PERFORM</span> 1000-FIRST-TIME\n           <span class=\"k\">ELSE</span>\n              <span class=\"k\">MOVE</span> DFHCOMMAREA <span class=\"k\">TO</span> WS-COMM\n              <span class=\"k\">PERFORM</span> 2000-PROCESS-INPUT\n           <span class=\"k\">END-IF</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> <span class=\"k\">RETURN</span> TRANSID(<span class=\"s\">'CUST'</span>)\n                     COMMAREA(WS-COMM)\n                     LENGTH(LENGTH OF WS-COMM)\n           <span class=\"k\">END-EXEC</span>.</code></pre></figure>\n",
    "<ul><li>On first entry, <code>EIBCALEN</code> (the length of the communication area) is <strong>zero</strong>, so you send the empty screen.</li><li>On later entries, the <strong>COMMAREA</strong> carries state from the previous run: which screen the user is on, keys, filters.</li><li><code>EXEC CICS RETURN TRANSID(...) COMMAREA(...)</code> ends the task and says \"start <code>CUST</code> again next time, with this data\".</li><li><code>EXEC CICS RETURN</code> with no <code>TRANSID</code> ends the conversation completely, for example when the user presses PF3.</li></ul>\n",
    "<h3>What you must plan for</h3>\n",
    "<ul><li><strong>State</strong> must be stored somewhere: the COMMAREA, a TS queue, or a database.</li><li>Another user may change the data between screens, so re-read before updating.</li><li>Use <code>EIBAID</code> to react to PF keys.</li></ul>\n",
    "<h3>Modern alternative</h3>\n",
    "<p><strong>Channels and containers</strong> pass larger and more structured data than the 32,767-byte COMMAREA limit.</p>\n",
    "<h3>Worked example: three interactions, one transaction</h3>\n",
    "<p>Transaction <code>CUST</code> shows a customer inquiry screen:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Interaction</th><th>What the user does</th><th>EIBCALEN</th><th>What the program does</th></tr></thead><tbody><tr><td>1</td><td>Types <code>CUST</code> and presses Enter</td><td>0</td><td>Sends the empty map, then <code>RETURN TRANSID('CUST') COMMAREA(state)</code></td></tr><tr><td>2</td><td>Types <code>101</code> and presses Enter</td><td>greater than 0</td><td>Receives the map, reads customer 101, sends the detail map, returns with the new state</td></tr><tr><td>3</td><td>Presses PF3</td><td>greater than 0</td><td><code>EIBAID</code> shows PF3, so the program sends a goodbye message and issues <code>RETURN</code> <strong>without</strong> <code>TRANSID</code></td></tr></tbody></table></div>\n",
    "<p>Between interactions there is <strong>no task running</strong> and no program in memory for this user. Everything the program needs to continue is in the COMMAREA, which is why it must be passed back every time.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Forgetting to pass the COMMAREA back on <code>RETURN</code> leaves the next entry thinking it is the first time (<code>EIBCALEN = 0</code>).</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is pseudo-conversational programming and why use it?\" This is among the most asked CICS questions, so prepare a complete answer including COMMAREA and EIBCALEN.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Build a two-screen transaction: an inquiry screen, then a detail screen, passing the chosen key in the COMMAREA, with PF3 to end.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T45 = [
  ["Why use pseudo-conversational design?", "It frees the task and resources while the user thinks, so many more users can be supported."],
  ["What does <code>EIBCALEN = 0</code> mean?", "No COMMAREA was passed: this is the first entry of the transaction."],
  ["How do you end the conversation?", "<code>EXEC CICS RETURN</code> without <code>TRANSID</code>."]
];
