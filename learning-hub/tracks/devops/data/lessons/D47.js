// D47: Reliability engineering: backup, disaster recovery and chaos engineering
D.lessons.D47 = {
  "title": "Reliability engineering: backup, disaster recovery and chaos engineering",
  "summary": "RPO and RTO, backup strategy, DR patterns, high-availability design and testing failure on purpose.",
  "lead": "Everything fails eventually. Reliable systems are designed for failure and prove it by testing recovery, not just hoping.",
  "html": [
    "<h3>RPO and RTO</h3>\n",
    "<ul><li><strong>RPO (Recovery Point Objective)</strong>: how much data you can afford to lose, measured in time (RPO of 15 minutes means backups or replication at least every 15 minutes).</li><li><strong>RTO (Recovery Time Objective)</strong>: how long you can be down before service is restored.</li></ul>\n",
    "<p>Lower numbers cost more. Set them with the business, per system.</p>\n",
    "<h3>Backups: the 3-2-1 rule</h3>\n",
    "<p>Keep <strong>3</strong> copies of data, on <strong>2</strong> different media or services, with <strong>1</strong> off-site (another region or account). Add <strong>immutability</strong> (object lock, WORM) so ransomware cannot delete backups, <strong>encryption</strong>, and <strong>monitoring</strong> that backups actually ran. <strong>A backup you have never restored is not a backup.</strong> Schedule restore tests and measure the time.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>pg_dump -Fc -h db01 -U app app &gt; app-$(date +%F).dump\naws s3 <span class=\"k\">cp</span> app-$(date +%F).dump s3://acme-backups/postgres/ --sse aws:kms\npg_restore -d app_restore app-2026-03-03.dump       <span class=\"c\"># test the restore</span></code></pre></figure>\n",
    "<p>Cloud tools: AWS Backup, Azure Backup, Google Backup and DR; Kubernetes: Velero for cluster resources and volume snapshots.</p>\n",
    "<h3>Disaster recovery patterns</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Pattern</th><th>Description</th><th>RTO / RPO</th><th>Cost</th></tr></thead><tbody><tr><td>Backup and restore</td><td>rebuild from backups in another region</td><td>hours to days</td><td>lowest</td></tr><tr><td>Pilot light</td><td>minimal core (database replica) always running; scale up on disaster</td><td>tens of minutes to hours</td><td>low</td></tr><tr><td>Warm standby</td><td>scaled-down full copy running</td><td>minutes</td><td>medium</td></tr><tr><td>Active-active (multi-site)</td><td>traffic served from several regions</td><td>near zero</td><td>highest</td></tr></tbody></table></div>\n",
    "<p>Infrastructure as Code and GitOps make rebuilds fast: the DR environment is <code>terraform apply</code> plus Argo CD sync plus a data restore.</p>\n",
    "<h3>High availability building blocks</h3>\n",
    "<ul><li>Remove single points of failure: multiple AZs, redundant load balancers, replicated databases.</li><li><strong>Health checks and automatic failover</strong> (Route 53 health checks, load balancer targets, database promotion).</li><li><strong>Stateless services</strong> with state in managed stores.</li><li><strong>Graceful degradation</strong>, <strong>timeouts</strong>, <strong>retries with exponential backoff and jitter</strong>, <strong>circuit breakers</strong>, <strong>bulkheads</strong>, <strong>idempotent operations</strong> so retries are safe.</li></ul>\n",
    "<figure class=\"code\"><figcaption><span>Python</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">import</span> random, time\n<span class=\"k\">def</span> backoff(attempt, base=<span class=\"n\">0.5</span>, cap=<span class=\"n\">30</span>):\n    <span class=\"k\">return</span> min(cap, base * <span class=\"n\">2</span> ** attempt) * random.uniform(<span class=\"n\">0.5</span>, <span class=\"n\">1.0</span>)   <span class=\"c\"># jitter avoids synchronized retry storms</span></code></pre></figure>\n",
    "<h3>Chaos engineering</h3>\n",
    "<p>Deliberately inject failure in a controlled way to learn how the system behaves. Method: define steady state (SLIs), form a hypothesis (\"if one Pod dies, error rate stays under 1%\"), inject the fault, observe, fix weaknesses. Start in non-production, limit the <strong>blast radius</strong>, have a stop button, and run during working hours with the team watching. Tools: Chaos Mesh, Litmus, AWS Fault Injection Service, Azure Chaos Studio, Gremlin.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">kubectl</span> delete pod -l app=orders --field-selector=status.phase=Running --wait=false   <span class=\"c\"># a tiny chaos experiment</span></code></pre></figure>\n",
    "<p><strong>Game days</strong> rehearse incident response with a realistic scenario.</p>\n",
    "<h3>Capacity and load testing</h3>\n",
    "<p>Test before users do: k6, Locust, JMeter or Gatling. Find the breaking point, the bottleneck (CPU, database connections, locks) and verify autoscaling. Run on a production-like environment.</p>\n",
    "<figure class=\"code\"><figcaption><span>JAVASCRIPT</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>// k6\nimport http from <span class=\"s\">'k6/http'</span>;\nexport const options = { vus: <span class=\"n\">50</span>, duration: <span class=\"s\">'2m'</span>, thresholds: { http_req_failed: [<span class=\"s\">'rate&lt;0.01'</span>], http_req_duration: [<span class=\"s\">'p(95)&lt;500'</span>] } };\nexport default function () { http.get(<span class=\"s\">'https://staging.example.com/api/orders'</span>); }</code></pre></figure>\n",
    "<h3>Worked example: a DR test</h3>\n",
    "<ol><li>Declare a drill: region A is \"lost\".</li><li>Run Terraform to build the stack in region B (target: 30 minutes).</li><li>Restore the latest database backup (target: 15 minutes) and replay logs to meet the RPO.</li><li>Switch DNS; verify with smoke tests.</li><li>Record actual RTO (68 minutes) against the target (45), list gaps (manual DNS step, slow restore) and fix them before the next drill.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Replication is not backup. If someone deletes a table, replication copies the deletion everywhere within seconds.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Mainframe DR practice (GDPS, DR tests, tape vaulting) uses the same concepts and vocabulary: RPO, RTO, recovery site. Bring those war stories into interviews.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"RPO versus RTO?\" RPO is the maximum tolerable data loss measured as time; RTO is the maximum tolerable time to restore service.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write a script that backs up a database to object storage, then restores it into a fresh container and verifies row counts.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D47 = [
  ["What does 3-2-1 mean?", "Three copies, on two media, one off-site."],
  ["What is a pilot light DR pattern?", "A minimal always-on core is kept in the DR region and scaled up when needed."],
  ["Why add jitter to retries?", "To prevent many clients from retrying simultaneously and overloading a recovering service."]
];
