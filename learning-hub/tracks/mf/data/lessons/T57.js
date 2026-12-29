// T57: Job schedulers
D.lessons.T57 = {
  "title": "Job schedulers",
  "summary": "Production batch is run by a scheduler, not by hand: it handles dependencies, calendars, timing and restarts.",
  "lead": "Production batch is run by a scheduler, not by hand: it handles dependencies, calendars, timing and restarts.",
  "html": [
    "<h3>Why schedulers exist</h3>\n",
    "<p>Thousands of jobs must run in the right order, at the right times, with the right inputs, and operations must be alerted when something fails. A scheduler automates that.</p>\n",
    "<h3>Common products</h3>\n",
    "<p><strong>CA-7</strong> (Broadcom), <strong>Control-M</strong> (BMC) and <strong>IBM Workload Scheduler</strong> (formerly Tivoli Workload Scheduler, TWS). Their screens differ, but the ideas are the same.</p>\n",
    "<h3>Core concepts</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Concept</th><th>Meaning</th></tr></thead><tbody><tr><td><strong>Job definition</strong></td><td>The job's name, JCL location and attributes</td></tr><tr><td><strong>Schedule or job stream</strong></td><td>A group of related jobs run together</td></tr><tr><td><strong>Predecessor / successor</strong></td><td>Job B waits until job A ends correctly</td></tr><tr><td><strong>Calendar</strong></td><td>Which days jobs run (business days, month-end, holidays)</td></tr><tr><td><strong>Time window</strong></td><td>The earliest start and deadline</td></tr><tr><td><strong>Resource dependency</strong></td><td>Waits for a file, a flag or a limited resource</td></tr><tr><td><strong>Trigger</strong></td><td>An event that releases a job (a file arriving, another job ending)</td></tr><tr><td><strong>Alert / SLA</strong></td><td>A notification if a job is late or fails</td></tr></tbody></table></div>\n",
    "<h3>What operations and support staff do</h3>\n",
    "<ul><li>Check whether the nightly cycle is on schedule.</li><li><strong>Rerun or restart</strong> a failed job, sometimes from a particular step.</li><li><strong>Force complete</strong> a job after a manual fix, so successors can start.</li><li><strong>Hold</strong> or <strong>release</strong> jobs, and add a missing predecessor.</li></ul>\n",
    "<h3>What developers must know</h3>\n",
    "<p>Keep JCL <strong>rerunnable</strong> (delete work files before creating them, use <code>DISP=(MOD,DELETE)</code> tricks), make return codes meaningful, document restart instructions, and tell the schedulers about new jobs and dependencies as part of every change.</p>\n",
    "<h3>Worked example: a nightly cycle</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Order</th><th>Job</th><th>Waits for</th><th>If it fails</th></tr></thead><tbody><tr><td>1</td><td>EXTRACT</td><td>File from upstream system arrives</td><td>Check the file feed; rerun when the file is there</td></tr><tr><td>2</td><td>SORTTRAN</td><td>EXTRACT ends with RC 0</td><td>Check space and input; rerun</td></tr><tr><td>3</td><td>UPDMAST</td><td>SORTTRAN ends with RC 0</td><td>Restore the master from the backup if partly updated, then rerun</td></tr><tr><td>4</td><td>REPORTS</td><td>UPDMAST ends with RC 0 or 4</td><td>Rerun; no data impact</td></tr><tr><td>5</td><td>BACKUP</td><td>UPDMAST and REPORTS end</td><td>Rerun; critical before next day</td></tr></tbody></table></div>\n",
    "<p>The key idea is that each job waits for its predecessors, and a failure holds back everything after it until someone fixes and restarts it.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"A job in the nightly cycle fails. What happens next?\" Describe alerts, investigation, restart or rerun, and force-complete.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write the dependency diagram for a five-job nightly cycle (extract, sort, update, report, backup) and note what to do if each job fails.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T57 = [
  ["What is a predecessor in a scheduler?", "A job that must finish before another can start."],
  ["What does \"force complete\" do?", "Marks a job done so successors can run, after you fixed the issue manually."],
  ["Why must jobs be rerunnable?", "So operations can safely restart them after a failure."]
];
