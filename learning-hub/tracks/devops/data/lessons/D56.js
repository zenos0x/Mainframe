// D56: Resume, LinkedIn and your story for a 10+ year L1 professional
D.lessons.D56 = {
  "title": "Resume, LinkedIn and your story for a 10+ year L1 professional",
  "summary": "Reframe a long operations career as automation, reliability and delivery experience, with bullet formulas and keywords.",
  "lead": "Your career is an asset if you present it as outcomes and growing engineering skill. Recruiters spend seconds scanning; make them count.",
  "html": [
    "<h3>The core message</h3>\n",
    "<p>\"10+ years keeping critical financial systems running, now engineering the automation that keeps them running: CI/CD, infrastructure as code, cloud and mainframe DevOps.\" Avoid sounding like someone who wants to leave operations; you are <strong>extending</strong> it.</p>\n",
    "<h3>Resume structure (two pages maximum)</h3>\n",
    "<ol><li><strong>Headline and summary</strong> (3 to 4 lines): role you target, years, 3 to 4 headline skills, domain.</li><li><strong>Skills</strong> grouped: Cloud (AWS, Azure, GCP), CI/CD (GitHub Actions, Jenkins), Containers (Docker, Kubernetes, Helm, Argo CD), IaC (Terraform, Ansible), Observability (Prometheus, Grafana), Scripting (Bash, Python), Mainframe (z/OS, JCL, COBOL basics, Db2, CICS, Zowe, DBB).</li><li><strong>Projects</strong> (three capstones, one line of outcome each, links).</li><li><strong>Experience</strong>, reverse chronological, with outcome bullets.</li><li><strong>Certifications and education</strong>.</li></ol>\n",
    "<h3>Bullet formula</h3>\n",
    "<p><strong>Action verb + what + how (tools) + measurable result.</strong></p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Weak</th><th>Strong</th></tr></thead><tbody><tr><td>Monitored batch jobs and raised tickets</td><td>Monitored a 2,000-job nightly cycle for a retail bank, cutting missed SLA windows from 6 to 1 per quarter through escalation redesign</td></tr><tr><td>Restarted failed jobs</td><td>Automated restart and clean-up of 14 recurring job failures with Bash and Zowe CLI, saving about 9 hours per week of manual toil</td></tr><tr><td>Followed change process</td><td>Introduced a Git-based pipeline with automated tests for JCL changes, reducing change lead time from 10 days to 3</td></tr><tr><td>Handled incidents</td><td>Led P1 incident bridges (about 40 a year), restoring service within SLA and writing blameless postmortems adopted by three teams</td></tr></tbody></table></div>\n",
    "<p>Use your real numbers; estimate honestly if exact data is missing (\"approximately\"). Do not claim tools you have not used; list lab and project experience as such.</p>\n",
    "<h3>Keyword matching</h3>\n",
    "<p>Applicant tracking systems and recruiters search for terms in the job description. For each application, mirror important keywords truthfully (Kubernetes, Terraform, CI/CD, AWS, incident management). Keep a master resume and tailor a version per role family: Mainframe DevOps, Cloud DevOps/SRE, Release engineering.</p>\n",
    "<h3>Handling the \"L1\" label</h3>\n",
    "<p>Titles at L1 often undersell the work. Describe <strong>scope and responsibility</strong>: number of systems, transactions, users, regions, on-call duties, tools (schedulers, monitoring, ITSM), automation you wrote (REXX, scripts), and training you delivered. If you led shifts or mentored, say so. Your title can stay accurate while bullets show engineering behaviour.</p>\n",
    "<h3>LinkedIn</h3>\n",
    "<ul><li>Headline: \"DevOps and SRE | Mainframe DevOps | AWS, Kubernetes, Terraform | 10+ years in critical production operations\".</li><li>About section: first two lines tell the story and target roles; then 3 to 4 proof points and a link to GitHub.</li><li>Featured: your three project repositories and one write-up.</li><li>Activity: share one learning post a week (what you built, a failure you debugged). It signals real engagement.</li><li>Turn on \"Open to work\" for recruiters only if you prefer discretion.</li><li>Collect recommendations from managers and colleagues.</li></ul>\n",
    "<h3>GitHub profile</h3>\n",
    "<p>Pin the three projects, use a profile README with a short bio and links, keep commits regular and messages clean.</p>\n",
    "<h3>Elevator pitch (30 seconds)</h3>\n",
    "<p>\"I have more than ten years running business-critical mainframe batch and online systems. I got tired of fixing the same failures manually, so I learned Linux, Python, Git, Docker, Kubernetes, Terraform and CI/CD and built pipelines that automate delivery and recovery, including a Git and Zowe based pipeline for COBOL. I want to join a team where I can apply that blend of operations discipline and automation.\"</p>\n",
    "<h3>Worked example: rewriting one role</h3>\n",
    "<p>Before: \"L1 support engineer, Bank X, 2014 to present. Monitoring batch, job reruns, escalating issues.\" After: \"Senior production support engineer, Bank X (2014 to present). Operated a 2,000-job nightly cycle across z/OS and distributed systems; led P1 bridges; automated recurring job recoveries (Bash, REXX, Zowe CLI), saving about 9 hours weekly; built Grafana dashboards of job duration and RC trends; trained 12 new joiners. Tools: CA-7, ServiceNow, Splunk, Git, Jenkins (lab).\"</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not paste a job description's buzzwords without evidence. Every skill on the resume can be asked about in an interview.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Why should we hire you over someone with direct DevOps experience?\" Proven judgement in production under pressure, deep knowledge of a platform few engineers know, plus demonstrated automation and cloud skills through public projects, so you ramp quickly and reduce risk.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write ten outcome bullets from your career using the formula, then pick the best six for the resume.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D56 = [
  ["What is the bullet formula?", "Action verb, what you did, tools used, measurable result."],
  ["How do you tailor a resume to a job?", "Mirror the true keywords from the job description and reorder skills and projects to match its priorities."],
  ["How should you describe L1 work?", "By scope, outcomes and automation delivered, not by the level label."]
];
