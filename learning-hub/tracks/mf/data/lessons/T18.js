// T18: Job output and abends
D.lessons.T18 = {
  "title": "Job output and abends",
  "summary": "Reading the job output correctly is the skill that separates people who run jobs from people who fix them.",
  "lead": "Reading the job output correctly is the skill that separates people who run jobs from people who fix them.",
  "html": [
    "<h3>Where to look in SDSF</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Output (DD name)</th><th>Contains</th></tr></thead><tbody><tr><td><code>JESMSGLG</code></td><td>Job log: step start/end messages and return codes</td></tr><tr><td><code>JESJCL</code></td><td>The JCL as the system read it, with symbolics resolved</td></tr><tr><td><code>JESYSMSG</code></td><td>Allocation and disposition messages</td></tr><tr><td><code>SYSPRINT</code>, <code>SYSOUT</code></td><td>Program and utility output</td></tr></tbody></table></div>\n",
    "<p>Useful messages: <code>IEF142I</code> (step ended with condition code), <code>IEF450I</code> (step abended and why), <code>IEF285I</code> (dataset kept or deleted), <code>IEF212I</code> (dataset not found), plus message prefixes that point to the product: <code>IGY</code> compiler, <code>ICE</code> DFSORT, <code>IDC</code> IDCAMS, <code>DSN</code> Db2.</p>\n",
    "<h3>JCL error versus abend</h3>\n",
    "<p>A <strong>JCL error</strong> happens before the job runs (JOB shows \"JCL ERROR\"; nothing executes). An <strong>abend</strong> happens while a step runs and shows <code>ABEND=Sxxx</code> or <code>Unnnn</code> in the log.</p>\n",
    "<h3>Common abends</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Code</th><th>Usual cause</th><th>First thing to check</th></tr></thead><tbody><tr><td><code>S0C7</code></td><td>Data exception: non-numeric data in a numeric field</td><td>Input data and uninitialised COMP-3 fields</td></tr><tr><td><code>S0C4</code></td><td>Protection exception: bad address, subscript out of range</td><td>Table subscripts, CALL parameters, unopened files</td></tr><tr><td><code>S0CB</code></td><td>Decimal divide by zero</td><td>The divisor field</td></tr><tr><td><code>S806</code></td><td>Load module not found</td><td>STEPLIB/JOBLIB and program name</td></tr><tr><td><code>SB37</code></td><td>Out of space or extents</td><td><code>SPACE</code> on the output DD</td></tr><tr><td><code>SD37</code></td><td>Primary space full with no secondary</td><td>Add secondary space</td></tr><tr><td><code>SE37</code></td><td>No more volumes/extents</td><td>Larger allocation</td></tr><tr><td><code>S322</code></td><td>Time limit exceeded</td><td>Loop or <code>TIME</code> parameter</td></tr><tr><td><code>S913</code></td><td>Security (RACF) violation</td><td>Dataset access authority</td></tr><tr><td><code>S222</code></td><td>Job cancelled</td><td>Operator or you cancelled it</td></tr><tr><td><code>Unnnn</code></td><td>User-defined abend from a program</td><td>Program documentation or source</td></tr></tbody></table></div>\n",
    "<h3>Investigation routine</h3>\n",
    "<ol><li>Find the step and abend code in <code>IEF450I</code>.</li><li>Read the messages just before it in <code>JESMSGLG</code>, <code>JESYSMSG</code> and the program's <code>SYSPRINT</code>.</li><li>Look at the DD statements for that step: dataset names, DISP, record formats.</li><li>Check what changed (input data, program version, JCL).</li><li>Reproduce with a small input and fix the cause.</li></ol>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"A job abended with S0C7. What do you do?\" Walk through the routine above and mention checking numeric fields and the compile listing.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create five failing jobs on purpose (missing dataset, wrong DISP, too little SPACE, a non-existent program and a divide by zero) and write what each looks like in the output.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T18 = [
  ["Which DD in the job output holds the step return codes and messages?", "<code>JESMSGLG</code>."],
  ["What does SB37 usually mean?", "The output dataset ran out of space or extents."],
  ["What is the difference between a JCL error and an abend?", "A JCL error stops the job before any step runs; an abend happens while a step is running."]
];
