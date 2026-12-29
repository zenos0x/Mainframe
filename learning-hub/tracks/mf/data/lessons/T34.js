// T34: Cursors
D.lessons.T34 = {
  "title": "Cursors",
  "summary": "A cursor lets a program process a multi-row result one row at a time.",
  "lead": "A cursor lets a program process a multi-row result one row at a time.",
  "html": [
    "<h3>The four steps</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">SQL</span>\n              DECLARE C1 CURSOR FOR\n                 <span class=\"k\">SELECT</span> CUST_ID, CUST_NAME, BALANCE\n                   <span class=\"k\">FROM</span> CUSTOMER\n                  WHERE CITY = :HV-CITY\n                  ORDER <span class=\"k\">BY</span> CUST_ID\n           <span class=\"k\">END-EXEC</span>\n<span class=\"c\">      ...</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">SQL</span> <span class=\"k\">OPEN</span> C1 <span class=\"k\">END-EXEC</span>\n           <span class=\"k\">PERFORM</span> <span class=\"k\">UNTIL</span> <span class=\"k\">SQLCODE</span> <span class=\"k\">NOT</span> = <span class=\"n\">0</span>\n              <span class=\"k\">EXEC</span> <span class=\"k\">SQL</span>\n                 FETCH C1 <span class=\"k\">INTO</span> :HV-ID, :HV-NAME, :HV-BAL\n              <span class=\"k\">END-EXEC</span>\n              <span class=\"k\">IF</span> <span class=\"k\">SQLCODE</span> = <span class=\"n\">0</span>\n                 <span class=\"k\">PERFORM</span> 2000-PROCESS-ROW\n              <span class=\"k\">END-IF</span>\n           <span class=\"k\">END-PERFORM</span>\n           <span class=\"k\">IF</span> <span class=\"k\">SQLCODE</span> <span class=\"k\">NOT</span> = +<span class=\"n\">100</span>\n              <span class=\"k\">PERFORM</span> 9000-SQL-ERROR\n           <span class=\"k\">END-IF</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">SQL</span> <span class=\"k\">CLOSE</span> C1 <span class=\"k\">END-EXEC</span></code></pre></figure>\n",
    "<ol><li><strong>DECLARE</strong> (a definition only, no execution).</li><li><strong>OPEN</strong> runs the query (or prepares to).</li><li><strong>FETCH</strong> returns the next row; loop until <code>SQLCODE +100</code>.</li><li><strong>CLOSE</strong> releases the cursor.</li></ol>\n",
    "<h3>Updating through a cursor</h3>\n",
    "<p>Declare with <code>FOR UPDATE OF BALANCE</code>, fetch a row, then:</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">SQL</span>\n              UPDATE CUSTOMER <span class=\"k\">SET</span> BALANCE = :HV-NEW-BAL\n               WHERE CURRENT OF C1\n           <span class=\"k\">END-EXEC</span></code></pre></figure>\n",
    "<h3>WITH HOLD and commits</h3>\n",
    "<p>A plain cursor closes at <code>COMMIT</code>. <code>DECLARE C1 CURSOR WITH HOLD</code> stays open across commits, which batch programs use to commit every N rows while continuing through a large result set.</p>\n",
    "<h3>Tips</h3>\n",
    "<ul><li>Select only the columns you need, and add <code>ORDER BY</code> if order matters; Db2 does not promise an order otherwise.</li><li><strong>Multi-row FETCH</strong> (rowsets) retrieves many rows per call for better batch performance.</li><li>Never fetch inside a loop without testing <code>SQLCODE</code>.</li></ul>\n",
    "<h3>Worked example: tracing a cursor</h3>\n",
    "<p>The cursor selects the customers in Pune (using the sample data from the SQL topic), ordered by ID:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Statement</th><th>Row returned</th><th>SQLCODE</th></tr></thead><tbody><tr><td><code>OPEN C1</code></td><td>none yet</td><td><code>0</code></td></tr><tr><td><code>FETCH C1</code> (1st)</td><td>101 Asha</td><td><code>0</code></td></tr><tr><td><code>FETCH C1</code> (2nd)</td><td>103 Chitra</td><td><code>0</code></td></tr><tr><td><code>FETCH C1</code> (3rd)</td><td>none</td><td><code>+100</code></td></tr><tr><td><code>CLOSE C1</code></td><td>none</td><td><code>0</code></td></tr></tbody></table></div>\n",
    "<p><code>+100</code> on a FETCH means \"no more rows\", which is normal. Any other non-zero value is an error to report.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Forgetting to <code>CLOSE</code> a cursor or hitting the end without checking <code>SQLCODE</code> is a common source of resource and logic errors.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Explain DECLARE, OPEN, FETCH and CLOSE\" and \"What does WITH HOLD do?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Rewrite your file-based customer report so it reads from Db2 with a cursor and prints the same output.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T34 = [
  ["What are the four cursor steps?", "DECLARE, OPEN, FETCH (repeatedly), CLOSE."],
  ["What SQLCODE ends a fetch loop normally?", "<code>+100</code>."],
  ["What does <code>WITH HOLD</code> do?", "Keeps the cursor open across a COMMIT."]
];
