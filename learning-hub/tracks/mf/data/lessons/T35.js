// T35: Precompile and bind
D.lessons.T35 = {
  "title": "Precompile and bind",
  "summary": "A Db2 COBOL program is prepared in extra steps: the SQL is separated out, the program is compiled, and the SQL is bound into an executable access plan.",
  "lead": "A Db2 COBOL program is prepared in extra steps: the SQL is separated out, the program is compiled, and the SQL is bound into an executable access plan.",
  "html": [
    "<h3>Program preparation flow</h3>\n",
    "<ol><li><strong>Precompile</strong> (or use the compiler's integrated SQL coprocessor): comments out the <code>EXEC SQL</code> statements, replaces them with calls, and produces a <strong>DBRM</strong> (database request module) holding the SQL.</li><li><strong>Compile</strong> the modified COBOL source.</li><li><strong>Link-edit</strong> into a load module, including the Db2 language interface.</li><li><strong>Bind</strong> the DBRM into a <strong>package</strong> (and, if used, a <strong>plan</strong>). Db2 checks authority, validates objects and chooses the access path.</li></ol>\n",
    "<h3>Running the program</h3>\n",
    "<p>Batch programs run under the <strong>DSN</strong> command processor:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">RUNDB2</span>   <span class=\"k\">EXEC</span> PGM=IKJEFT01\n//<span class=\"nm\">STEPLIB</span>  <span class=\"k\">DD</span> DSN=DSN.SDSNLOAD,DISP=SHR\n//<span class=\"nm\">SYSTSPRT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSTSIN</span>  <span class=\"k\">DD</span> *\n  <span class=\"k\">DSN</span> <span class=\"k\">SYSTEM</span>(DB2P)\n  <span class=\"k\">RUN</span> <span class=\"k\">PROGRAM</span>(MYPROG) <span class=\"k\">PLAN</span>(MYPLAN) <span class=\"k\">LIB</span>(<span class=\"s\">'MY.LOAD'</span>)\n  <span class=\"k\">END</span>\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<p>Dataset names and the subsystem ID vary by site.</p>\n",
    "<h3>Plans, packages and collections</h3>\n",
    "<p>A <strong>package</strong> holds the bound SQL for one program. A <strong>collection</strong> groups packages, and a <strong>plan</strong> lists the collections (through <code>PKLIST</code>) a running application may use. Many sites bind packages and use a single plan.</p>\n",
    "<h3>Common bind options</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Option</th><th>Meaning</th></tr></thead><tbody><tr><td><code>ISOLATION</code></td><td>Locking level (see the locking topic)</td></tr><tr><td><code>VALIDATE</code></td><td>Check objects at bind time or run time</td></tr><tr><td><code>QUALIFIER</code></td><td>Default schema for unqualified table names</td></tr><tr><td><code>EXPLAIN(YES)</code></td><td>Store the access path in <code>PLAN_TABLE</code></td></tr><tr><td><code>ACTION(REPLACE)</code></td><td>Replace an existing package or plan</td></tr><tr><td><code>OWNER</code></td><td>Authorisation ID that owns the package</td></tr></tbody></table></div>\n",
    "<h3>Consistency tokens</h3>\n",
    "<p>Each program load module and DBRM carries a timestamp token. If they do not match (for example, you recompiled but did not rebind), Db2 returns <code>SQLCODE -818</code>.</p>\n",
    "<h3>Worked example: binding and running</h3>\n",
    "<p>Bind a package and a plan, then run the program:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">BIND</span>     <span class=\"k\">EXEC</span> PGM=IKJEFT01\n//<span class=\"nm\">STEPLIB</span>  <span class=\"k\">DD</span> DSN=DSN.SDSNLOAD,DISP=SHR\n//<span class=\"nm\">DBRMLIB</span>  <span class=\"k\">DD</span> DSN=USER01.BANK.DBRMLIB,DISP=SHR\n//<span class=\"nm\">SYSTSPRT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSTSIN</span>  <span class=\"k\">DD</span> *\n  <span class=\"k\">DSN</span> <span class=\"k\">SYSTEM</span>(DB2P)\n  BIND PACKAGE(BANKCOLL) MEMBER(DB2LOAD) -\n       ACTION(REPLACE) ISOLATION(CS) VALIDATE(BIND) -\n       EXPLAIN(YES) QUALIFIER(USER01)\n  BIND <span class=\"k\">PLAN</span>(BANKPLAN) PKLIST(BANKCOLL.*) ACTION(REPLACE)\n  <span class=\"k\">END</span>\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<p>The program <code>DB2LOAD</code> is then run with <code>RUN PROGRAM(DB2LOAD) PLAN(BANKPLAN)</code>. If you recompile <code>DB2LOAD</code> but forget to rebind, the next run returns <code>SQLCODE -818</code>. Subsystem name, collection and library names are examples, and your site has its own standards.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Recompiling a program without rebinding gives <code>-818</code>. Change the program and the DBRM together.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Describe program preparation for a Db2 COBOL program\" and \"What is a DBRM?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Prepare and bind your customer program, run it under DSN, then recompile only the COBOL and observe the <code>-818</code> error.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T35 = [
  ["What is a DBRM?", "A database request module: the SQL extracted from a program by the precompiler."],
  ["What does SQLCODE <code>-818</code> indicate?", "The load module and the bound package do not match; rebind after recompiling."],
  ["Which command processor runs a Db2 batch program?", "<code>DSN</code> (under <code>IKJEFT01</code>)."]
];
