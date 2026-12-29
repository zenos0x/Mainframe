// T49: Syncpoints and abends
D.lessons.T49 = {
  "title": "Syncpoints and abends",
  "summary": "CICS treats a task's changes as a unit of work and commits or backs them out together; abends are caught or analysed with a few standard tools.",
  "lead": "CICS treats a task's changes as a unit of work and commits or backs them out together; abends are caught or analysed with a few standard tools.",
  "html": [
    "<h3>Units of work</h3>\n",
    "<p>A <strong>unit of work (UOW)</strong> covers the recoverable changes to files, Db2 tables and queues since the last syncpoint. It ends at:</p>\n",
    "<ul><li>an explicit <code>EXEC CICS SYNCPOINT</code> (commit);</li><li><code>EXEC CICS SYNCPOINT ROLLBACK</code> (back out);</li><li>the end of the task (<code>RETURN</code>), which commits; or</li><li>an abend, which backs out uncommitted changes.</li></ul>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> SYNCPOINT <span class=\"k\">END-EXEC</span>\n<span class=\"c\">      ...</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> SYNCPOINT ROLLBACK <span class=\"k\">END-EXEC</span></code></pre></figure>\n",
    "<p>In CICS use these instead of an SQL <code>COMMIT</code>.</p>\n",
    "<h3>Trapping an abend</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> HANDLE ABEND LABEL(9900-ABEND-ROUTINE) <span class=\"k\">END-EXEC</span>\n<span class=\"c\">      ...</span>\n       9900-ABEND-ROUTINE.\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> SYNCPOINT ROLLBACK <span class=\"k\">END-EXEC</span>\n           <span class=\"k\">MOVE</span> <span class=\"s\">'SYSTEM ERROR - CONTACT SUPPORT'</span> <span class=\"k\">TO</span> MSGO\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> SEND MAP(<span class=\"s\">'CUSTMAP'</span>) MAPSET(<span class=\"s\">'MAPSET1'</span>)\n                     <span class=\"k\">FROM</span>(CUSTMAPO) ERASE\n           <span class=\"k\">END-EXEC</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> <span class=\"k\">RETURN</span> <span class=\"k\">END-EXEC</span>.</code></pre></figure>\n",
    "<p>You can raise your own with <code>EXEC CICS ABEND ABCODE('CU01')</code>.</p>\n",
    "<h3>Common abend codes</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Code</th><th>Meaning</th></tr></thead><tbody><tr><td><code>ASRA</code></td><td>Program check: a hardware-type error such as a data exception or bad address (like S0C7 or S0C4 in batch)</td></tr><tr><td><code>ASRB</code></td><td>An operating system abend occurred in the task</td></tr><tr><td><code>AICA</code></td><td>Runaway task: a program looped too long without giving control back</td></tr><tr><td><code>AEI0</code></td><td><code>PGMIDERR</code>: program not found or not enabled</td></tr><tr><td><code>AEI9</code></td><td><code>MAPFAIL</code> not handled</td></tr><tr><td><code>APCT</code></td><td>Program or transaction definition problem</td></tr></tbody></table></div>\n",
    "<h3>Reading the evidence</h3>\n",
    "<p>CICS writes a message and often a <strong>transaction dump</strong>. Look at the abend code, the transaction, the program, and the offset; then find the failing statement in the compile listing as in the batch abend topic.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> A <code>SYNCPOINT</code> also releases locks and, in Db2 programs, ends the unit of work, so place it deliberately and not in the middle of a business transaction.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is a syncpoint?\" and \"What does ASRA mean and how would you investigate it?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Deliberately cause <code>ASRA</code> (move invalid data to a packed field and add to it) and a <code>PGMIDERR</code> (link to a program that is not defined), and record how each appears.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T49 = [
  ["What does ASRA mean?", "A program check, such as a data exception or invalid address, in a CICS task."],
  ["How do you commit in a CICS program?", "<code>EXEC CICS SYNCPOINT</code> (the task also commits when it ends)."],
  ["What does AICA indicate?", "A runaway task."]
];
