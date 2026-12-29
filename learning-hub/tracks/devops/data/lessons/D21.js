// D21: Build, test and artifact management
D.lessons.D21 = {
  "title": "Build, test and artifact management",
  "summary": "Build tools, test types, code quality gates, dependency handling, versioning and artifact repositories.",
  "lead": "A pipeline is only as trustworthy as its tests and its artifacts. This lesson covers what runs inside the build and test stages and where the output is stored.",
  "html": [
    "<h3>Build tools by language</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Language</th><th>Tool</th><th>Build command</th><th>Output</th></tr></thead><tbody><tr><td>Java</td><td>Maven, Gradle</td><td><code>mvn -B package</code>, <code>gradle build</code></td><td><code>.jar</code>, <code>.war</code></td></tr><tr><td>JavaScript</td><td>npm, yarn, pnpm</td><td><code>npm ci &amp;&amp; npm run build</code></td><td><code>dist/</code> folder</td></tr><tr><td>Python</td><td>pip, poetry, build</td><td><code>python -m build</code></td><td>wheel</td></tr><tr><td>Go</td><td>go</td><td><code>go build ./...</code></td><td>one binary</td></tr><tr><td>.NET</td><td>dotnet</td><td><code>dotnet publish -c Release</code></td><td>folder</td></tr><tr><td>COBOL on z/OS</td><td>DBB, zAppBuild</td><td>script driven</td><td>load modules</td></tr></tbody></table></div>\n",
    "<p>Use <code>npm ci</code> and lock files (<code>package-lock.json</code>, <code>poetry.lock</code>) so builds are reproducible. Cache dependency folders between runs to save minutes.</p>\n",
    "<h3>Maven essentials</h3>\n",
    "<p><code>pom.xml</code> lists dependencies and plugins. Phases run in order: <code>validate, compile, test, package, verify, install, deploy</code>. Running <code>mvn package</code> runs everything up to packaging. <code>~/.m2/repository</code> is the local cache.</p>\n",
    "<h3>Types of tests</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Type</th><th>Scope</th><th>Speed</th><th>Run</th></tr></thead><tbody><tr><td>Unit</td><td>one function or class</td><td>milliseconds</td><td>every commit</td></tr><tr><td>Integration</td><td>components with a database or API</td><td>seconds</td><td>every commit or merge</td></tr><tr><td>End-to-end</td><td>whole system through the UI</td><td>minutes</td><td>after deploy to test</td></tr><tr><td>Smoke</td><td>\"is it alive\" after deploy</td><td>seconds</td><td>every deploy</td></tr><tr><td>Performance</td><td>load behaviour</td><td>minutes to hours</td><td>scheduled or before release</td></tr><tr><td>Security</td><td>vulnerabilities</td><td>minutes</td><td>every commit (see DevSecOps)</td></tr></tbody></table></div>\n",
    "<p>Publish results in JUnit XML format so the CI tool can chart them. Track <strong>code coverage</strong>, but treat it as a signal, not a goal.</p>\n",
    "<h3>Static analysis and quality gates</h3>\n",
    "<ul><li><strong>Linters</strong> (flake8, eslint, hadolint, yamllint, shellcheck) catch style and simple bugs.</li><li><strong>SonarQube</strong> or SonarCloud analyses code for bugs, code smells, duplication, coverage and vulnerabilities, and applies a <strong>quality gate</strong>: a pass or fail rule such as \"no new critical issues and coverage on new code at least 80%\". The pipeline fails when the gate fails.</li></ul>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>sonar-scanner -Dsonar.projectKey=orders -Dsonar.sources=src \\\n  -Dsonar.host.url=$SONAR_URL -Dsonar.token=$SONAR_TOKEN</code></pre></figure>\n",
    "<h3>Semantic versioning</h3>\n",
    "<p>Version <code>MAJOR.MINOR.PATCH</code>: bump MAJOR for breaking changes, MINOR for new compatible features, PATCH for fixes. Example: <code>2.4.1</code> to <code>2.4.2</code> is a fix; <code>2.5.0</code> adds a feature; <code>3.0.0</code> breaks compatibility. Tag releases in Git (<code>v2.4.2</code>). For container images, tag with the commit SHA (immutable) as well as a human version; avoid relying only on <code>latest</code>.</p>\n",
    "<h3>Artifact repositories</h3>\n",
    "<p>Built outputs and third-party dependencies live in an <strong>artifact repository</strong>, not in Git.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Product</th><th>Typical use</th></tr></thead><tbody><tr><td>JFrog Artifactory, Sonatype Nexus</td><td>Maven, npm, PyPI, Docker, generic files, with proxy caches</td></tr><tr><td>GitHub Packages, GitLab Package Registry</td><td>built into the platform</td></tr><tr><td>Container registries: Docker Hub, GHCR, Amazon ECR, Azure ACR, Google Artifact Registry</td><td>images</td></tr></tbody></table></div>\n",
    "<p>Benefits: faster builds through caching, control over what dependencies are allowed, immutable releases with retention rules, and an audit trail.</p>\n",
    "<h3>Worked example: pipeline stage for a Java service</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>mvn -B verify                       <span class=\"c\"># compile, run unit and integration tests</span>\nmvn sonar:sonar -Dsonar.token=$SONAR_TOKEN   <span class=\"c\"># analysis and quality gate</span>\nmvn deploy -DskipTests              <span class=\"c\"># publish the jar to Nexus</span></code></pre></figure>\n",
    "<p>Then build the image <code>FROM eclipse-temurin:21-jre</code>, copy the jar, tag <code>orders:2.4.2-&lt;sha&gt;</code> and push to the registry.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not delete or overwrite a released artifact version. Releases are immutable; fix forward with a new version.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you make builds reproducible?\" Lock dependency versions, pin tool and base image versions, build in clean containers, and store artifacts with checksums.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Add pytest coverage and a flake8 step to your pipeline and fail the build if coverage drops below 70%.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D21 = [
  ["What does a quality gate do?", "It fails the pipeline when code analysis results break agreed thresholds."],
  ["Which change bumps the MAJOR version?", "A backward-incompatible (breaking) change."],
  ["Why tag images with the commit SHA?", "It gives an immutable, traceable link between an image and the exact source that built it."]
];
