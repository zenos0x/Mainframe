// T54: Git and CI/CD for the mainframe
D.lessons.T54 = {
  "title": "Git and CI/CD for the mainframe",
  "summary": "Mainframe source can live in Git and flow through automated build and test pipelines like any other code.",
  "lead": "Mainframe source can live in Git and flow through automated build and test pipelines like any other code.",
  "html": [
    "<h3>Git essentials</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>git init                      <span class=\"c\"># start a repo</span>\ngit add .                     <span class=\"c\"># stage changes</span>\ngit commit -m <span class=\"s\">\"Add customer report\"</span>\ngit branch feature/report     <span class=\"c\"># create a branch</span>\ngit switch feature/report     <span class=\"c\"># move to it</span>\ngit merge feature/report      <span class=\"c\"># merge it back</span>\ngit push origin main          <span class=\"c\"># share it</span></code></pre></figure>\n",
    "<p>Understand <strong>commits</strong> (snapshots), <strong>branches</strong> (lines of work), <strong>merges</strong> and <strong>pull requests</strong> (reviewed changes).</p>\n",
    "<h3>Mainframe-specific points</h3>\n",
    "<ul><li>COBOL, JCL, copybooks and REXX are text, so Git handles them well.</li><li>Source on z/OS is EBCDIC; Git normally works in ASCII/UTF-8. Tools convert for you, and Git on z/OS supports encoding settings (for example the <code>zos-working-tree-encoding</code> attribute in <code>.gitattributes</code>) so files are stored correctly.</li><li>Keep a clear folder structure (for example <code>cobol/</code>, <code>copy/</code>, <code>jcl/</code>, <code>rexx/</code>) and keep generated artefacts, such as load modules, out of Git.</li></ul>\n",
    "<h3>A simple pipeline</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Stage</th><th>What happens</th></tr></thead><tbody><tr><td>Commit</td><td>A developer pushes a change</td></tr><tr><td>Build</td><td>A pipeline copies changed members to z/OS and compiles them</td></tr><tr><td>Test</td><td>Unit or integration tests run, with results reported</td></tr><tr><td>Deploy</td><td>A load module moves to the next environment through your change tool</td></tr></tbody></table></div>\n",
    "<h3>Tools you may see</h3>\n",
    "<p>Jenkins, GitLab CI and GitHub Actions drive pipelines (often running Zowe CLI commands); IBM <strong>Dependency Based Build (DBB)</strong> and the <strong>zAppBuild</strong> framework work out what to rebuild when a copybook changes; IBM z/OS Debugger and testing frameworks cover test runs. Many companies mix these with Endevor or ChangeMan for governance.</p>\n",
    "<h3>Why this is valuable</h3>\n",
    "<p>Being able to say \"I keep my mainframe code in Git and can run a build from a pipeline\" differentiates a beginner. Do it with your own practice code.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Never commit passwords, host details or real customer data to Git. Use profiles and environment variables instead.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How would you use Git with mainframe code?\" Mention structure, encoding, and a pipeline.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Put your JCL and COBOL in a new repository, commit regularly with clear messages, and write a script using Zowe CLI that uploads a member and submits a compile job.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T54 = [
  ["Why can COBOL and JCL live in Git?", "They are text files."],
  ["What is the encoding issue?", "z/OS source is EBCDIC while Git normally uses ASCII or UTF-8; tools and attributes convert between them."],
  ["What does a build pipeline do after a commit?", "Copies the change to z/OS, compiles it, runs tests and reports results."]
];
