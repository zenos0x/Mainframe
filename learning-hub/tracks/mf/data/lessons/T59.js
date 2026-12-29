// T59: Abend analysis
D.lessons.T59 = {
  "title": "Abend analysis",
  "summary": "A systematic approach turns a cryptic abend into a root cause in minutes.",
  "lead": "A systematic approach turns a cryptic abend into a root cause in minutes.",
  "html": [
    "<h3>The routine</h3>\n",
    "<ol><li><strong>Read the message.</strong> In <code>JESMSGLG</code> find <code>IEF450I</code> or the Language Environment message and note the abend code, the step and the program name.</li><li><strong>Identify the failing program and offset.</strong> The message or a <code>CEEDUMP</code> (Language Environment dump) gives the program and an offset. For COBOL runtime errors, messages begin <code>IGZ</code> (for example, subscript or reference-modification range errors when compiled with <code>SSRANGE</code>).</li><li><strong>Find the statement.</strong> Use the compile listing produced with <code>LIST</code> and <code>OFFSET</code> to translate the offset into a source line, and the data-division map to find the field.</li><li><strong>Inspect the data.</strong> Look at the input record that was being processed (by record count or key), and at the field's content in hex.</li><li><strong>Decide the fix,</strong> reproduce it with a small test, then rerun.</li></ol>\n",
    "<h3>Typical causes and checks</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Abend</th><th>Likely cause</th><th>Checks</th></tr></thead><tbody><tr><td>S0C7</td><td>Bad numeric data</td><td>Input field contents; uninitialised COMP-3; <code>MOVE SPACES</code> over a group</td></tr><tr><td>S0C4</td><td>Invalid address</td><td>Subscript range, wrong parameter count, unopened file</td></tr><tr><td>S0CB</td><td>Divide by zero</td><td>Divisor value and calculation</td></tr><tr><td>SB37/SD37/SE37</td><td>Out of space</td><td><code>SPACE</code>, expected volume and secondary extents</td></tr><tr><td>S806</td><td>Program not found</td><td><code>STEPLIB</code>, spelling, link-edit success</td></tr><tr><td>S322</td><td>Time exceeded</td><td>Infinite loop, <code>TIME</code> parameter</td></tr><tr><td>U-codes</td><td>Program-defined</td><td>Source or support documentation</td></tr><tr><td>Db2 <code>-904</code>, <code>-911</code></td><td>Resource or deadlock</td><td>Other jobs, lock behaviour, commit frequency</td></tr></tbody></table></div>\n",
    "<h3>Tools</h3>\n",
    "<p>IBM <strong>Fault Analyzer</strong> and <strong>Abend-AID</strong> show the failing statement and data automatically; IBM <strong>z/OS Debugger</strong> lets you step through code and set breakpoints; a quick <code>DISPLAY</code> is still very effective.</p>\n",
    "<h3>Reporting</h3>\n",
    "<p>When you escalate, include job name, step, abend code, program, the time, what changed recently, and what you already checked.</p>\n",
    "<h3>Worked example: investigating an S0C7</h3>\n",
    "<p>Evidence from the job log:</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>IEF450I NIGHTJOB UPDATE01 - ABEND=S0C7 U0000 REASON=00000000</code></pre></figure>\n",
    "<ol><li><strong>Message:</strong> step <code>UPDATE01</code> abended with a data exception.</li><li><strong>Traceback:</strong> the Language Environment dump (<code>CEEDUMP</code>) names program <code>UPDATE01</code> and an offset (for example X'0000A2').</li><li><strong>Listing:</strong> the compile listing, built with <code>LIST</code>, maps that offset to source line 123, <code>ADD WS-AMOUNT TO WS-TOTAL</code>.</li><li><strong>Data:</strong> the data-division map shows <code>WS-AMOUNT</code> is <code>PIC S9(5)V99 COMP-3</code>, and the dump shows its bytes are <code>40 40 40 40</code> (spaces).</li><li><strong>Cause:</strong> the field was never set; the input record had blanks where an amount should be.</li><li><strong>Fix:</strong> validate with <code>IF WS-AMOUNT IS NUMERIC</code> before the <code>ADD</code>, send bad records to the reject file, and rerun.</li></ol>\n",
    "<p>The offset, line number and bytes above are illustrative; the sequence of steps is what carries over to real incidents.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not rerun a failed job blindly. A rerun can duplicate generations, double-apply updates or hide the original problem.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Walk me through investigating an S0C7.\" Show the routine and mention listing, offset and field contents.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a program that abends with S0C7, then practise finding the line and field using the listing and a dump.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T59 = [
  ["Where do you find the failing statement from an abend offset?", "In the compile listing produced with <code>LIST</code>/<code>OFFSET</code>."],
  ["What is the first thing to check for S0C7?", "The numeric fields involved: uninitialised or non-numeric data, often in COMP-3 fields."],
  ["Why not rerun a failed job immediately?", "A rerun can duplicate output or updates and hide the original problem."]
];
