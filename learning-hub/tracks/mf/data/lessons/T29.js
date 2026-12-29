// T29: Compile, link-edit and debug
D.lessons.T29 = {
  "title": "Compile, link-edit and debug",
  "summary": "A COBOL program becomes runnable in two steps, compile and link-edit; most beginner time is spent reading compiler messages and dumps.",
  "lead": "A COBOL program becomes runnable in two steps, compile and link-edit; most beginner time is spent reading compiler messages and dumps.",
  "html": [
    "<h3>Compile and link with a catalogued procedure</h3>\n",
    "<p>IBM supplies procedures such as <code>IGYWC</code> (compile), <code>IGYWCL</code> (compile and link) and <code>IGYWCLG</code> (compile, link and go). Names and libraries vary by site.</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">COMPILE</span>  <span class=\"k\">EXEC</span> PROC=IGYWCL\n//<span class=\"nm\">COBOL.SYSIN</span>  <span class=\"k\">DD</span> DSN=MY.COBOL.SRC(HELLO),DISP=SHR\n//<span class=\"nm\">COBOL.SYSLIB</span> <span class=\"k\">DD</span> DSN=MY.COPYLIB,DISP=SHR\n//<span class=\"nm\">LKED.SYSLMOD</span> <span class=\"k\">DD</span> DSN=MY.LOAD(HELLO),DISP=SHR</code></pre></figure>\n",
    "<p>The compiler produces an object module; the binder (link-editor) turns it into a <strong>load module</strong> stored in a program library.</p>\n",
    "<h3>Running the program</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">RUN</span>      <span class=\"k\">EXEC</span> PGM=HELLO\n//<span class=\"nm\">STEPLIB</span>  <span class=\"k\">DD</span> DSN=MY.LOAD,DISP=SHR\n//<span class=\"nm\">CUSTIN</span>   <span class=\"k\">DD</span> DSN=MY.CUST.DATA,DISP=SHR\n//<span class=\"nm\">SYSOUT</span>   <span class=\"k\">DD</span> SYSOUT=*</code></pre></figure>\n",
    "<h3>Compiler messages</h3>\n",
    "<p>Messages carry a severity letter: <code>I</code> information, <code>W</code> warning, <code>E</code> error, <code>S</code> severe, <code>U</code> unrecoverable. A return code of 0 or 4 usually allows the link; 8 or higher means fix the source.</p>\n",
    "<h3>Useful compiler options</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Option</th><th>Purpose</th></tr></thead><tbody><tr><td><code>LIST</code> / <code>OFFSET</code></td><td>Include the assembler listing and offsets so you can find an abend location</td></tr><tr><td><code>MAP</code> / <code>XREF</code></td><td>Data division map and cross-reference listings</td></tr><tr><td><code>SSRANGE</code></td><td>Check subscripts and reference modification at run time (testing only)</td></tr><tr><td><code>NUMPROC(PFD)</code></td><td>Optimised numeric handling (needs clean sign data)</td></tr><tr><td><code>DYNAM</code> / <code>NODYNAM</code></td><td>Dynamic or static handling of <code>CALL 'literal'</code></td></tr><tr><td><code>TEST</code></td><td>Information for the debugger</td></tr><tr><td><code>TRUNC(BIN)</code> / <code>TRUNC(OPT)</code></td><td>Binary field truncation behaviour</td></tr></tbody></table></div>\n",
    "<h3>Debugging techniques</h3>\n",
    "<ol><li>Add <code>DISPLAY</code> statements to show key values and paragraph names.</li><li>Test every <code>FILE STATUS</code> and print it on failure.</li><li>Use a debugger (IBM z/OS Debugger, previously Debug Tool) for stepping through code.</li><li>For abends, use the compile listing and the abend offset (see the abend analysis topic).</li></ol>\n",
    "<h3>Worked example: reading a compile error</h3>\n",
    "<p>A misspelled variable gives output like this in the compiler listing (message text abridged):</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>IGYPS2121-S  \"WS-TOTL\" was not defined as a data-name.  The statement was discarded.</code></pre></figure>\n",
    "<ul><li><code>IGY</code> shows the message comes from the COBOL compiler.</li><li>The final letter <code>S</code> means severe, so the step ends with return code 12 and no usable object module is made.</li><li>The fix is to correct the spelling to <code>WS-TOTAL</code>, then compile again and check that the return code is 0 or 4 before the link-edit step.</li></ul>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Remove or disable <code>SSRANGE</code> and test <code>DISPLAY</code> lines before promoting code to production; they cost performance and fill the job log.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What are the steps from COBOL source to a running program?\" Say: compile, link-edit into a load library, run with <code>STEPLIB</code>.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Compile a program with a deliberate syntax error, read the listing messages, fix them, link the load module, and run it from a separate JCL step.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T29 = [
  ["What are the steps from source to running program?", "Compile, link-edit into a load module, then run with <code>STEPLIB</code>."],
  ["What does the <code>SSRANGE</code> option do?", "Checks subscripts and reference modification at run time (use for testing)."],
  ["Which message severity letter means severe?", "<code>S</code>."]
];
