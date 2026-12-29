// D55: Capstone projects: prove it with working systems
D.lessons.D55 = {
  "title": "Capstone projects: prove it with working systems",
  "summary": "Three portfolio projects (cloud-native, infrastructure and mainframe DevOps) with requirements, architecture and a demo script.",
  "lead": "Hiring managers trust evidence more than certificates. Three small but complete projects, public on GitHub with clear READMEs and diagrams, turn \"learning DevOps\" into \"has done DevOps\".",
  "html": [
    "<h3>How to build them</h3>\n",
    "<ul><li>One repository per project, with a README that explains the problem, architecture diagram, how to run it and what you learned.</li><li>Everything as code: application, pipeline, infrastructure, dashboards.</li><li>Make them <strong>reproducible</strong> (one command to create, one to destroy) and <strong>cheap</strong> (use free tiers, tear down after demos).</li><li>Record a 3 to 5 minute screen capture of each for your profile.</li></ul>\n",
    "<h3>Project A: Cloud-native delivery platform</h3>\n",
    "<p><strong>Goal:</strong> a small web API (any language) delivered through a full pipeline to Kubernetes.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Layer</th><th>Requirements</th></tr></thead><tbody><tr><td>Code</td><td>API with unit tests, Dockerfile (multi-stage, non-root)</td></tr><tr><td>CI</td><td>GitHub Actions: lint, test, build, scan (Trivy, gitleaks), push to registry</td></tr><tr><td>CD</td><td>Argo CD syncing a config repo with Kustomize overlays for dev and prod</td></tr><tr><td>Infra</td><td>Terraform creates a managed cluster (EKS, AKS or GKE) or a local kind cluster, with remote state</td></tr><tr><td>Observability</td><td>kube-prometheus-stack, a Grafana dashboard with golden signals, two alert rules</td></tr><tr><td>Security</td><td>OIDC to the cloud, no stored keys, NetworkPolicy, resource limits</td></tr><tr><td>Docs</td><td>architecture diagram, runbook, SLO definition</td></tr></tbody></table></div>\n",
    "<p><strong>Stretch:</strong> canary releases with Argo Rollouts, cert-manager TLS, Gateway API routing.</p>\n",
    "<h3>Project B: Multi-cloud infrastructure with IaC</h3>\n",
    "<p><strong>Goal:</strong> the same secure three-tier network and compute layout on two clouds, driven by Terraform and Ansible.</p>\n",
    "<ul><li>Terraform modules for network (VPC or VNet), compute, database and load balancer, deployed to AWS and Azure (or GCP) from one repository.</li><li>Ansible role to harden and configure the servers, with Molecule tests.</li><li>Pipeline: <code>fmt</code>, <code>validate</code>, Checkov scan, <code>plan</code> posted on pull requests, approved <code>apply</code>.</li><li>Cost estimate with Infracost in the pull request.</li><li>DR drill: destroy and rebuild in a second region and document timings (RTO).</li></ul>\n",
    "<p>This shows IaC, multi-cloud, security and cost awareness together.</p>\n",
    "<h3>Project C: Mainframe DevOps pipeline</h3>\n",
    "<p><strong>Goal:</strong> a mainframe application delivered by a modern pipeline. Use IBM Z Xplore, an IBM Wazi trial or your employer's sandbox where permitted. Never use real production code or data from your employer.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Step</th><th>Requirements</th></tr></thead><tbody><tr><td>Source</td><td>COBOL program, copybook and JCL (the IBM sample MortgageApplication is a good start) in Git with correct encoding settings</td></tr><tr><td>Build</td><td>DBB and zAppBuild (full and impact builds), or Zowe-driven compile JCL if DBB is not available</td></tr><tr><td>Test</td><td>COBOL Check or zUnit tests plus a golden-file batch regression</td></tr><tr><td>Pipeline</td><td>Jenkins or GitHub Actions using Zowe CLI, with a notification step</td></tr><tr><td>Deploy</td><td>Ansible <code>ibm.ibm_zos_core</code> playbook that copies, submits and verifies</td></tr><tr><td>Observability</td><td>a dashboard fed from job results (return codes and elapsed time)</td></tr><tr><td>Docs</td><td>before-and-after lead time comparison and your operational runbook</td></tr></tbody></table></div>\n",
    "<p><strong>Stretch:</strong> expose a program through a REST API and call it from Project A's service; propagate a trace ID.</p>\n",
    "<h3>Project quality checklist</h3>\n",
    "<ul><li>Clear README with a diagram (draw.io, Mermaid or Excalidraw).</li><li>One-command setup and teardown documented.</li><li>Secrets handled correctly; no keys in Git.</li><li>Tests and a green badge in the README.</li><li>A \"what I would improve\" section: honesty about limits shows maturity.</li><li>Commit history that tells a story, with pull requests even on solo work.</li></ul>\n",
    "<h3>Worked example: a README that sells</h3>\n",
    "<p>Title: \"Payments API delivery platform\". First paragraph: problem and result (\"deploys in 6 minutes, rolls back in 90 seconds\"). Then a diagram, a table of tools and why, setup in five commands, screenshots of the dashboard and pipeline, the SLO, and a short \"Lessons learned\" list. A reviewer should understand the project in two minutes.</p>\n",
    "<h3>Timeline suggestion</h3>\n",
    "<p>Start Project A in week 14, Project B in week 19 and Project C in weeks 22 to 23; polish all three in week 24.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not copy tutorial projects unchanged. Change the application, add a unique requirement and explain your decisions; interviewers will probe.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Project C is your differentiator. A candidate who shows a running pipeline for COBOL, with Zowe and Ansible, stands out immediately.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Walk me through a project you built.\" Problem, architecture, key decisions and trade-offs, something that broke and how you fixed it, results, what you would improve.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create the three repositories now with README skeletons and a task list so progress is visible from the start.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D55 = [
  ["Why public repositories?", "They are verifiable evidence of skills that recruiters and interviewers can inspect."],
  ["What makes a project credible?", "Reproducibility, automation, tests, security hygiene and honest documentation."],
  ["What should a README start with?", "The problem solved and the measurable result."]
];
