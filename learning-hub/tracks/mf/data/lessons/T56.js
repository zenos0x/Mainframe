// T56: z/OS Connect and REST (concept)
D.lessons.T56 = {
  "title": "z/OS Connect and REST (concept)",
  "summary": "APIs expose existing mainframe programs and data as JSON services so mobile apps and cloud systems can use them.",
  "lead": "APIs expose existing mainframe programs and data as JSON services so mobile apps and cloud systems can use them.",
  "html": [
    "<h3>The idea</h3>\n",
    "<p>Modern applications call REST APIs over HTTPS and exchange JSON. A mainframe application written in COBOL does not speak JSON, so an API layer sits in front and translates.</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>Client (app / web) --HTTPS+JSON--&gt; API layer --COMMAREA/channel--&gt; CICS COBOL program\n                                          \\--&gt; IMS, Db2 or batch</code></pre></figure>\n",
    "<h3>Options on z/OS</h3>\n",
    "<ul><li><strong>z/OS Connect:</strong> maps JSON requests to COBOL copybook structures and calls CICS, IMS, Db2 and other back ends, and publishes an OpenAPI description.</li><li><strong>CICS web support or Liberty:</strong> CICS exposes programs directly as services.</li><li><strong>Db2 REST services:</strong> expose SQL statements as endpoints.</li><li>An <strong>API gateway</strong> in front adds security, throttling and monitoring.</li></ul>\n",
    "<h3>What you need to know</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>HTTP verb</th><th>Typical operation</th></tr></thead><tbody><tr><td><code>GET</code></td><td>Read</td></tr><tr><td><code>POST</code></td><td>Create</td></tr><tr><td><code>PUT</code></td><td>Replace or update</td></tr><tr><td><code>DELETE</code></td><td>Remove</td></tr></tbody></table></div>\n",
    "<p>Status codes: 200 OK, 201 Created, 400 bad request, 401/403 not authorised, 404 not found, 500 server error.</p>\n",
    "<h3>Why it matters for you</h3>\n",
    "<p>You will probably not build the gateway, but you will maintain the COBOL behind it. Know that changing a copybook can change an API contract, keep programs focused on one task with clear inputs and outputs, and be able to read JSON.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How can a mobile app use a mainframe program?\" Describe REST/JSON through an API layer calling the program in CICS.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write a JSON example for a customer inquiry request and response, then map each field to a COBOL copybook item.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T56 = [
  ["Which HTTP verb usually maps to a read?", "GET."],
  ["What does z/OS Connect do?", "Maps JSON requests to mainframe program interfaces and back."],
  ["What status code means \"not found\"?", "404."]
];
