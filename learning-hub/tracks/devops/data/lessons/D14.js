// D14: Data formats and APIs: JSON, YAML, REST and curl
D.lessons.D14 = {
  "title": "Data formats and APIs: JSON, YAML, REST and curl",
  "summary": "Read and write the formats every DevOps tool uses, and call HTTP APIs by hand.",
  "lead": "Pipelines, Kubernetes, Ansible, Terraform and cloud APIs all speak JSON or YAML. Being fluent saves hours of debugging indentation.",
  "html": [
    "<h3>JSON</h3>\n",
    "<figure class=\"code\"><figcaption><span>JSON</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>{\n  <span class=\"s\">\"service\"</span>: <span class=\"s\">\"orders\"</span>,\n  <span class=\"s\">\"replicas\"</span>: <span class=\"n\">3</span>,\n  <span class=\"s\">\"enabled\"</span>: <span class=\"k\">true</span>,\n  <span class=\"s\">\"ports\"</span>: [<span class=\"n\">80</span>, <span class=\"n\">443</span>],\n  <span class=\"s\">\"owner\"</span>: { <span class=\"s\">\"team\"</span>: <span class=\"s\">\"payments\"</span>, <span class=\"s\">\"oncall\"</span>: <span class=\"k\">null</span> }\n}</code></pre></figure>\n",
    "<p>Rules: keys in double quotes, no trailing commas, no comments, values are string, number, boolean, null, array or object.</p>\n",
    "<h3>YAML</h3>\n",
    "<p>YAML is a human-friendlier superset used for config. <strong>Indentation with spaces (never tabs) is the structure.</strong></p>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">service</span>: orders\n<span class=\"k\">replicas</span>: <span class=\"n\">3</span>\n<span class=\"k\">enabled</span>: <span class=\"k\">true</span>\n<span class=\"k\">ports</span>:\n  - <span class=\"n\">80</span>\n  - <span class=\"n\">443</span>\n<span class=\"k\">owner</span>:\n  <span class=\"k\">team</span>: payments\n  <span class=\"k\">oncall</span>: <span class=\"k\">null</span>\n<span class=\"k\">description</span>: |           <span class=\"c\"># block scalar: keeps newlines</span>\n  Handles order intake.\n  Owned by payments.\n<span class=\"k\">image</span>: <span class=\"s\">\"nginx:1.27\"</span>      <span class=\"c\"># quote values that could be misread</span></code></pre></figure>\n",
    "<p>Common traps:</p>\n",
    "<ul><li><code>no</code>, <code>yes</code>, <code>on</code>, <code>off</code> can be read as booleans in YAML 1.1; quote them (<code>\"no\"</code>).</li><li><code>version: 1.10</code> becomes the number 1.1; write <code>\"1.10\"</code>.</li><li>Anchors reduce repetition: <code>base: &amp;b {a: 1}</code> then <code>copy: *b</code>.</li><li>Multiple documents in one file are separated by <code>---</code> (Kubernetes uses this).</li></ul>\n",
    "<p>Validate with <code>yamllint file.yaml</code> or <code>python3 -c \"import yaml,sys; yaml.safe_load(open(sys.argv[1]))\" file.yaml</code>.</p>\n",
    "<h3>REST APIs</h3>\n",
    "<p>REST uses HTTP methods on resource URLs: <code>GET /orders/42</code>, <code>POST /orders</code>, <code>DELETE /orders/42</code>. Responses carry a status code and usually JSON. Authentication styles: <strong>API key</strong> in a header, <strong>Bearer token</strong> (<code>Authorization: Bearer &lt;token&gt;</code>), <strong>basic auth</strong>, or <strong>OAuth 2</strong> flows that exchange credentials for short-lived tokens.</p>\n",
    "<h3>curl for API work</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">curl</span> -s https://httpbin.org/get                            <span class=\"c\"># GET</span>\n<span class=\"k\">curl</span> -s -o /dev/null -w <span class=\"s\">\"%{http_code} %{time_total}\\n\"</span> https://example.com    <span class=\"c\"># status and timing</span>\n<span class=\"k\">curl</span> -X POST https://httpbin.org/post \\\n     -H <span class=\"s\">\"Content-Type: application/json\"</span> \\\n     -H <span class=\"s\">\"Authorization: Bearer $TOKEN\"</span> \\\n     -d <span class=\"s\">'{\"name\":\"demo\",\"replicas\":2}'</span>\n<span class=\"k\">curl</span> -fsSL https://example.com/install.sh | less           <span class=\"c\"># inspect before running!</span>\n<span class=\"k\">curl</span> -I https://example.com                                <span class=\"c\"># headers only</span>\n<span class=\"k\">curl</span> --retry <span class=\"n\">3</span> --max-time <span class=\"n\">10</span> https://example.com/health</code></pre></figure>\n",
    "<p>Useful flags: <code>-s</code> quiet, <code>-S</code> still show errors, <code>-f</code> fail on HTTP errors, <code>-L</code> follow redirects, <code>-H</code> header, <code>-d</code> body, <code>-o</code> output file.</p>\n",
    "<h3>Webhooks</h3>\n",
    "<p>A <strong>webhook</strong> is the reverse of polling: a system sends an HTTP POST to your URL when something happens (a Git push, a failed build). Pipelines and chat alerts rely on them. Verify the signature header so strangers cannot trigger your endpoint.</p>\n",
    "<h3>Worked example: convert between formats</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">echo</span> <span class=\"s\">'{\"name\":\"web\",\"replicas\":2}'</span> | yq -P <span class=\"s\">'.'</span> -p json -o yaml\n<span class=\"c\"># name: web</span>\n<span class=\"c\"># replicas: 2</span></code></pre></figure>\n",
    "<p>Or in Python: <code>yaml.safe_dump(json.loads(text))</code>. Tools such as <code>yq</code> and <code>jq</code> do the same on the command line.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Piping <code>curl ... | bash</code> from an untrusted URL runs arbitrary code on your machine. Download, read, then run.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"PUT versus PATCH?\" PUT replaces the whole resource; PATCH changes only the supplied fields.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Call a public API (for example the GitHub or a weather API) with curl, filter the answer with jq, then repeat it in Python.</p>"
  ].join(""),
  "mins": 2
};
D.quiz.D14 = [
  ["Why quote <code>\"no\"</code> in YAML?", "Some parsers read unquoted no as the boolean false."],
  ["What is a webhook?", "An HTTP request sent by a system to your URL when an event occurs."],
  ["Which curl flag makes HTTP errors return a non-zero exit code?", "<code>-f</code> (or <code>--fail</code>)."]
];
