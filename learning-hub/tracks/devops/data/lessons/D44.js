// D44: Incident management, on-call and blameless postmortems
D.lessons.D44 = {
  "title": "Incident management, on-call and blameless postmortems",
  "summary": "Run incidents calmly: roles, severity, communication, runbooks, escalation and learning afterwards.",
  "lead": "This is where your L1 years pay off. Real incident response is organised calm. Learn the vocabulary and structure that modern companies use.",
  "html": [
    "<h3>The incident lifecycle</h3>\n",
    "<p><strong>Detect, triage, mitigate, resolve, review.</strong> Notice the order: <strong>mitigate first</strong> (stop the pain: roll back, fail over, scale up, disable a feature), investigate root cause afterwards.</p>\n",
    "<h3>Severity levels</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Level</th><th>Typical meaning</th><th>Response</th></tr></thead><tbody><tr><td>SEV1</td><td>major outage or data loss, many users</td><td>page everyone needed, incident commander, executive updates</td></tr><tr><td>SEV2</td><td>significant degradation</td><td>page the on-call team, status updates</td></tr><tr><td>SEV3</td><td>minor, workaround exists</td><td>ticket in working hours</td></tr><tr><td>SEV4</td><td>cosmetic</td><td>backlog</td></tr></tbody></table></div>\n",
    "<p>Agree definitions in advance with business impact examples.</p>\n",
    "<h3>Roles in a larger incident</h3>\n",
    "<ul><li><strong>Incident commander (IC)</strong>: coordinates, decides, delegates; does not fix things personally.</li><li><strong>Operations/tech lead</strong>: drives the technical investigation.</li><li><strong>Communications lead</strong>: updates stakeholders and the status page on a regular rhythm.</li><li><strong>Scribe</strong>: records a timeline in the incident channel.</li></ul>\n",
    "<p>Use one channel (Slack or Teams) per incident, with a pinned summary.</p>\n",
    "<h3>First ten minutes checklist</h3>\n",
    "<ol><li>Acknowledge the alert; say you are on it.</li><li>Assess impact: who and what is affected? Check dashboards and the golden signals.</li><li><strong>Ask \"what changed?\"</strong> Deployments, config, feature flags, certificates, dependencies, traffic.</li><li>Declare severity; page help early rather than late.</li><li>Mitigate with the safest action, usually rollback.</li><li>Communicate: \"We are investigating elevated errors on checkout; next update in 30 minutes.\"</li><li>Verify recovery with metrics, not feelings.</li></ol>\n",
    "<h3>Runbooks</h3>\n",
    "<p>A runbook is a tested, step-by-step guide for a known alert: symptom, dashboards, likely causes, commands, rollback, escalation contacts. Link it from every alert. Better still, automate repetitive steps (<strong>ChatOps</strong> commands, auto-remediation scripts) and keep the runbook for judgement calls. Your shift handover notes and procedures are the raw material.</p>\n",
    "<h3>On-call practice</h3>\n",
    "<ul><li>Rotation of 5 or more people, handover meetings, fair compensation and time off after heavy nights.</li><li>Tools: PagerDuty, Opsgenie, Grafana OnCall, Squadcast for schedules, escalation policies and mobile paging.</li><li>Escalation: primary, then secondary, then manager after set timeouts.</li><li>Protect people: noisy alerts burn out teams. Count pages per shift and reduce them.</li></ul>\n",
    "<h3>Blameless postmortems</h3>\n",
    "<p>After significant incidents write a postmortem within a few days. <strong>Blameless</strong> means focusing on system and process failures, not individuals, because people acted reasonably with the information they had. Template:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Section</th><th>Content</th></tr></thead><tbody><tr><td>Summary</td><td>what happened, impact, duration</td></tr><tr><td>Timeline</td><td>detection to resolution, with timestamps</td></tr><tr><td>Root causes and contributing factors</td><td>technical and organisational (use \"5 whys\")</td></tr><tr><td>What went well, what went badly, where we got lucky</td><td>honest review</td></tr><tr><td>Action items</td><td>owners and due dates, tracked to completion</td></tr></tbody></table></div>\n",
    "<p>The aim is learning and prevention; actions without owners are wishes.</p>\n",
    "<h3>Problem versus incident (ITIL link)</h3>\n",
    "<p>An incident is restoration of service; a <strong>problem</strong> is the underlying cause managed to prevent recurrence. SRE postmortem actions are your problem-management records.</p>\n",
    "<h3>Worked example: a bad deploy at 14:03</h3>\n",
    "<ol><li>14:05 alert: error rate above 5% for 5 minutes. Primary on-call acknowledges.</li><li>14:07 dashboards show errors started at 14:03; the deploy log shows <code>orders v2.8.0</code> rolled out at 14:03.</li><li>14:09 SEV2 declared; rollback started with <code>kubectl rollout undo</code> (or Argo CD revert).</li><li>14:13 error rate returns to baseline; confirmed over 10 minutes.</li><li>14:30 update posted. Next day: postmortem finds a missing database index in a new query and no canary stage; actions: add canary step, add query-plan check to the pipeline.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not change many things at once while firefighting. Make one change, observe, record it in the timeline.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Tell me about a major incident you handled.\" Use STAR: situation, task, action, result. Stress impact, communication, mitigation first, and the prevention work you drove afterwards. Prepare two real stories from your L1 years.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write a postmortem for the worst incident you remember, in blameless style, with three action items that could be automated.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D44 = [
  ["Why mitigate before finding root cause?", "Restoring service reduces user impact; the deeper investigation can continue safely afterwards."],
  ["What is the incident commander's job?", "To coordinate and make decisions, not to personally debug."],
  ["What does blameless mean?", "Reviews examine systems and processes rather than blaming individuals."]
];
