// T10: JOB, EXEC and DD statements
D.lessons.T10 = {
  "title": "JOB, EXEC and DD statements",
  "summary": "Every batch job is built from three statements: JOB names the job, EXEC runs a program or procedure, and DD describes each dataset the program uses.",
  "lead": "Every batch job is built from three statements: JOB names the job, EXEC runs a program or procedure, and DD describes each dataset the program uses.",
  "html": [
    "<p><strong>JCL (Job Control Language)</strong> tells z/OS what to run and which files to use. A job is a JOB statement followed by one or more <strong>steps</strong>; each step is an EXEC statement followed by its DD statements.</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">MYJOB01</span>  <span class=\"k\">JOB</span> (ACCT),<span class=\"s\">'JOHN'</span>,CLASS=A,MSGCLASS=X,\n//<span class=\"nm\"></span>             NOTIFY=&amp;SYSUID\n//<span class=\"nm\">STEP01</span>   <span class=\"k\">EXEC</span> PGM=IEBGENER\n//<span class=\"nm\">SYSPRINT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSUT1</span>   <span class=\"k\">DD</span> DSN=MY.INPUT.DATA,DISP=SHR\n//<span class=\"nm\">SYSUT2</span>   <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> DUMMY</code></pre></figure>\n",
    "<h3>Syntax rules</h3>\n",
    "<ul><li>Every statement starts with <code>//</code> in columns 1 and 2. <code>//*</code> is a comment; <code>/*</code> marks the end of in-stream data.</li><li>The <strong>name</strong> starts in column 3, followed by a space, the <strong>operation</strong> (<code>JOB</code>, <code>EXEC</code>, <code>DD</code>), a space, and the <strong>operands</strong>, comma-separated with no spaces.</li><li>To continue, end the line after a comma and start the next line with <code>//</code> plus spaces; the operands continue at column 4 to 16.</li><li>Operands are <strong>keyword</strong> (<code>DISP=SHR</code>) or <strong>positional</strong> (<code>(ACCT)</code>), and positional ones must come first and in order.</li></ul>\n",
    "<h3>The JOB statement</h3>\n",
    "<p>Key parameters: <code>CLASS</code> (queue and resources), <code>MSGCLASS</code> (where the job log goes), <code>MSGLEVEL</code>, <code>NOTIFY</code> (message to you at the end), <code>REGION</code> (memory), <code>TIME</code>, <code>RESTART</code>, and <code>TYPRUN=SCAN</code> to check syntax without running.</p>\n",
    "<h3>The EXEC statement</h3>\n",
    "<p><code>PGM=</code> names a program to run; <code>PROC=</code> (or just a name) calls a procedure. Other parameters: <code>PARM=</code> (text passed to the program), <code>COND=</code>, <code>REGION=</code>, <code>TIME=</code>.</p>\n",
    "<h3>The DD statement</h3>\n",
    "<p>A DD links a name inside the program (the <strong>ddname</strong>) to a real dataset or to output.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Form</th><th>Meaning</th></tr></thead><tbody><tr><td><code>DSN=name,DISP=SHR</code></td><td>An existing dataset</td></tr><tr><td><code>SYSOUT=*</code></td><td>Send output to the job's print class</td></tr><tr><td><code>DUMMY</code></td><td>Throw away output or give an empty input</td></tr><tr><td><code>DD *</code></td><td>In-stream data follows, ending with <code>/*</code></td></tr><tr><td>Blank-named DDs</td><td>Concatenate datasets under one ddname</td></tr></tbody></table></div>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">STEPLIB</span>  <span class=\"k\">DD</span> DSN=MY.LOAD,DISP=SHR\n//<span class=\"nm\"></span>         <span class=\"k\">DD</span> DSN=SYS1.COBLIB,DISP=SHR</code></pre></figure>\n",
    "<h3>Worked example: reading the job output</h3>\n",
    "<p>After running the copy job above, the job log (<code>JESMSGLG</code>) contains lines like these (abridged; wording and spacing vary by site):</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>IEF142I MYJOB01 STEP01 - STEP WAS EXECUTED - COND CODE 0000\nIEF285I   MY.INPUT.DATA                                  KEPT\n$HASP395 MYJOB01  ENDED - RC=0000</code></pre></figure>\n",
    "<ul><li><code>IEF142I ... COND CODE 0000</code> tells you the step ran and ended with return code 0.</li><li><code>IEF285I ... KEPT</code> says the input dataset was kept (DISP=SHR means no change to it).</li><li><code>$HASP395 ... RC=0000</code> is JES2 reporting the job's highest return code.</li></ul>\n",
    "<p>If the step had used a dataset name that does not exist, you would instead see a message from <code>IEF212I</code> (\"data set not found\") and the job would end with a JCL error before step 1 ran.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Spaces inside the operand field end the statement and cause confusing JCL errors. Keep operands tight and use commas to continue.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Name the three main JCL statements and what each does.\" Add one parameter for each.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write a job with two steps: IEBGENER to copy a dataset to SYSOUT, then IEFBR14 to create a new dataset. Run it and read the job log.</p>"
  ].join(""),
  "mins": 4
};
D.quiz.T10 = [
  ["What do the JOB, EXEC and DD statements each do?", "JOB identifies the job, EXEC runs a program or procedure, DD describes a dataset or output for a step."],
  ["What does <code>SYSOUT=*</code> do?", "Sends the output to the job's output class so it appears in the spool."],
  ["How do you check JCL syntax without running the job?", "Add <code>TYPRUN=SCAN</code> to the JOB statement."]
];
