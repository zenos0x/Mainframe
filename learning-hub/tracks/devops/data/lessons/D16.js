// D16: Git collaboration: branches, pull requests and workflows
D.lessons.D16 = {
  "title": "Git collaboration: branches, pull requests and workflows",
  "summary": "Branching, merging and rebasing, review via pull requests, and the branching strategies used by teams.",
  "lead": "Real teams share a repository. Branches and pull requests let many people change code safely, and your pipeline hooks into them.",
  "html": [
    "<h3>Branches</h3>\n",
    "<p>A <strong>branch</strong> is a movable pointer to a commit; creating one is instant.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> switch -c feature/add-health-check     <span class=\"c\"># create and switch</span>\n<span class=\"k\">git</span> branch                                  <span class=\"c\"># list</span>\n<span class=\"k\">git</span> switch main\n<span class=\"k\">git</span> branch -d feature/add-health-check      <span class=\"c\"># delete after merging</span></code></pre></figure>\n",
    "<h3>Merging</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> switch main\n<span class=\"k\">git</span> pull\n<span class=\"k\">git</span> merge feature/add-health-check</code></pre></figure>\n",
    "<p>A <strong>fast-forward</strong> merge just moves the pointer when main has not changed. Otherwise Git creates a <strong>merge commit</strong> with two parents.</p>\n",
    "<h3>Conflicts</h3>\n",
    "<p>If both branches changed the same lines Git stops and marks the file:</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\ntimeout = 30\n=======\ntimeout = 60\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/add-health-check</code></pre></figure>\n",
    "<p>Edit the file to the right result, remove the markers, then <code>git add file</code> and <code>git commit</code> (or <code>git merge --continue</code>).</p>\n",
    "<h3>Rebase</h3>\n",
    "<p><code>git rebase main</code> (run on your feature branch) replays your commits on top of the latest main, giving a straight history. Golden rule: <strong>never rebase commits that others already have</strong>. Squash messy commits with <code>git rebase -i HEAD~4</code> before opening a pull request.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th></th><th>Merge</th><th>Rebase</th></tr></thead><tbody><tr><td>History</td><td>preserves true history, has merge commits</td><td>linear and tidy</td></tr><tr><td>Risk</td><td>low</td><td>rewrites commits, dangerous on shared branches</td></tr></tbody></table></div>\n",
    "<h3>Other useful commands</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> stash                  <span class=\"c\"># shelve uncommitted work</span>\n<span class=\"k\">git</span> stash pop              <span class=\"c\"># bring it back</span>\n<span class=\"k\">git</span> cherry-pick a1b2c3d    <span class=\"c\"># copy one commit onto the current branch</span>\n<span class=\"k\">git</span> tag -a v1.<span class=\"n\">2.0</span> -m <span class=\"s\">\"Release 1.2.0\"</span>; <span class=\"k\">git</span> push origin v1.<span class=\"n\">2.0</span>\n<span class=\"k\">git</span> bisect start; <span class=\"k\">git</span> bisect bad; <span class=\"k\">git</span> bisect good v1.<span class=\"n\">1.0</span>   <span class=\"c\"># binary-search the commit that broke something</span></code></pre></figure>\n",
    "<h3>Pull requests (merge requests in GitLab)</h3>\n",
    "<ol><li>Push your branch: <code>git push -u origin feature/add-health-check</code>.</li><li>Open a pull request on GitHub describing what and why.</li><li>CI runs automatically; reviewers comment.</li><li>After approval, merge using merge commit, squash or rebase, according to team rule.</li></ol>\n",
    "<p>Protect <code>main</code> with <strong>branch protection</strong>: require reviews, require passing status checks, forbid direct pushes and force pushes.</p>\n",
    "<h3>Branching strategies</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Strategy</th><th>How it works</th><th>Best for</th></tr></thead><tbody><tr><td>Trunk-based development</td><td>Everyone merges small changes to <code>main</code> at least daily, using feature flags</td><td>Fast CI/CD teams</td></tr><tr><td>GitHub flow</td><td>Short-lived feature branches, pull request, merge, deploy</td><td>Web services</td></tr><tr><td>GitFlow</td><td><code>develop</code>, <code>release/*</code>, <code>hotfix/*</code> branches</td><td>Versioned software with scheduled releases</td></tr></tbody></table></div>\n",
    "<p>Trunk-based development scores best on DORA research because long-lived branches cause painful merges.</p>\n",
    "<h3>Commit conventions</h3>\n",
    "<p><strong>Conventional Commits</strong> (<code>feat: add retry</code>, <code>fix: handle null</code>, <code>chore: bump deps</code>) let tools build changelogs and version numbers automatically.</p>\n",
    "<h3>Worked example: resolve a conflict</h3>\n",
    "<ol><li><code>git switch feature/x &amp;&amp; git merge main</code> reports <code>CONFLICT (content): Merge conflict in config.yaml</code>.</li><li>Open the file, choose the correct lines, delete the markers.</li><li><code>git add config.yaml &amp;&amp; git commit</code>.</li><li>Re-run tests, push, and the pull request updates.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not commit large binaries or build output. Use <code>.gitignore</code> and artifact storage, or Git LFS for large files.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Merge or rebase?\" Rebase local work to keep history clean; merge when integrating shared work; never rewrite shared history.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> On GitHub, create a repository with a friend or a second account, make conflicting edits in two branches and resolve the conflict in a pull request.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D16 = [
  ["What does a fast-forward merge do?", "It moves the branch pointer forward without creating a merge commit."],
  ["What is trunk-based development?", "Developers integrate small changes into the main branch very frequently, hiding unfinished work behind feature flags."],
  ["Why protect the main branch?", "To require reviews and passing tests, and to block direct or force pushes."]
];
