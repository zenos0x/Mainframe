// D15: Git fundamentals
D.lessons.D15 = {
  "title": "Git fundamentals",
  "summary": "Version control from scratch: commits, history, undoing mistakes and working with remotes.",
  "lead": "Git is the foundation of CI/CD, Infrastructure as Code and GitOps. Everything in a modern pipeline starts with a commit.",
  "html": [
    "<h3>Why Git</h3>\n",
    "<p>Git is a <strong>distributed</strong> version-control system: every clone holds the full history, so you can work offline and every change is recorded with who, when and why. Platforms such as GitHub, GitLab and Bitbucket host shared remote copies and add reviews and automation.</p>\n",
    "<h3>The three areas</h3>\n",
    "<p>Files move through three places:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Area</th><th>Meaning</th><th>Command to move forward</th></tr></thead><tbody><tr><td>Working directory</td><td>files you edit</td><td><code>git add</code></td></tr><tr><td>Staging area (index)</td><td>what the next commit will contain</td><td><code>git commit</code></td></tr><tr><td>Repository</td><td>permanent history</td><td><code>git push</code> shares it</td></tr></tbody></table></div>\n",
    "<h3>First steps</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> config --global user.name <span class=\"s\">\"Your Name\"</span>\n<span class=\"k\">git</span> config --global user.email <span class=\"s\">\"you@example.com\"</span>\n<span class=\"k\">git</span> config --global init.defaultBranch main\n\n<span class=\"k\">git</span> init demo &amp;&amp; <span class=\"k\">cd</span> demo\n<span class=\"k\">echo</span> <span class=\"s\">\"# Demo\"</span> &gt; README.md\n<span class=\"k\">git</span> status                       <span class=\"c\"># what changed</span>\n<span class=\"k\">git</span> add README.md                <span class=\"c\"># stage</span>\n<span class=\"k\">git</span> commit -m <span class=\"s\">\"Add README\"</span>       <span class=\"c\"># record</span>\n<span class=\"k\">git</span> log --oneline --graph        <span class=\"c\"># compact history</span></code></pre></figure>\n",
    "<p>A <strong>commit</strong> is a snapshot with a unique hash (for example <code>a1b2c3d</code>), a message and a parent. Write messages in the imperative: \"Fix timeout in health check\".</p>\n",
    "<h3>Seeing changes</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> diff                  <span class=\"c\"># unstaged changes</span>\n<span class=\"k\">git</span> diff --staged         <span class=\"c\"># staged changes</span>\n<span class=\"k\">git</span> show a1b2c3d          <span class=\"c\"># one commit</span>\n<span class=\"k\">git</span> blame app.py          <span class=\"c\"># who changed each line</span>\n<span class=\"k\">git</span> log -p -- app.py      <span class=\"c\"># history of one file</span></code></pre></figure>\n",
    "<h3>Ignoring files</h3>\n",
    "<p>A <code>.gitignore</code> file lists what Git must not track:</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>.venv/\n__pycache__/\n*.log\n.env\nterraform.tfstate*\nnode_modules/</code></pre></figure>\n",
    "<p><strong>Never commit secrets</strong> (keys, passwords, <code>.env</code>). Once pushed, assume they are compromised and rotate them; deleting the file later does not remove it from history.</p>\n",
    "<h3>Undoing things</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Situation</th><th>Command</th></tr></thead><tbody><tr><td>Discard edits to a file</td><td><code>git restore app.py</code></td></tr><tr><td>Unstage a file</td><td><code>git restore --staged app.py</code></td></tr><tr><td>Fix the last commit message or add a forgotten file</td><td><code>git commit --amend</code> (only before pushing)</td></tr><tr><td>Undo a pushed commit safely</td><td><code>git revert a1b2c3d</code> (creates a new commit that reverses it)</td></tr><tr><td>Move branch back, keep changes</td><td><code>git reset --soft HEAD~1</code></td></tr><tr><td>Move branch back, discard changes</td><td><code>git reset --hard HEAD~1</code> (dangerous)</td></tr><tr><td>Find a lost commit</td><td><code>git reflog</code></td></tr></tbody></table></div>\n",
    "<p><code>git reflog</code> is your safety net: it records where HEAD has been, so most \"lost\" work can be recovered.</p>\n",
    "<h3>Remotes</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> remote add origin <span class=\"k\">git</span>@github.com:you/demo.<span class=\"k\">git</span>\n<span class=\"k\">git</span> push -u origin main          <span class=\"c\"># first push, sets upstream</span>\n<span class=\"k\">git</span> pull                         <span class=\"c\"># fetch and merge</span>\n<span class=\"k\">git</span> fetch                        <span class=\"c\"># download without merging</span>\n<span class=\"k\">git</span> clone <span class=\"k\">git</span>@github.com:you/demo.<span class=\"k\">git</span></code></pre></figure>\n",
    "<p>Authenticate with an SSH key or a personal access token over HTTPS.</p>\n",
    "<h3>Worked example: your first full cycle</h3>\n",
    "<ol><li><code>git clone</code> a repository.</li><li>Edit <code>deploy.sh</code>, run <code>git diff</code> to review.</li><li><code>git add deploy.sh &amp;&amp; git commit -m \"Add retry to deploy script\"</code>.</li><li><code>git push</code>.</li><li>Spot a typo in the commit; do <strong>not</strong> rewrite history on a shared branch, make a new commit instead.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> <code>git reset --hard</code> and <code>git push --force</code> can destroy work, yours and others'. Prefer <code>git revert</code> and <code>--force-with-lease</code>.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Git is the modern answer to PDS libraries plus a change tool: every member change is a commit with history and diff, instead of a copy named <code>PAYROLL.OLD2</code>.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Difference between fetch and pull?\" fetch downloads remote changes without touching your files; pull is fetch plus merge.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a repository, make five commits, break something, then recover it using <code>git reflog</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D15 = [
  ["What are Git's three areas?", "Working directory, staging area and repository."],
  ["How do you safely undo a commit already pushed?", "<code>git revert</code>, which adds a new commit reversing it."],
  ["What does <code>git reflog</code> help with?", "Recovering commits after resets or lost branches by showing where HEAD has been."]
];
