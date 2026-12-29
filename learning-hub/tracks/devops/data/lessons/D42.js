// D42: Logging and distributed tracing
D.lessons.D42 = {
  "title": "Logging and distributed tracing",
  "summary": "Centralised logs with ELK or Loki, structured logging, correlation and OpenTelemetry tracing.",
  "lead": "Metrics tell you something is wrong; logs and traces tell you why. In distributed systems you need them in one searchable place.",
  "html": [
    "<h3>Why centralise logs</h3>\n",
    "<p>When an app runs on 50 short-lived containers, SSH-ing into each is impossible. Ship logs to a central store where you can search across everything, retain history and alert on patterns.</p>\n",
    "<h3>Structured logging</h3>\n",
    "<p>Write logs as JSON with consistent fields so machines can filter them.</p>\n",
    "<figure class=\"code\"><figcaption><span>JSON</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>{<span class=\"s\">\"ts\"</span>:<span class=\"s\">\"2026-03-03T10:15:32Z\"</span>,<span class=\"s\">\"level\"</span>:<span class=\"s\">\"error\"</span>,<span class=\"s\">\"service\"</span>:<span class=\"s\">\"orders\"</span>,<span class=\"s\">\"trace_id\"</span>:<span class=\"s\">\"4bf92f3577b34da6\"</span>,<span class=\"s\">\"msg\"</span>:<span class=\"s\">\"payment failed\"</span>,<span class=\"s\">\"order_id\"</span>:<span class=\"s\">\"A-1042\"</span>,<span class=\"s\">\"error\"</span>:<span class=\"s\">\"timeout\"</span>}</code></pre></figure>\n",
    "<p>Always include timestamp (UTC), severity, service name, version and a <strong>correlation or trace ID</strong> that follows a request across services. Never log secrets or personal data.</p>\n",
    "<h3>The pipeline</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Stage</th><th>Role</th><th>Tools</th></tr></thead><tbody><tr><td>Collect</td><td>read container and file logs on each node</td><td>Fluent Bit, Filebeat, Vector, Promtail, OpenTelemetry Collector</td></tr><tr><td>Process</td><td>parse, enrich, redact</td><td>Logstash, Fluent Bit filters, Vector</td></tr><tr><td>Store and index</td><td>searchable storage</td><td>Elasticsearch or OpenSearch, Loki, cloud services</td></tr><tr><td>Visualise and alert</td><td>queries and dashboards</td><td>Kibana, Grafana</td></tr></tbody></table></div>\n",
    "<p><strong>ELK/EFK</strong> stack: Elasticsearch, Logstash or Fluentd/Fluent Bit, Kibana. Powerful full-text search but heavy to run. <strong>Grafana Loki</strong> indexes only labels and stores log lines cheaply, querying with LogQL; lighter and pairs with Prometheus. Cloud-native alternatives: CloudWatch Logs, Azure Log Analytics, Google Cloud Logging.</p>\n",
    "<h3>Queries</h3>\n",
    "<p>Loki LogQL:</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>{namespace=\"prod\", app=\"orders\"} |= \"error\" | json | level=\"error\"\nsum by (app) (rate({namespace=\"prod\"} |= \"error\" [5m]))</code></pre></figure>\n",
    "<p>Kibana KQL: <code>service:orders and level:error and not msg:\"health check\"</code>. CloudWatch Logs Insights:</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>fields @timestamp, @message\n| filter @message like /ERROR/\n| stats count() by bin(5m)</code></pre></figure>\n",
    "<h3>Kubernetes logging pattern</h3>\n",
    "<p>Containers write to stdout; the container runtime stores files under <code>/var/log/containers</code>; a <strong>DaemonSet</strong> collector (Fluent Bit or Promtail) tails them, adds Pod labels and sends them onward. Keep retention sensible (7 to 30 days hot, archive to object storage) because log storage is a common cost surprise.</p>\n",
    "<h3>Distributed tracing</h3>\n",
    "<p>A <strong>trace</strong> records one request's path; it is made of <strong>spans</strong> (one per operation, with start time, duration and attributes) linked by a trace ID passed in HTTP headers (<strong>W3C traceparent</strong>). Traces answer \"which service made this checkout slow?\" <strong>OpenTelemetry (OTel)</strong> is the vendor-neutral standard for generating and exporting traces, metrics and logs. Instrument with SDKs or auto-instrumentation, send to an <strong>OTel Collector</strong>, and export to Jaeger, Grafana Tempo, Zipkin or a commercial backend.</p>\n",
    "<figure class=\"code\"><figcaption><span>Python</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">from</span> opentelemetry <span class=\"k\">import</span> trace\ntracer = trace.get_tracer(<span class=\"s\">\"orders\"</span>)\n\n<span class=\"k\">def</span> charge_card(order):\n    <span class=\"k\">with</span> tracer.start_as_current_span(<span class=\"s\">\"charge_card\"</span>) <span class=\"k\">as</span> span:\n        span.set_attribute(<span class=\"s\">\"order.id\"</span>, order[<span class=\"s\">\"id\"</span>])\n        ...  <span class=\"c\"># call payment service</span></code></pre></figure>\n",
    "<p>Exemplars and trace IDs in logs let you jump from a metric spike to a trace to the exact log lines.</p>\n",
    "<h3>Commercial platforms</h3>\n",
    "<p>Datadog, New Relic, Dynatrace, Splunk and Elastic Observability combine all three pillars with agents. Learn the concepts; the vendor UI is learnable in days. Splunk is also widespread in mainframe shops, which may already ship SMF and syslog data there.</p>\n",
    "<h3>Worked example: trace a slow checkout</h3>\n",
    "<ol><li>The latency alert fires for <code>checkout</code>.</li><li>In Grafana, click the exemplar on the p99 panel to open the trace.</li><li>The waterfall shows 4.2 s of 4.5 s inside the <code>inventory</code> span, calling a database.</li><li>Logs filtered by that <code>trace_id</code> show a lock wait. The team fixes the query.</li></ol>\n",
    "<p>Without a trace ID this takes hours of guesswork.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Logging at DEBUG in production can fill disks, cost thousands and leak data. Make log levels configurable without redeploying.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Logs, metrics and traces: when do you use each?\" Metrics for trends and alerting, logs for detailed events and errors, traces for latency and flow across services.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Deploy Loki, Promtail and Grafana, ship your app's JSON logs, build a LogQL panel for errors per minute and link it to a metrics dashboard.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D42 = [
  ["What is a span?", "One timed operation within a trace, such as a database call."],
  ["Why include a trace ID in logs?", "To find every log line for one request across services."],
  ["How does Loki differ from Elasticsearch?", "Loki indexes only labels and keeps log text cheaply; Elasticsearch indexes full text for powerful search at higher cost."]
];
