D.cheats.push({
  "id": "git",
  "title": "Git commands",
  "short": "Git",
  "lead": "Everyday Git, recovery and collaboration commands.",
  "html": [
    "<h3>Daily work</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> status; <span class=\"k\">git</span> diff; <span class=\"k\">git</span> diff --staged\n<span class=\"k\">git</span> add -p; <span class=\"k\">git</span> commit -m <span class=\"s\">\"feat: add retry\"</span>; <span class=\"k\">git</span> log --oneline --graph --decorate\n<span class=\"k\">git</span> switch -c feature/x; <span class=\"k\">git</span> switch main; <span class=\"k\">git</span> branch -d feature/x\n<span class=\"k\">git</span> pull --rebase; <span class=\"k\">git</span> push -u origin feature/x\n<span class=\"k\">git</span> fetch --prune; <span class=\"k\">git</span> remote -v</code></pre></figure>\n",
    "<h3>Undo and recover</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Need</th><th>Command</th></tr></thead><tbody><tr><td>Discard file edits</td><td><code>git restore file</code></td></tr><tr><td>Unstage</td><td><code>git restore --staged file</code></td></tr><tr><td>Amend last commit (unpushed)</td><td><code>git commit --amend</code></td></tr><tr><td>Undo a pushed commit</td><td><code>git revert SHA</code></td></tr><tr><td>Move branch back keeping changes</td><td><code>git reset --soft HEAD~1</code></td></tr><tr><td>Discard last commit completely</td><td><code>git reset --hard HEAD~1</code></td></tr><tr><td>Find lost commits</td><td><code>git reflog</code></td></tr><tr><td>Temporary shelf</td><td><code>git stash</code> and <code>git stash pop</code></td></tr><tr><td>Copy one commit</td><td><code>git cherry-pick SHA</code></td></tr><tr><td>Find the bad commit</td><td><code>git bisect start</code>, then <code>bad</code> and <code>good</code></td></tr></tbody></table></div>\n",
    "<h3>Merge, rebase, tags</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">git</span> merge feature/x            <span class=\"c\"># keep history</span>\n<span class=\"k\">git</span> rebase main                <span class=\"c\"># replay your commits on main (private branches only)</span>\n<span class=\"k\">git</span> rebase -i HEAD~<span class=\"n\">4</span>           <span class=\"c\"># squash or reword</span>\n<span class=\"k\">git</span> tag -a v1.<span class=\"n\">2.0</span> -m <span class=\"s\">\"Release\"</span>; <span class=\"k\">git</span> push origin v1.<span class=\"n\">2.0</span>\n<span class=\"k\">git</span> push --force-with-lease    <span class=\"c\"># safer than --force</span></code></pre></figure>\n",
    "<h3>Conventional Commit prefixes</h3>\n",
    "<p><code>feat</code>, <code>fix</code>, <code>docs</code>, <code>chore</code>, <code>refactor</code>, <code>test</code>, <code>ci</code>, <code>build</code>, <code>perf</code>; add <code>!</code> for breaking changes.</p>"
  ].join("")
});
