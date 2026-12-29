D.cheats.push({
  "id": "cicd",
  "title": "Pipeline snippets",
  "short": "CI/CD",
  "lead": "The same job expressed in the main pipeline languages.",
  "html": [
    "<h3>GitHub Actions</h3>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">on</span>: [push, pull_request]\n<span class=\"k\">jobs</span>:\n  <span class=\"k\">test</span>:\n    <span class=\"k\">runs-on</span>: ubuntu-latest\n    <span class=\"k\">steps</span>:\n      - <span class=\"k\">uses</span>: actions/checkout@v4\n      - <span class=\"k\">uses</span>: actions/setup-python@v5\n        <span class=\"k\">with</span>: {python-version: <span class=\"s\">\"3.12\"</span>, cache: pip}\n      - <span class=\"k\">run</span>: pip install -r requirements.txt &amp;&amp; pytest -q</code></pre></figure>\n",
    "<h3>GitLab CI</h3>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">stages</span>: [test]\n<span class=\"k\">test</span>:\n  <span class=\"k\">stage</span>: test\n  <span class=\"k\">image</span>: python:<span class=\"n\">3.12</span>\n  <span class=\"k\">script</span>: [pip install -r requirements.txt, pytest -q]</code></pre></figure>\n",
    "<h3>Jenkins declarative</h3>\n",
    "<figure class=\"code\"><figcaption><span>Jenkinsfile</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">pipeline</span> {\n  <span class=\"k\">agent</span> any\n  <span class=\"k\">stages</span> { <span class=\"k\">stage</span>(<span class=\"s\">'Test'</span>) { <span class=\"k\">steps</span> { <span class=\"k\">sh</span> <span class=\"s\">'pip install -r requirements.txt &amp;&amp; pytest -q'</span> } } }\n  <span class=\"k\">post</span> { <span class=\"k\">failure</span> { <span class=\"k\">echo</span> <span class=\"s\">'failed'</span> } }\n}</code></pre></figure>\n",
    "<h3>Azure Pipelines</h3>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">trigger</span>: [main]\n<span class=\"k\">pool</span>: {vmImage: ubuntu-latest}\n<span class=\"k\">steps</span>:\n  - <span class=\"k\">script</span>: pip install -r requirements.txt &amp;&amp; pytest -q</code></pre></figure>\n",
    "<h3>Concept map</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Idea</th><th>GitHub</th><th>GitLab</th><th>Azure</th><th>Jenkins</th></tr></thead><tbody><tr><td>Runner</td><td>runner</td><td>runner</td><td>agent</td><td>agent</td></tr><tr><td>Secret</td><td>secrets</td><td>CI/CD variables</td><td>variable group</td><td>credentials</td></tr><tr><td>Manual gate</td><td>environment reviewers</td><td><code>when: manual</code></td><td>environment check</td><td><code>input</code></td></tr><tr><td>Reuse</td><td>reusable workflow</td><td>include</td><td>template</td><td>shared library</td></tr></tbody></table></div>"
  ].join("")
});
