// D22: Deployment strategies and release management
D.lessons.D22 = {
  "title": "Deployment strategies and release management",
  "summary": "Recreate, rolling, blue-green and canary deployments, feature flags, rollback and database changes.",
  "lead": "How you release matters as much as what you release. Choose a strategy that limits damage when something is wrong.",
  "html": [
    "<h3>The strategies</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Strategy</th><th>How it works</th><th>Pros</th><th>Cons</th></tr></thead><tbody><tr><td>Recreate</td><td>Stop old, start new</td><td>simplest</td><td>downtime</td></tr><tr><td>Rolling</td><td>Replace instances a few at a time</td><td>no downtime, little extra capacity</td><td>old and new versions run together; rollback is slow</td></tr><tr><td>Blue-green</td><td>Run a full new copy (green) beside the live one (blue), then switch traffic</td><td>instant rollback by switching back</td><td>double the capacity during release</td></tr><tr><td>Canary</td><td>Send a small share (1%, 10%, 50%) of traffic to the new version, watch metrics, then widen</td><td>catches problems with limited users</td><td>needs good monitoring and traffic control</td></tr><tr><td>A/B testing</td><td>Split users to compare behaviour</td><td>business insight</td><td>not a safety technique</td></tr><tr><td>Shadow</td><td>Copy real traffic to the new version without returning its answers</td><td>safe load test</td><td>complexity, side effects</td></tr></tbody></table></div>\n",
    "<h3>Feature flags</h3>\n",
    "<p>A <strong>feature flag</strong> hides new code behind a switch so you can deploy code without releasing the feature, turn it on for some users, and turn it off instantly without a redeploy. This separates <strong>deployment</strong> (code is on servers) from <strong>release</strong> (users see it). Tools: LaunchDarkly, Unleash, Flagsmith, or a config value.</p>\n",
    "<figure class=\"code\"><figcaption><span>Python</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">if</span> flags.is_enabled(<span class=\"s\">\"new-checkout\"</span>, user_id):\n    <span class=\"k\">return</span> new_checkout(cart)\n<span class=\"k\">return</span> old_checkout(cart)</code></pre></figure>\n",
    "<p>Remove flags once rollout is complete; stale flags become technical debt.</p>\n",
    "<h3>Rollback versus roll-forward</h3>\n",
    "<ul><li><strong>Rollback</strong>: redeploy the previous version. Fast, but only safe if the data model is compatible.</li><li><strong>Roll-forward</strong>: ship a quick fix. Often chosen when the database has already changed.</li></ul>\n",
    "<p>Keep the previous artifact available and rehearse rollbacks.</p>\n",
    "<h3>Database changes</h3>\n",
    "<p>Schema changes make deployments hard. Use the <strong>expand and contract</strong> pattern:</p>\n",
    "<ol><li><strong>Expand</strong>: add the new column or table (old code still works).</li><li>Deploy code that writes to both and reads the new one.</li><li>Migrate old data.</li><li><strong>Contract</strong>: remove the old column in a later release.</li></ol>\n",
    "<p>Tools such as Flyway and Liquibase apply versioned migration scripts automatically in the pipeline.</p>\n",
    "<h3>Release management practices</h3>\n",
    "<ul><li><strong>Change record</strong> automatically created and closed by the pipeline (ServiceNow integration), satisfying audit.</li><li><strong>Release notes</strong> generated from commit messages.</li><li><strong>Smoke tests</strong> and <strong>automated health checks</strong> after deploy; auto-rollback if they fail.</li><li><strong>Deployment windows</strong> still exist in regulated companies; automate within them.</li></ul>\n",
    "<h3>Worked example: canary in Kubernetes terms</h3>\n",
    "<ol><li>Version 2 pods are added receiving 10% of traffic.</li><li>Monitoring compares error rate and latency with version 1 for 10 minutes.</li><li>If the error rate stays under 1%, raise to 50%, then 100%.</li><li>If errors climb, the tool shifts traffic back automatically and alerts the team.</li></ol>\n",
    "<p>Argo Rollouts and Flagger automate these steps.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Blue-green does not remove database risk. Both colours often share one database, so schema changes must work with both versions.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Blue-green versus canary?\" Blue-green swaps everything at once with instant rollback; canary shifts traffic gradually and uses real metrics to decide, so blast radius is smaller.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> On two nginx upstream servers, simulate blue-green by editing the upstream and reloading, and time the switch.</p>"
  ].join(""),
  "mins": 2
};
D.quiz.D22 = [
  ["What does a feature flag decouple?", "Deployment of code from release of the feature to users."],
  ["What is the expand and contract pattern?", "Make database changes in compatible steps: add new structures first, move code and data, remove old structures later."],
  ["Why is canary safer than rolling for risky changes?", "Only a small fraction of users see the new version while metrics decide whether to continue."]
];
