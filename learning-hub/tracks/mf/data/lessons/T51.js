// T51: Db2 from CICS
D.lessons.T51 = {
  "title": "Db2 from CICS",
  "summary": "CICS programs use the same embedded SQL as batch, with a few important differences in commit, cursors and connections.",
  "lead": "CICS programs use the same embedded SQL as batch, with a few important differences in commit, cursors and connections.",
  "html": [
    "<h3>Using SQL in a CICS program</h3>\n",
    "<p>Include <code>SQLCA</code> and the table declarations as in batch, and code <code>EXEC SQL</code> statements between your <code>EXEC CICS</code> commands.</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">SQL</span>\n              <span class=\"k\">SELECT</span> CUST_NAME, BALANCE\n                <span class=\"k\">INTO</span> :HV-NAME, :HV-BAL\n                <span class=\"k\">FROM</span> CUSTOMER\n               WHERE CUST_ID = :HV-ID\n           <span class=\"k\">END-EXEC</span>\n           <span class=\"k\">IF</span> <span class=\"k\">SQLCODE</span> = +<span class=\"n\">100</span>\n              <span class=\"k\">MOVE</span> <span class=\"s\">'CUSTOMER NOT FOUND'</span> <span class=\"k\">TO</span> MSGO\n           <span class=\"k\">END-IF</span></code></pre></figure>\n",
    "<h3>Differences from batch</h3>\n",
    "<ul><li><strong>No SQL <code>COMMIT</code>.</strong> Use <code>EXEC CICS SYNCPOINT</code> (the task also commits at <code>RETURN</code>).</li><li><strong>Cursors do not survive</strong> the end of a pseudo-conversational task, so a result set cannot stay open while the user thinks. Page through data with a keyed query (for example <code>WHERE CUST_ID &gt; :LAST-KEY ... FETCH FIRST 10 ROWS ONLY</code>) or save results in a TS queue.</li><li><strong>Connection and threads:</strong> the CICS-Db2 attachment lets CICS tasks use Db2 through definitions (<code>DB2CONN</code>, <code>DB2ENTRY</code>, <code>DB2TRAN</code>) that connect transactions to plans and thread pools.</li><li><strong>Plan or package:</strong> each CICS transaction is associated with a plan (often with packages in a collection), so program preparation includes binding as usual.</li><li><strong>Authority</strong> is checked against the transaction's authorisation ID according to those definitions.</li></ul>\n",
    "<h3>Good habits</h3>\n",
    "<p>Keep database work short and quick, release locks by ending the task or syncpointing soon, and check <code>SQLCODE</code> after each statement and map errors to friendly messages.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> A program that <code>OPEN</code>s a cursor and returns to the terminal loses the cursor on <code>RETURN</code>. Design paging with keys, not long-lived cursors.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you commit in a CICS Db2 program?\" and \"How do you page through a large result set in CICS?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Convert your inquiry transaction to read from Db2 and add a \"next page\" function that uses a last-key value stored in the COMMAREA.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T51 = [
  ["Can you issue SQL COMMIT in CICS?", "No; use <code>EXEC CICS SYNCPOINT</code>."],
  ["Why do cursors not survive pseudo-conversational returns?", "The task ends, and the unit of work with it, so the cursor is closed."],
  ["How do you page through results instead?", "Use a keyed query with the last key from the COMMAREA, or store results in a TS queue."]
];
