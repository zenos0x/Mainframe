// D43: SRE: SLIs, SLOs and error budgets
D.lessons.D43 = {
  "title": "SRE: SLIs, SLOs and error budgets",
  "summary": "Define reliability in numbers, set targets users care about and use error budgets to balance speed and stability.",
  "lead": "SRE gives you a rational way to answer \"how reliable is reliable enough?\" Interviewers love candidates who can talk about SLOs, and your operations background makes you credible.",
  "html": [
    "<h3>The vocabulary</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Term</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td>SLI (indicator)</td><td>a measured number about service health</td><td>proportion of requests that succeed in under 300 ms</td></tr><tr><td>SLO (objective)</td><td>the target for an SLI over a period</td><td>99.9% of requests good over 30 days</td></tr><tr><td>SLA (agreement)</td><td>a contract with penalties if missed</td><td>99.5% monthly uptime or service credits</td></tr><tr><td>Error budget</td><td>allowed unreliability = 100% minus SLO</td><td>0.1% of 30 days = about 43 minutes</td></tr></tbody></table></div>\n",
    "<p>SLOs are always stricter than SLAs so you act before paying penalties.</p>\n",
    "<h3>Choosing good SLIs</h3>\n",
    "<p>Pick what <strong>users experience</strong>, from the golden signals:</p>\n",
    "<ul><li><strong>Availability</strong>: good requests divided by valid requests.</li><li><strong>Latency</strong>: fraction of requests faster than a threshold (use percentiles, not averages).</li><li><strong>Quality/correctness</strong>: fraction of responses with right data.</li><li><strong>Freshness</strong> or <strong>throughput</strong> for pipelines and batch (did the nightly job finish by 06:00?).</li></ul>\n",
    "<figure class=\"code\"><figcaption><span>PromQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code># availability SLI\nsum(rate(http_requests_total{status!~\"5..\"}[30d])) / sum(rate(http_requests_total[30d]))</code></pre></figure>\n",
    "<h3>The nines table</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>SLO</th><th>Allowed downtime per 30 days</th><th>per year</th></tr></thead><tbody><tr><td>99%</td><td>7 h 18 min</td><td>3 d 15 h</td></tr><tr><td>99.9%</td><td>43 min</td><td>8 h 46 min</td></tr><tr><td>99.95%</td><td>22 min</td><td>4 h 23 min</td></tr><tr><td>99.99%</td><td>4 min 19 s</td><td>52 min</td></tr><tr><td>99.999%</td><td>26 s</td><td>5 min</td></tr></tbody></table></div>\n",
    "<p>Each extra nine costs far more engineering, so choose the lowest target your users truly accept. The mainframe world's \"five nines\" is an extreme target that cloud designs reach with redundancy across zones. Composite availability multiplies: two dependencies each at 99.9% give about 99.8%.</p>\n",
    "<h3>Error budgets in action</h3>\n",
    "<p>Budget = (1 minus SLO) × time. With a 99.9% SLO over 30 days you may \"spend\" 43 minutes of failure. While budget remains, ship features and take risks. When it is exhausted, the team slows releases and focuses on reliability. This turns the old developers-versus-operations argument into shared, data-driven decisions. <strong>Burn rate</strong> is how fast the budget is consumed. A burn rate of 1 uses exactly the whole budget by period end; 14.4 would exhaust a 30-day budget in about two days. <strong>Multi-window burn-rate alerts</strong> page when the burn is fast (for example 14.4 over 1 hour and 5 minutes) and ticket when slow (burn 1 over 3 days).</p>\n",
    "<h3>Toil and automation</h3>\n",
    "<p>SRE caps <strong>toil</strong> (manual, repetitive, automatable work) at about half the team's time and spends the rest on engineering. Track toil, rank by time cost, and automate the top items. Examples from L1: manual job restarts, certificate renewals, disk clean-ups, access requests.</p>\n",
    "<h3>Capacity, release and change</h3>\n",
    "<ul><li><strong>Capacity planning</strong>: forecast demand, load test, keep headroom.</li><li><strong>Progressive rollouts</strong> (canary) protect the error budget.</li><li><strong>Graceful degradation</strong>: serve reduced functionality instead of failing completely.</li><li><strong>Timeouts, retries with backoff and jitter, circuit breakers</strong>: stop one slow dependency from taking everything down.</li><li><strong>Rate limiting and load shedding</strong> protect services under overload.</li></ul>\n",
    "<h3>Worked example: set an SLO for a payment API</h3>\n",
    "<ol><li>Users care that payments succeed quickly. SLIs: success ratio of POST /pay, and p95 latency.</li><li>Data from the last quarter: 99.93% success, p95 410 ms.</li><li>SLOs: 99.9% success over 30 days; 95% of requests under 500 ms.</li><li>Budget: about 43 minutes of failure-equivalent per month.</li><li>Policy agreed with product: if more than 75% of the budget is gone before day 20, freeze non-urgent releases.</li><li>Alerts: fast and slow burn rate alerts, each with a runbook.</li></ol>\n",
    "<h3>SRE versus DevOps</h3>\n",
    "<p>DevOps says what to do (collaborate, automate, measure). SRE is one concrete implementation, with specific practices (SLOs, error budgets, toil limits, blameless postmortems). Many companies run a mixture; your title may be DevOps while the practice is SRE.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Averages hide pain. A 200 ms average can hide a 5-second p99. Use percentiles and histograms.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Mainframe shops already talk about SLAs, batch windows and \"five nines\". SLOs add measurable user-centred targets and the error-budget decision rule.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is an error budget?\" The amount of unreliability the SLO permits; while it lasts the team ships features, and when it runs out reliability work takes priority.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Choose any service you know, define two SLIs and SLOs, compute its monthly error budget and write the release policy.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D43 = [
  ["How many minutes of downtime does 99.9% allow in 30 days?", "About 43 minutes."],
  ["SLA versus SLO?", "An SLA is a contractual promise with consequences; an SLO is an internal target, set stricter than the SLA."],
  ["What is burn rate?", "The speed at which the error budget is being consumed relative to the budget period."]
];
