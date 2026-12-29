// D58: DevOps interview rehearsal: technical, scenario and behavioural
D.lessons.D58 = {
  "title": "DevOps interview rehearsal: technical, scenario and behavioural",
  "summary": "How interviews are structured, a question bank approach, live troubleshooting, system design and the STAR method.",
  "lead": "A DevOps interview tests breadth (many tools), depth (one or two areas in detail) and judgement (how you act when things break). Practise out loud.",
  "html": [
    "<h3>Typical stages</h3>\n",
    "<ol><li>Recruiter screen: motivation, salary, notice period, location.</li><li>Technical screen (45 to 60 minutes): fundamentals across Linux, networking, Git, CI/CD, containers, cloud.</li><li>Hands-on exercise: write a Dockerfile or pipeline, fix a broken script, or troubleshoot a broken server or cluster live.</li><li>System design or architecture discussion.</li><li>Behavioural round with a manager: incidents, conflict, ownership.</li><li>Final round with leadership or peers.</li></ol>\n",
    "<p>Take-home tasks may ask you to build a small pipeline; follow the brief and document clearly.</p>\n",
    "<h3>The question families</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Area</th><th>Sample questions</th></tr></thead><tbody><tr><td>Linux</td><td>A server is slow: what do you check? How do you find what uses disk space? Explain file permissions.</td></tr><tr><td>Networking</td><td>What happens when you type a URL? Troubleshoot a timeout. Explain subnets and NAT.</td></tr><tr><td>Git</td><td>Merge versus rebase; recover a lost commit; branching strategy.</td></tr><tr><td>CI/CD</td><td>Design a pipeline; how do you avoid secrets in logs; rollback strategy.</td></tr><tr><td>Docker</td><td>Image versus container; reduce image size; why PID 1 matters.</td></tr><tr><td>Kubernetes</td><td>Pod stuck Pending; Deployment versus StatefulSet; how Services work; probes; RBAC.</td></tr><tr><td>IaC</td><td>State file purpose; modules; handling drift; Terraform versus Ansible.</td></tr><tr><td>Cloud</td><td>HA design; IAM least privilege; cost reduction; VPC design.</td></tr><tr><td>Observability and SRE</td><td>SLIs and SLOs; alert design; incident walkthrough.</td></tr><tr><td>Security</td><td>Secrets management; image scanning; shift left.</td></tr><tr><td>Mainframe DevOps</td><td>Git for COBOL; DBB; Zowe; deploying with Db2 bind and CICS refresh.</td></tr></tbody></table></div>\n",
    "<h3>Live troubleshooting method</h3>\n",
    "<p>Say your reasoning aloud: <strong>clarify, hypothesise, test, narrow</strong>.</p>\n",
    "<ol><li>Clarify symptoms and impact: what, since when, who is affected, what changed?</li><li>Check the golden signals and recent deployments.</li><li>Walk the layers: client, DNS, network, load balancer, service, application, dependencies, infrastructure.</li><li>Use evidence from commands and logs, and name each command you would run.</li><li>Mitigate first (rollback, scale), then find root cause.</li><li>Close with prevention: monitoring, tests, runbook.</li></ol>\n",
    "<p>Interviewers care more about your structure than guessing the answer immediately.</p>\n",
    "<h3>System design in DevOps interviews</h3>\n",
    "<p>Prompt example: \"Design a CI/CD and hosting platform for 30 microservices on AWS.\" Cover: Git workflow, pipeline stages, artifact and image registry, environments, Kubernetes or ECS, IaC, secrets, observability, security scanning, rollbacks, DR, cost, and how you would migrate teams gradually. Draw boxes, state assumptions, discuss trade-offs and ask clarifying questions first.</p>\n",
    "<h3>Behavioural questions with STAR</h3>\n",
    "<p><strong>S</strong>ituation, <strong>T</strong>ask, <strong>A</strong>ction, <strong>R</strong>esult. Prepare six stories from your career:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Theme</th><th>Prompt</th></tr></thead><tbody><tr><td>Major incident</td><td>the worst outage you handled</td></tr><tr><td>Automation</td><td>a repetitive task you eliminated</td></tr><tr><td>Conflict</td><td>disagreement with a developer or manager</td></tr><tr><td>Learning</td><td>something you learned quickly under pressure</td></tr><tr><td>Mistake</td><td>a time you caused a problem and what changed</td></tr><tr><td>Leadership</td><td>mentoring or leading without authority</td></tr></tbody></table></div>\n",
    "<p>Keep each to two minutes and end with a number or a lasting change.</p>\n",
    "<h3>Questions to ask them</h3>\n",
    "<p>How are releases done today? What is the on-call load and rotation? What does the team want improved in the first six months? How do you measure delivery performance? What is the balance between project and toil? These show maturity and help you judge the job.</p>\n",
    "<h3>Mainframe-specific preparation</h3>\n",
    "<p>Be ready to explain COBOL build dependencies, why encoding matters, how you would pilot Git on a large application, how to get skeptical long-serving staff on board, and how compliance requirements are met by pipelines. Your credibility with mainframe teams is your edge.</p>\n",
    "<h3>Worked example: a 60-second answer</h3>\n",
    "<p>Question: \"A deployment succeeded but users report errors.\" Answer: \"First I confirm impact and timing from dashboards: error rate and latency since the deploy. I check what changed in this release and any config or dependency changes. If the evidence points to the deploy, I roll back through the pipeline or Argo CD to restore service, then compare logs and traces between versions to find the cause, and add a test or a canary stage so the pipeline catches it next time. I would also update the runbook and write a short blameless postmortem.\"</p>\n",
    "<h3>Practice plan</h3>\n",
    "<p>Use this hub's Interview prep tab daily; record yourself answering; do two live mock interviews a week from week 20; complete one practical exercise per day on a fresh VM or kind cluster to keep commands fluent.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not bluff. Say \"I have not used that in production, but here is how I would approach it and what I built in my lab\". Honest depth beats fake breadth.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is your strongest area and your weakest?\" Strongest: production operations and incident handling. Weakest: breadth of production experience with cloud-native tooling, which you are closing through named projects and certificates.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Run a full mock interview with a friend or a recording: five technical questions, one troubleshooting scenario, one design prompt and two STAR stories.</p>"
  ].join(""),
  "mins": 4
};
D.quiz.D58 = [
  ["What does STAR stand for?", "Situation, Task, Action, Result."],
  ["What is the first step of troubleshooting in an interview?", "Clarify impact and what changed before diving into commands."],
  ["Why ask the interviewer questions?", "It shows ownership and helps you evaluate whether the role fits you."]
];
