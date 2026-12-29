// T27: Subprograms and copybooks
D.lessons.T27 = {
  "title": "Subprograms and copybooks",
  "summary": "Break large programs into callable pieces and share record layouts through copybooks.",
  "lead": "Break large programs into callable pieces and share record layouts through copybooks.",
  "html": [
    "<h3>Calling a subprogram</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\">      * Caller</span>\n           <span class=\"k\">CALL</span> <span class=\"s\">'CALCTAX'</span> <span class=\"k\">USING</span> <span class=\"k\">BY</span> <span class=\"k\">REFERENCE</span> WS-AMOUNT\n                                <span class=\"k\">BY</span> <span class=\"k\">CONTENT</span>   WS-RATE\n                                <span class=\"k\">BY</span> <span class=\"k\">REFERENCE</span> WS-TAX</code></pre></figure>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\">      * Called program (CALCTAX)</span>\n       <span class=\"k\">LINKAGE</span> <span class=\"k\">SECTION</span>.\n       <span class=\"n\">01</span>  LS-AMOUNT   <span class=\"k\">PIC</span> S9(<span class=\"n\">7</span>)V99 <span class=\"k\">COMP-3</span>.\n       <span class=\"n\">01</span>  LS-RATE     <span class=\"k\">PIC</span> 9V999.\n       <span class=\"n\">01</span>  LS-TAX      <span class=\"k\">PIC</span> S9(<span class=\"n\">7</span>)V99 <span class=\"k\">COMP-3</span>.\n       <span class=\"k\">PROCEDURE</span> <span class=\"k\">DIVISION</span> <span class=\"k\">USING</span> LS-AMOUNT LS-RATE LS-TAX.\n           <span class=\"k\">COMPUTE</span> LS-TAX <span class=\"k\">ROUNDED</span> = LS-AMOUNT * LS-RATE\n           <span class=\"k\">GOBACK</span>.</code></pre></figure>\n",
    "<ul><li><code>BY REFERENCE</code> (default) passes the address, so the subprogram can change the caller's data.</li><li><code>BY CONTENT</code> passes a copy, so changes do not come back.</li><li>Items in the <code>LINKAGE SECTION</code> take storage from the caller and cannot have <code>VALUE</code> (except level 88).</li><li>Order, number and size of parameters must match on both sides.</li></ul>\n",
    "<h3>Ending programs</h3>\n",
    "<p><code>GOBACK</code> returns to the caller (and ends the run unit in a main program). <code>EXIT PROGRAM</code> returns from a subprogram. <code>STOP RUN</code> ends the entire run, so never use it in a subprogram.</p>\n",
    "<h3>Static and dynamic calls</h3>\n",
    "<p>A <strong>static</strong> call links the subprogram into the caller's load module at link-edit time. A <strong>dynamic</strong> call loads it at run time; a <code>CALL</code> with a variable name is always dynamic, and a literal call is static or dynamic depending on the <code>DYNAM</code>/<code>NODYNAM</code> compiler option. Dynamic calls need the load library in <code>STEPLIB</code>, otherwise you get an S806.</p>\n",
    "<h3>Copybooks</h3>\n",
    "<p>A <strong>copybook</strong> is a source member copied into a program at compile time, so record layouts are defined once.</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"k\">WORKING-STORAGE</span> <span class=\"k\">SECTION</span>.\n           <span class=\"k\">COPY</span> CUSTREC.\n           <span class=\"k\">COPY</span> CUSTREC <span class=\"k\">REPLACING</span> ==:PFX:== <span class=\"k\">BY</span> ==OUT==.</code></pre></figure>\n",
    "<p>The compile JCL needs a <code>SYSLIB DD</code> pointing at the copybook library. <code>REPLACING</code> lets one copybook serve several uses by changing text, using pseudo-text delimiters <code>==...==</code>.</p>\n",
    "<h3>Worked example: BY REFERENCE versus BY CONTENT</h3>\n",
    "<p>Subprogram <code>ADDONE</code> does <code>ADD 1 TO LS-VALUE</code>.</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">MOVE</span> <span class=\"n\">100</span> <span class=\"k\">TO</span> WS-A\n           <span class=\"k\">MOVE</span> <span class=\"n\">100</span> <span class=\"k\">TO</span> WS-B\n           <span class=\"k\">CALL</span> <span class=\"s\">'ADDONE'</span> <span class=\"k\">USING</span> <span class=\"k\">BY</span> <span class=\"k\">REFERENCE</span> WS-A\n           <span class=\"k\">CALL</span> <span class=\"s\">'ADDONE'</span> <span class=\"k\">USING</span> <span class=\"k\">BY</span> <span class=\"k\">CONTENT</span>   WS-B\n           <span class=\"k\">DISPLAY</span> <span class=\"s\">'A='</span> WS-A <span class=\"s\">' B='</span> WS-B</code></pre></figure>\n",
    "<p>The output is <code>A=101 B=100</code>. <code>BY REFERENCE</code> hands over the caller's own field, so the change comes back. <code>BY CONTENT</code> hands over a temporary copy, so <code>WS-B</code> is untouched. Use <code>BY CONTENT</code> for inputs the subprogram must not alter.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Passing a different size than the called program expects causes overlays and S0C4 abends that are hard to trace. Put parameter layouts in a shared copybook.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"BY REFERENCE versus BY CONTENT?\" and \"GOBACK versus STOP RUN versus EXIT PROGRAM?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a copybook with a customer record and a subprogram that validates it, then call the subprogram from two different main programs.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T27 = [
  ["What is the difference between <code>BY REFERENCE</code> and <code>BY CONTENT</code>?", "Reference passes the address (changes are seen by the caller); content passes a copy."],
  ["Which statement ends a subprogram and returns to its caller?", "<code>GOBACK</code> (or <code>EXIT PROGRAM</code>), not <code>STOP RUN</code>."],
  ["What does a copybook give you?", "A single shared definition of record layouts that is copied into programs at compile time."]
];
