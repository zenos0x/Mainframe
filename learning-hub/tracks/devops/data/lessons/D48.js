// D48: The mainframe DevOps landscape
D.lessons.D48 = {
  "title": "The mainframe DevOps landscape",
  "summary": "Why mainframe delivery is different, what a modern toolchain looks like and where you fit with your L1 background.",
  "lead": "Mainframes run huge shares of banking and insurance transactions, and their delivery process is often the slowest part of the business. Modernising it is a career niche with strong demand and few qualified people, and you already know the platform.",
  "html": [
    "<h3>Why mainframe delivery has been slow</h3>\n",
    "<ul><li>Source in PDS libraries or a change tool (Endevor, ChangeMan ZMF), not Git.</li><li>Manual promotion through DEV, QA, PROD with ticket approvals.</li><li>Builds on the host via JCL compile and link-edit procedures, usually by hand or by change-tool processors.</li><li><strong>Dependencies are hidden:</strong> a copybook change should recompile every program that uses it; teams often guess.</li><li>Testing is mostly manual, in shared environments with scheduled batch windows.</li><li>Releases are few and large, timed to change freezes.</li></ul>\n",
    "<p>The result is long lead times, even though the code is stable and the platform is highly reliable.</p>\n",
    "<h3>The modern toolchain</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Stage</th><th>Traditional</th><th>Modern</th></tr></thead><tbody><tr><td>Edit</td><td>ISPF</td><td>VS Code with IBM Z Open Editor, Code4z, Zowe Explorer, IBM Developer for z/OS (Eclipse)</td></tr><tr><td>Source control</td><td>PDS, Endevor, ChangeMan</td><td><strong>Git</strong> (GitHub, GitLab, Bitbucket)</td></tr><tr><td>Build</td><td>JCL procs, change tool processors</td><td><strong>IBM Dependency Based Build (DBB)</strong> with zAppBuild</td></tr><tr><td>Test</td><td>manual runs</td><td>unit tests (zUnit, COBOL Check), API and integration tests (Galasa, Zowe CLI scripts)</td></tr><tr><td>Pipeline</td><td>none or scheduler</td><td>Jenkins, GitLab CI, GitHub Actions, Azure DevOps</td></tr><tr><td>Package and deploy</td><td>promotion through libraries</td><td>package, then IBM DevOps Deploy (UrbanCode Deploy), Wazi Deploy or Ansible</td></tr><tr><td>Automate operations</td><td>REXX, scheduler</td><td>Ansible with the z/OS collections, Zowe CLI scripts</td></tr><tr><td>Observe</td><td>OMEGAMON, SMF reports</td><td>metrics and logs streamed to Splunk, Elastic, Grafana or Instana</td></tr></tbody></table></div>\n",
    "<p>Vendor names and offerings change often; always confirm current products on the vendor sites, but the pattern stays the same: Git, build, test, package, deploy, monitor.</p>\n",
    "<h3>Principles that carry over</h3>\n",
    "<ol><li>Keep source in Git and treat it as the only truth.</li><li>Build with a tool that knows dependencies, and build <strong>once</strong>.</li><li>Automate tests; start with the most valuable batch and online regression cases.</li><li>Package the build output and promote that same package between environments.</li><li>Deploy through scripts and tools, not by hand.</li><li>Keep an audit trail (commits, approvals, build logs) for compliance.</li></ol>\n",
    "<h3>What is different from distributed DevOps</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Topic</th><th>Mainframe consideration</th></tr></thead><tbody><tr><td>Encoding</td><td>EBCDIC on z/OS, UTF-8 in Git; use file tags and <code>.gitattributes</code></td></tr><tr><td>Build output</td><td>load modules, DBRMs, CICS definitions, not containers</td></tr><tr><td>Deployment extras</td><td>Db2 BIND, CICS NEWCOPY or PHASEIN, MQ and scheduler definitions</td></tr><tr><td>Environments</td><td>LPARs and shared subsystems; test regions are scarce</td></tr><tr><td>Scale</td><td>millions of lines of COBOL, thousands of programs</td></tr><tr><td>Culture</td><td>long-tenured teams, strict change control, risk aversion; respect and engage them</td></tr><tr><td>Skills</td><td>combined z/OS and DevOps knowledge is rare</td></tr></tbody></table></div>\n",
    "<h3>Maturity journey</h3>\n",
    "<ol><li>Source in Git, edit in VS Code or IDz.</li><li>Automated build with DBB, run by a pipeline.</li><li>Automated unit and integration tests.</li><li>Automated packaging and deployment to test, then production with approvals.</li><li>Metrics (lead time, change failure rate) and continuous improvement.</li></ol>\n",
    "<p>Few shops are at step 5; most are at steps 1 to 3. You can add value at every step.</p>\n",
    "<h3>Where your L1 experience helps</h3>\n",
    "<p>You know the batch cycle, JCL, abends, scheduler dependencies, change windows and how production really breaks. DevOps teams on the mainframe often have developers who have never operated a production batch cycle. You can write the <strong>operational acceptance tests</strong>, rerun-safe JCL, restart logic and monitoring that make the pipeline production-ready.</p>\n",
    "<h3>Worked example: an end-to-end target</h3>\n",
    "<p>A developer changes a COBOL program and a copybook. The pipeline compiles the program and <strong>also</strong> every program that uses the copybook (impact build), runs unit tests, packages the load modules, deploys to the test LPAR with a Db2 bind and CICS refresh, runs regression JCL through the scheduler's test calendar, and waits for approval before production. Lead time drops from weeks to days.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not present DevOps as a replacement for mainframe expertise. The winning pitch is \"I make mainframe delivery faster without lowering control\".</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> This phase connects directly to your earlier Mainframe track: T52 REXX, T53 Zowe CLI, T54 Git and CI/CD, T57 schedulers, T58 change management.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Why is mainframe DevOps harder than cloud DevOps?\" Hidden dependencies, EBCDIC and host-based builds, shared test environments, strict change control and mixed tooling; but the same principles apply.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Sketch your current change flow from code check-in to production, mark each step manual or automated, and highlight the three steps that would give the biggest lead-time gain if automated.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D48 = [
  ["Name three modern replacements for traditional mainframe tools.", "Git for PDS or Endevor source control, DBB for host builds, Zowe or VS Code for ISPF editing (also Ansible for manual operations)."],
  ["Why is dependency management hard on z/OS?", "Copybook and subprogram relationships are implicit, so changes need impact analysis to know what to rebuild."],
  ["What extra deployment actions often follow a COBOL program change?", "Db2 bind, CICS refresh (NEWCOPY or PHASEIN), and related definitions."]
];
