// T13: PROCs, symbolics, INCLUDE and JCLLIB
D.lessons.T13 = {
  "title": "PROCs, symbolics, INCLUDE and JCLLIB",
  "summary": "A PROC packages repeated JCL as a reusable unit with parameters, so one change updates every job that calls it.",
  "lead": "A PROC packages repeated JCL as a reusable unit with parameters, so one change updates every job that calls it.",
  "html": [
    "<h3>Defining and calling a procedure</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">MYPROC</span>   <span class=\"k\">PROC</span> HLQ=MY.TEST,SRC=INPUT\n//<span class=\"nm\">COPY1</span>    <span class=\"k\">EXEC</span> PGM=IEBGENER\n//<span class=\"nm\">SYSPRINT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSUT1</span>   <span class=\"k\">DD</span> DSN=<span class=\"n\">&amp;HLQ..</span><span class=\"n\">&amp;SRC</span>,DISP=SHR\n//<span class=\"nm\">SYSUT2</span>   <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> DUMMY\n//<span class=\"nm\"></span>         <span class=\"k\">PEND</span>\n<span class=\"c\">//*</span>\n//<span class=\"nm\">RUN1</span>     <span class=\"k\">EXEC</span> MYPROC,HLQ=PROD.DATA</code></pre></figure>\n",
    "<ul><li><strong>Symbolic parameters</strong> begin with <code>&amp;</code> and have defaults on the <code>PROC</code> statement. When one is followed by a literal period, code two periods: the first ends the name (<code>&amp;HLQ..&amp;SRC</code> becomes <code>MY.TEST.INPUT</code>).</li><li>An <strong>in-stream PROC</strong> sits inside the job and ends with <code>PEND</code>. A <strong>cataloged PROC</strong> lives in a library (a PROCLIB) and needs no <code>PEND</code>.</li><li><code>// JCLLIB ORDER=(MY.PROCLIB,SYS1.PROCLIB)</code> tells the system where to look; code it right after the JOB statement.</li></ul>\n",
    "<h3>Overrides</h3>\n",
    "<p>Change a DD or EXEC parameter for one run without editing the PROC. Use <code>procstep.ddname</code>:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">RUN1</span>     <span class=\"k\">EXEC</span> MYPROC\n//<span class=\"nm\">COPY1.SYSUT2</span> <span class=\"k\">DD</span> SYSOUT=A</code></pre></figure>\n",
    "<h3>INCLUDE and SET</h3>\n",
    "<ul><li><code>// INCLUDE MEMBER=COMMDD</code> copies JCL statements from a library member into the job at that point.</li><li><code>// SET HLQ=MY.TEST</code> defines a value used by <code>&amp;HLQ</code> anywhere later in the job.</li></ul>\n",
    "<h3>PROC versus INCLUDE</h3>\n",
    "<p>A PROC is a set of steps that you call with <code>EXEC</code>, with symbolic parameters and override rules. An INCLUDE is simple text insertion of JCL statements; it has no steps of its own and no overrides.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Overrides must come <strong>after</strong> the EXEC statement that calls the PROC, and must be in the same order as the DDs in the PROC.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is the difference between PROC and INCLUDE?\" and \"How do you override a DD in a PROC?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Turn one of your earlier copy jobs into a PROC with two symbolic parameters, then call it twice with different values.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T13 = [
  ["Why write <code>&amp;HLQ..&amp;SRC</code> with two periods?", "The first period ends the symbolic name; the second is the literal dot in the dataset name."],
  ["How do you override a DD in a PROC call?", "Code <code>//procstep.ddname DD ...</code> after the EXEC statement that calls the PROC."],
  ["What is the difference between PROC and INCLUDE?", "A PROC is a reusable set of steps with parameters and overrides; INCLUDE just inserts JCL statements from a member."]
];
