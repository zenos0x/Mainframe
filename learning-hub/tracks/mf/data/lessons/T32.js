// T32: SPUFI and QMF
D.lessons.T32 = {
  "title": "SPUFI and QMF",
  "summary": "SPUFI lets you run SQL from ISPF without writing a program, and QMF turns query results into formatted reports.",
  "lead": "SPUFI lets you run SQL from ISPF without writing a program, and QMF turns query results into formatted reports.",
  "html": [
    "<h3>SPUFI</h3>\n",
    "<p><strong>SPUFI</strong> (SQL Processor Using File Input) reads SQL from a dataset and writes results to an output dataset.</p>\n",
    "<ol><li>From the ISPF menu, open the Db2 option (often named Db2I), then <strong>SPUFI</strong>.</li><li>Enter an <strong>input dataset</strong>, a member such as <code>USER01.SQL(Q1)</code> that holds your SQL, and an <strong>output dataset</strong> for results.</li><li>Review <strong>CHANGE DEFAULTS</strong> if needed (for example the maximum number of lines and autocommit).</li><li>Press Enter to run, then browse the output.</li></ol>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> CUST_ID, CUST_NAME, BALANCE\n  <span class=\"k\">FROM</span> CUSTOMER\n <span class=\"k\">WHERE</span> CITY = <span class=\"s\">'Pune'</span>;</code></pre></figure>\n",
    "<p>Each SQL statement ends with a <strong>semicolon</strong>. Use <code>--</code> for comments.</p>\n",
    "<h3>Reading the output</h3>\n",
    "<p>You will see the SQL echoed, the rows returned, and a summary with <code>SQLCODE</code>. An <code>SQLCODE</code> of 0 is success, <code>+100</code> means no rows found, and negative values are errors, with a message code such as <code>DSNT408I</code> explaining it.</p>\n",
    "<h3>Transaction handling</h3>\n",
    "<p>If autocommit is off, issue <code>COMMIT</code> or <code>ROLLBACK</code> yourself at the end of your session so locks are released.</p>\n",
    "<h3>QMF</h3>\n",
    "<p><strong>QMF</strong> (Query Management Facility) runs queries and formats the results into reports, charts or forms, and is often used by business analysts. Newer tools such as IBM Data Studio and Db2 clients on a PC offer a graphical alternative.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Forgetting the semicolon between statements merges them into one, which causes a syntax error.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Mention that SPUFI is for ad-hoc SQL, while production code uses embedded SQL in programs.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Run each of your earlier SQL examples through SPUFI and find the SQLCODE for a deliberate typo in a table name (it should be <code>-204</code>, object not defined).</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T32 = [
  ["What does SPUFI do?", "It runs SQL from an input dataset and writes results to an output dataset."],
  ["How must each SQL statement end in SPUFI?", "With a semicolon."],
  ["What would SQLCODE <code>-204</code> mean in your output?", "The table or object is not defined (often a typo or missing qualifier)."]
];
