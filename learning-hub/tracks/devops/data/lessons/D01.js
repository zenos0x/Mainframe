// D01: What DevOps is and why it exists
D.lessons.D01 = {
  "title": "What DevOps is and why it exists",
  "summary": "DevOps is a way of working that joins development and operations so software reaches users quickly, safely and repeatedly.",
  "lead": "DevOps is not a tool or a job title. It is a set of habits, practices and tools that shorten the time from an idea to working software in production, while keeping it stable.",
  "html": [
    "<h3>The problem DevOps solves</h3>\n",
    "<p>In the traditional model, developers write code and \"throw it over the wall\" to an operations team that runs it. Developers are rewarded for change (new features); operations is rewarded for stability (no outages). These goals collide, so releases become rare, large, risky and painful. A release that happens twice a year has thousands of changes in it, and when something breaks nobody knows which change caused it.</p>\n",
    "<p>DevOps removes the wall. One team (or closely linked teams) owns a service from design to production support, automates the repetitive work, and releases small changes often. Small changes are easier to test, easier to understand and easier to undo.</p>\n",
    "<h3>The CALMS framework</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Letter</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td>C</td><td>Culture</td><td>Shared ownership, blameless reviews, no \"not my job\"</td></tr><tr><td>A</td><td>Automation</td><td>Build, test, deploy and provision without manual steps</td></tr><tr><td>L</td><td>Lean</td><td>Small batches, limit work in progress, remove waste</td></tr><tr><td>M</td><td>Measurement</td><td>Track deployment frequency, failures, recovery time</td></tr><tr><td>S</td><td>Sharing</td><td>Documentation, runbooks, open pull requests, demos</td></tr></tbody></table></div>\n",
    "<h3>The DevOps lifecycle</h3>\n",
    "<p>The lifecycle is usually drawn as an infinity loop: <strong>Plan, Code, Build, Test, Release, Deploy, Operate, Monitor</strong>, and then monitoring feeds the next Plan. Everything you learn in this hub fits a stage of that loop.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Stage</th><th>What happens</th><th>Tools you will learn</th></tr></thead><tbody><tr><td>Plan</td><td>Work is tracked as small items</td><td>Jira, GitHub Issues, Azure Boards</td></tr><tr><td>Code</td><td>Source is versioned and reviewed</td><td>Git, GitHub, GitLab</td></tr><tr><td>Build and test</td><td>Every change is compiled and tested automatically</td><td>Jenkins, GitHub Actions, Maven</td></tr><tr><td>Release and deploy</td><td>Packaged artifacts are shipped to environments</td><td>Docker, Kubernetes, Helm, Argo CD</td></tr><tr><td>Provision</td><td>Servers and networks are created from code</td><td>Terraform, Ansible</td></tr><tr><td>Operate and monitor</td><td>Health, logs and alerts feed back to the team</td><td>Prometheus, Grafana, ELK</td></tr></tbody></table></div>\n",
    "<h3>The four DORA metrics</h3>\n",
    "<p>The DevOps Research and Assessment (DORA) programme found that four measures predict how well a software team performs:</p>\n",
    "<ul><li><strong>Deployment frequency</strong>: how often you release to production.</li><li><strong>Lead time for changes</strong>: time from commit to running in production.</li><li><strong>Change failure rate</strong>: percentage of releases that cause a failure needing a fix or rollback.</li><li><strong>Time to restore service</strong>: how long recovery takes after an incident.</li></ul>\n",
    "<h3>Worked example: the same change, two ways</h3>\n",
    "<p>A bank needs to add a field to a customer screen.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th></th><th>Traditional</th><th>DevOps</th></tr></thead><tbody><tr><td>Wait for release window</td><td>3 months</td><td>none</td></tr><tr><td>Testing</td><td>Manual test cycle, 2 weeks</td><td>Automated tests run in 8 minutes on every commit</td></tr><tr><td>Deployment</td><td>Weekend change, 12 manual steps</td><td>Pipeline deploys in 10 minutes</td></tr><tr><td>If it fails</td><td>Restore from backup, hours of downtime</td><td>Pipeline rolls back in 2 minutes</td></tr><tr><td>Lead time</td><td>About 100 days</td><td>Under 1 day</td></tr></tbody></table></div>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> \"DevOps engineer\" job ads often mean \"the person who owns the CI/CD pipeline and cloud infrastructure\". The title varies (SRE, platform engineer, release engineer), so read the responsibilities, not the title.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is DevOps?\" Answer in one breath: a culture and set of practices that unite development and operations, using automation and fast feedback to ship small changes frequently and reliably. Then name CI/CD, infrastructure as code and monitoring.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write down how a change reaches production in your current job, step by step. Mark each step manual or automated. This list is your personal DevOps backlog.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D01 = [
  ["Name the four DORA metrics.", "Deployment frequency, lead time for changes, change failure rate and time to restore service."],
  ["Why are small, frequent releases safer than large, rare ones?", "Each change is easier to test and understand, and when something breaks the cause is easy to find and undo."],
  ["What does the C in CALMS stand for and why does it come first?", "Culture. Tools without shared ownership and trust do not produce DevOps results."]
];
