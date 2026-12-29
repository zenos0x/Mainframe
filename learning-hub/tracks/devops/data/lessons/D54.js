// D54: Hybrid integration, observability and modernisation patterns
D.lessons.D54 = {
  "title": "Hybrid integration, observability and modernisation patterns",
  "summary": "Expose mainframe services as APIs, stream events and telemetry to modern platforms and understand common modernisation strategies.",
  "lead": "Few companies will replace their mainframes soon. Most will connect them to cloud and modern applications. Understanding the integration and observability patterns lets you design and discuss real architectures.",
  "html": [
    "<h3>API-enabling mainframe applications</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Option</th><th>What it does</th></tr></thead><tbody><tr><td><strong>z/OS Connect</strong></td><td>exposes CICS, IMS, Db2, MQ and batch as REST APIs described with OpenAPI</td></tr><tr><td>CICS web services and JSON support</td><td>direct REST or SOAP into CICS transactions</td></tr><tr><td>IBM MQ</td><td>reliable asynchronous messaging between z/OS and anything else</td></tr><tr><td>Kafka or IBM Event Streams</td><td>event streaming, with Db2 and IMS change data capture to topics</td></tr><tr><td>Zowe API Mediation Layer</td><td>single secure gateway and catalogue</td></tr><tr><td>Db2 REST services</td><td>call stored procedures or SQL as endpoints</td></tr></tbody></table></div>\n",
    "<p>Typical flow: a mobile app calls an API gateway, which calls z/OS Connect, which invokes a COBOL program in CICS that reads Db2; the response returns as JSON.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">curl</span> -s -H <span class=\"s\">\"Authorization: Bearer $TOKEN\"</span> https://api.example.com/accounts/<span class=\"n\">12345</span> | jq .</code></pre></figure>\n",
    "<p>Design APIs around business capabilities (get balance, create payment), version them, secure with OAuth 2 or mutual TLS, add rate limits and monitor latency; avoid exposing raw copybook structures.</p>\n",
    "<h3>Data integration</h3>\n",
    "<ul><li><strong>Change data capture</strong> streams updates from Db2 or VSAM to Kafka for analytics, search or cloud databases.</li><li><strong>Batch file transfer</strong> with managed file transfer or Zowe, with code page conversion.</li><li><strong>Data virtualisation</strong> to query mainframe data in place.</li></ul>\n",
    "<p>Your Db2 and SQL skills help here: consistent keys, timestamps, idempotent consumers.</p>\n",
    "<h3>Observability for z/OS</h3>\n",
    "<p>Feed mainframe telemetry into the same tools used for everything else:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Source</th><th>Examples</th><th>Destination</th></tr></thead><tbody><tr><td>SMF and RMF records</td><td>CPU, I/O, CICS transaction timings, Db2 accounting</td><td>Splunk, Elastic, Grafana, Datadog (via IBM Z Common Data Provider or similar forwarders)</td></tr><tr><td>SYSLOG and OPERLOG</td><td>messages, abends</td><td>central log platform with alert rules</td></tr><tr><td>Job and scheduler status</td><td>Control-M, CA-7, TWS APIs</td><td>dashboards and alerts</td></tr><tr><td>Application logs and metrics</td><td>CICS statistics, MQ queue depth</td><td>OpenTelemetry, Prometheus exporters</td></tr><tr><td>Vendor monitors</td><td>OMEGAMON, Dynatrace and Instana support for z/OS</td><td>existing NOC views</td></tr></tbody></table></div>\n",
    "<p>Goal: one dashboard showing the business flow across cloud front end, API layer and mainframe back end, using <strong>trace IDs</strong> passed from the API gateway into CICS (header or correlation ID) so a slow payment can be traced across platforms. Define SLOs for end-to-end transactions, not per platform only.</p>\n",
    "<h3>Scheduling in the modern world</h3>\n",
    "<p>Mainframe schedulers (Control-M, CA-7, TWS) increasingly expose REST APIs and integrate with pipelines. A pipeline can create or update job definitions as code, trigger ad-hoc runs and query status. Distributed orchestrators (Airflow, cloud schedulers) call mainframe jobs through Zowe or the scheduler API for unified workflows.</p>\n",
    "<h3>Modernisation strategies</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Strategy</th><th>Meaning</th><th>Risk and use</th></tr></thead><tbody><tr><td>Retain and encapsulate</td><td>keep code, expose APIs</td><td>lowest risk; most common</td></tr><tr><td>Rehost</td><td>move workloads to emulation or cloud-hosted z/OS-compatible platforms</td><td>moderate; preserves code</td></tr><tr><td>Replatform</td><td>recompile for another platform</td><td>needs thorough testing</td></tr><tr><td>Refactor or rewrite</td><td>convert COBOL to Java or cloud-native services, often incrementally with AI-assisted tools</td><td>highest risk and cost; use the <strong>strangler pattern</strong> to replace pieces gradually behind the same API</td></tr><tr><td>Replace</td><td>buy a packaged system</td><td>long and disruptive</td></tr></tbody></table></div>\n",
    "<p>Rewrite projects are famous for slipping or failing when business rules are poorly documented. Reverse-engineering rules from COBOL and making tests from real data is where a veteran with L1 and application knowledge is irreplaceable.</p>\n",
    "<h3>Skills and roles this creates</h3>\n",
    "<p>Mainframe DevOps engineer, integration engineer (APIs and MQ), mainframe SRE or platform engineer, modernisation analyst, and DevOps consultant in system integrators. All value a person who speaks both worlds.</p>\n",
    "<h3>Worked example: end-to-end trace</h3>\n",
    "<p>A customer checks an account balance on a mobile app. The API gateway adds <code>traceparent</code>; the gateway calls z/OS Connect; the CICS program logs the trace ID in a transaction record; SMF 110 data plus the application log are forwarded to Splunk. A dashboard joins the records by trace ID and shows 120 ms in the gateway, 15 ms in z/OS Connect and 380 ms in CICS-to-Db2, pointing at a Db2 access path. The team uses EXPLAIN (from your Db2 lessons) to fix it.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not let the cloud front end call the mainframe directly for every click. Add caching, throttling and circuit breakers so unexpected traffic does not raise MIPS costs or overload the back end.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Connects to Mainframe track lessons T55 (IBM MQ) and T56 (z/OS Connect), and Db2 lessons T31 to T37.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How would you integrate a mainframe system with a cloud application?\" Expose capabilities as secure, versioned APIs (z/OS Connect behind an API gateway), use MQ or Kafka for asynchronous flows, replicate data with CDC where needed, propagate trace IDs and monitor end to end.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Draw the architecture of a bank balance check across mobile app, API gateway, z/OS Connect, CICS and Db2, mark where you would put authentication, caching, metrics and tracing.</p>"
  ].join(""),
  "mins": 4
};
D.quiz.D54 = [
  ["What does z/OS Connect do?", "Exposes mainframe programs and data as REST APIs described by OpenAPI."],
  ["What is the strangler pattern?", "Gradually replacing parts of a legacy system behind a stable interface until the old system can be retired."],
  ["Why propagate a trace ID across platforms?", "It links all work for one request, making cross-platform latency and failures traceable."]
];
