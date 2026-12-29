// T07: z/OS fundamentals
D.lessons.T07 = {
  "title": "z/OS fundamentals",
  "summary": "z/OS runs work as address spaces; JES accepts your batch jobs, queues them, runs them and holds the output for you to read in SDSF.",
  "lead": "z/OS runs work as address spaces; JES accepts your batch jobs, queues them, runs them and holds the output for you to read in SDSF.",
  "html": [
    "<h3>Address spaces</h3>\n",
    "<p>Each running program lives in an <strong>address space</strong>, a private area of virtual storage. System functions run in their own address spaces as <strong>started tasks</strong>; your batch jobs and TSO sessions get one each too.</p>\n",
    "<h3>JES2 and JES3</h3>\n",
    "<p>The <strong>Job Entry Subsystem</strong> receives jobs, schedules them and manages <strong>spool</strong>, the disk area holding job input and output. Most sites use <strong>JES2</strong>; JES3 is less common.</p>\n",
    "<h3>Life of a batch job</h3>\n",
    "<ol><li><strong>Input:</strong> you <code>SUBMIT</code> the JCL; JES reads it and assigns a job number (for example JOB01234).</li><li><strong>Conversion:</strong> JES checks the JCL syntax. A JCL error stops the job here.</li><li><strong>Execution:</strong> an <strong>initiator</strong> picks the job from its <strong>class</strong> queue and runs it step by step.</li><li><strong>Output:</strong> printed or spool output is held.</li><li><strong>Purge:</strong> after you release or delete the output, the job leaves the system.</li></ol>\n",
    "<h3>SDSF</h3>\n",
    "<p><strong>SDSF</strong> is the tool for viewing jobs and output.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Purpose</th></tr></thead><tbody><tr><td><code>ST</code></td><td>Status of all jobs (queued, running, output)</td></tr><tr><td><code>DA</code></td><td>Active address spaces</td></tr><tr><td><code>PREFIX &lt;name&gt;</code></td><td>Show jobs whose names match</td></tr><tr><td><code>OWNER &lt;userid&gt;</code></td><td>Show jobs owned by a user</td></tr><tr><td><code>S</code> (line command)</td><td>Select (open) a job's output</td></tr><tr><td><code>?</code> (line command)</td><td>List a job's output datasets (DDs)</td></tr><tr><td><code>P</code> (line command)</td><td>Purge a job's output</td></tr><tr><td><code>C</code> (line command)</td><td>Cancel a running job</td></tr></tbody></table></div>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Output piles up on spool if you never purge it; clean up regularly so you can find your latest job.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Walk me through what happens when you submit a job.\" Use the five stages above.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Submit any job, find it with <code>ST</code>, open it with <code>S</code>, and locate the job log and return code.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T07 = [
  ["What are the five stages of a batch job's life?", "Input, conversion, execution, output, purge."],
  ["Which SDSF command shows the status of jobs?", "<code>ST</code>."],
  ["What does an initiator do?", "It selects a job from a class queue and runs it step by step."]
];
