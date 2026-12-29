// D02: From L1 operations to DevOps: your transferable skills
D.lessons.D02 = {
  "title": "From L1 operations to DevOps: your transferable skills",
  "summary": "Your 10+ years of production support already cover half of DevOps thinking. This lesson maps your experience to DevOps and SRE vocabulary.",
  "lead": "You are not starting from zero. You know how production behaves under pressure, which most new graduates do not. The gap is automation, code and cloud, and that is what the rest of this hub fills.",
  "html": [
    "<h3>Translating L1 work into DevOps language</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>What you did in L1</th><th>DevOps / SRE term</th><th>What to add</th></tr></thead><tbody><tr><td>Monitored the batch cycle and console</td><td>Observability and alerting</td><td>Dashboards, metrics, alert rules as code</td></tr><tr><td>Restarted failed jobs from a runbook</td><td>Incident response, toil</td><td>Automate the restart; write the runbook as a script</td></tr><tr><td>Raised tickets to L2/L3</td><td>Escalation, on-call</td><td>Learn to fix the root cause yourself</td></tr><tr><td>Followed change windows</td><td>Release management</td><td>Pipelines, approvals, automated rollback</td></tr><tr><td>Checked job schedules (CA-7, Control-M)</td><td>Workflow orchestration</td><td>Pipelines, cron, Airflow-style schedulers</td></tr><tr><td>Wrote shift handover notes</td><td>Knowledge sharing</td><td>Wikis, runbooks, postmortems</td></tr><tr><td>Chased SLAs</td><td>SLI, SLO, error budget</td><td>Define measurable reliability targets</td></tr><tr><td>Reviewed abends and SYSLOG</td><td>Log analysis</td><td>Central logging, search queries</td></tr></tbody></table></div>\n",
    "<h3>ITIL versus DevOps versus SRE</h3>\n",
    "<ul><li><strong>ITIL</strong> is a service-management framework: incident, problem, change and release management. You know it well. It is process-heavy and often approval-driven.</li><li><strong>DevOps</strong> is the culture and toolchain for fast delivery.</li><li><strong>SRE</strong> (Site Reliability Engineering) is Google's way of running operations as a software problem: set reliability targets (SLOs), measure them, automate away toil, and spend an error budget on change.</li></ul>\n",
    "<p>They are compatible. Modern ITIL 4 even encourages automation and collaboration. In interviews, never say ITIL is \"old\"; say you can keep its governance (audit trails, change records) while automating the steps.</p>\n",
    "<h3>Toil: the key SRE idea</h3>\n",
    "<p><strong>Toil</strong> is manual, repetitive, automatable work that scales with service size and has no lasting value, such as restarting the same job every night. SRE aims to keep toil under about half of an engineer's time. Every manual routine in your L1 job is a candidate for a script.</p>\n",
    "<h3>Worked example: turning a runbook into automation</h3>\n",
    "<p>Runbook step (L1): \"If job PAYROLL01 ends with RC 12, check space, delete the work file, resubmit.\"</p>\n",
    "<ol><li>Write the steps as numbered commands.</li><li>Turn each step into a script function (Bash or Python, taught in Phase 2).</li><li>Wrap it in a pipeline or scheduler so it runs on failure.</li><li>Log what it did and alert only if the automation fails.</li></ol>\n",
    "<p>The L1 person who can do this is worth far more than one who can only follow the runbook.</p>\n",
    "<h3>Your realistic target roles</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Role</th><th>Fit for your background</th><th>Notes</th></tr></thead><tbody><tr><td>Mainframe DevOps engineer</td><td>Very strong</td><td>Zowe, Git, Jenkins, DBB. Fewer candidates, steady demand</td></tr><tr><td>Release / build engineer</td><td>Strong</td><td>Pipelines and change management</td></tr><tr><td>SRE / production engineer</td><td>Good</td><td>Your incident experience counts</td></tr><tr><td>Cloud DevOps engineer</td><td>Good with projects</td><td>Needs cloud and Kubernetes proof</td></tr><tr><td>Platform engineer</td><td>Stretch</td><td>Usually needs deeper software skills</td></tr></tbody></table></div>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not undersell L1. Do not oversell either: be clear that you are moving from operating systems to engineering them, and show projects that prove it.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Why are you moving from L1 support to DevOps?\" Say you saw the same failures repeat, learned that automation removes them, and built pipelines and scripts to prove it. Mention one concrete project.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> List five tasks you repeated every month. For each, write the first script command you would use to automate it.</p>"
  ].join(""),
  "mins": 2
};
D.quiz.D02 = [
  ["What is toil?", "Manual, repetitive, automatable operational work that grows with the service and gives no lasting value."],
  ["What is an error budget?", "The amount of unreliability a service is allowed under its SLO, spent on releases and risk."],
  ["How does ITIL change management relate to a CI/CD pipeline?", "The pipeline can enforce the same approvals and audit trail automatically, with a record of every change."]
];
