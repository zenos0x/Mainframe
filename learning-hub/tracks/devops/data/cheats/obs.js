D.cheats.push({
  "id": "obs",
  "title": "Observability and SRE",
  "short": "SRE",
  "lead": "Queries, formulas and targets for monitoring and reliability.",
  "html": [
    "<h3>PromQL</h3>\n",
    "<figure class=\"code\"><figcaption><span>PromQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>up == 0\nrate(http_requests_total[5m])\nsum by (status) (rate(http_requests_total[5m]))\nsum(rate(http_requests_total{status=~\"5..\"}[5m])) / sum(rate(http_requests_total[5m]))\nhistogram_quantile(0.95, sum by (le) (rate(request_seconds_bucket[5m])))\n100 - avg(rate(node_cpu_seconds_total{mode=\"idle\"}[5m])) * 100</code></pre></figure>\n",
    "<h3>LogQL and CloudWatch Insights</h3>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>{app=\"orders\"} |= \"error\" | json | level=\"error\"\nfields @timestamp, @message | filter @message like /ERROR/ | stats count() by bin(5m)</code></pre></figure>\n",
    "<h3>SLO arithmetic</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>SLO</th><th>Downtime per 30 days</th></tr></thead><tbody><tr><td>99%</td><td>7 h 18 min</td></tr><tr><td>99.9%</td><td>43 min</td></tr><tr><td>99.95%</td><td>22 min</td></tr><tr><td>99.99%</td><td>4 min 19 s</td></tr></tbody></table></div>\n",
    "<p>Error budget = (1 minus SLO) times period. Burn rate 1 spends the budget exactly over the period.</p>\n",
    "<h3>Golden signals and methods</h3>\n",
    "<p>Latency, traffic, errors, saturation. RED for services (rate, errors, duration). USE for resources (utilisation, saturation, errors).</p>\n",
    "<h3>Incident first ten minutes</h3>\n",
    "<p>Acknowledge, assess impact, ask what changed, declare severity, mitigate (rollback), communicate, verify with metrics.</p>"
  ].join("")
});
