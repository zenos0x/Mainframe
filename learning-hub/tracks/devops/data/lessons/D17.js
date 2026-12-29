// D17: CI/CD concepts and pipeline design
D.lessons.D17 = {
  "title": "CI/CD concepts and pipeline design",
  "summary": "What continuous integration, delivery and deployment mean, and how a good pipeline is shaped.",
  "lead": "A pipeline is a repeatable, automated path from commit to production. Master the design ideas first; every tool (Jenkins, GitHub Actions, GitLab CI, Azure Pipelines) expresses them in a slightly different language.",
  "html": [
    "<h3>The three terms</h3>\n",
    "<ul><li><strong>Continuous Integration (CI)</strong>: developers merge to a shared branch often, and each merge triggers an automatic build and test run.</li><li><strong>Continuous Delivery (CD)</strong>: every change that passes the pipeline is always ready to release; a human presses the button.</li><li><strong>Continuous Deployment</strong>: every passing change goes to production automatically, no button.</li></ul>\n",
    "<h3>Anatomy of a pipeline</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Stage</th><th>Purpose</th><th>Typical checks</th></tr></thead><tbody><tr><td>Source</td><td>Trigger on push, pull request, tag or schedule</td><td>branch rules</td></tr><tr><td>Build</td><td>Compile or package</td><td>build tool, Docker image</td></tr><tr><td>Test</td><td>Prove it works</td><td>unit, integration tests</td></tr><tr><td>Quality and security</td><td>Catch problems early</td><td>lint, SAST, dependency scan, coverage gate</td></tr><tr><td>Package and publish</td><td>Store a versioned <strong>artifact</strong></td><td>registry, repository</td></tr><tr><td>Deploy to test, staging, production</td><td>Release the same artifact</td><td>scripts, Helm, Terraform</td></tr><tr><td>Verify</td><td>Confirm health</td><td>smoke tests, monitoring</td></tr></tbody></table></div>\n",
    "<h3>Principles of good pipelines</h3>\n",
    "<ol><li><strong>Build once, deploy many.</strong> The artifact tested in staging must be the exact one released to production; never rebuild per environment. Differences come from configuration, not code.</li><li><strong>Fail fast.</strong> Cheap checks (lint, unit tests) first, slow ones later.</li><li><strong>Everything as code.</strong> The pipeline definition lives in the repo next to the application.</li><li><strong>Keep it fast.</strong> Under 10 minutes for the commit stage; otherwise people stop waiting for it.</li><li><strong>Make it repeatable.</strong> Same inputs, same result; pin versions of tools and base images.</li><li><strong>Keep secrets out.</strong> Store them in the platform's secret store or a vault, never in the repo.</li><li><strong>Visible.</strong> Anyone can see whether the build is green and why it failed.</li></ol>\n",
    "<h3>The test pyramid</h3>\n",
    "<p>Many fast <strong>unit tests</strong> at the bottom, fewer <strong>integration tests</strong> in the middle, a small number of slow <strong>end-to-end tests</strong> at the top. An upside-down pyramid makes pipelines slow and flaky.</p>\n",
    "<h3>Environments and promotion</h3>\n",
    "<p>A typical path: dev, test, staging (production-like), production. <strong>Promotion</strong> moves the same artifact up the chain, with approvals between stages where policy needs them.</p>\n",
    "<h3>Triggers</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Trigger</th><th>Example use</th></tr></thead><tbody><tr><td>Push or pull request</td><td>build and test</td></tr><tr><td>Tag such as <code>v1.2.0</code></td><td>release</td></tr><tr><td>Schedule (cron)</td><td>nightly security scan</td></tr><tr><td>Manual</td><td>production deploy button</td></tr><tr><td>Webhook or another pipeline</td><td>chained jobs</td></tr></tbody></table></div>\n",
    "<h3>Worked example: a pipeline for a Python service</h3>\n",
    "<ol><li>On pull request: install dependencies, run <code>flake8</code> and <code>pytest</code>, build the Docker image but do not push.</li><li>On merge to <code>main</code>: do the same, push the image tagged with the commit SHA, deploy to staging, run smoke tests.</li><li>On tag <code>v*</code>: promote the same image to production after a manual approval.</li></ol>\n",
    "<p>Note step 3 re-uses the image from step 2; nothing is rebuilt.</p>\n",
    "<h3>Metrics</h3>\n",
    "<p>Measure build duration, success rate, flaky-test count and the DORA four. They tell you where to improve.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> A pipeline that is often red and ignored is worse than none. Fix or delete flaky tests quickly.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Your nightly batch cycle is a pipeline: ordered jobs, return-code gates and restart points. CI/CD applies the same discipline to software delivery.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"CI versus CD?\" CI automatically builds and tests every integrated change; CD keeps every passing build releasable (delivery) or releases it automatically (deployment).</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Draw your ideal pipeline for an application you know, listing each stage and what makes the build fail.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D17 = [
  ["What does \"build once, deploy many\" mean?", "One artifact is built and promoted unchanged through every environment; only configuration differs."],
  ["Delivery versus deployment?", "Delivery needs a human approval to release; deployment releases automatically."],
  ["Why put fast tests first?", "Failing quickly gives developers feedback sooner and saves compute."]
];
