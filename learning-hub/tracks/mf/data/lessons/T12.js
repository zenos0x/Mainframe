// T12: Condition codes and job control
D.lessons.T12 = {
  "title": "Condition codes and job control",
  "summary": "Each step ends with a return code; COND and IF/THEN/ELSE use those codes to decide which later steps should run.",
  "lead": "Each step ends with a return code; COND and IF/THEN/ELSE use those codes to decide which later steps should run.",
  "html": [
    "<h3>Return codes and abends</h3>\n",
    "<p>By convention: <strong>0</strong> success, <strong>4</strong> warning, <strong>8</strong> error, <strong>12</strong> severe error, <strong>16</strong> terminal error. A program can also <strong>abend</strong> (end abnormally), producing a system code such as <code>S0C7</code> or a user code such as <code>U0999</code>. An abend is different from a non-zero return code, and abends are the only thing the <code>ABEND</code> test in IF statements checks.</p>\n",
    "<h3>IF/THEN/ELSE/ENDIF</h3>\n",
    "<p>Preferred in modern JCL because it reads clearly:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">STEP01</span>   <span class=\"k\">EXEC</span> PGM=EDIT01\n//<span class=\"nm\"></span>   <span class=\"k\">IF</span> (STEP01.RC = 0) <span class=\"k\">THEN</span>\n//<span class=\"nm\">STEP02</span>   <span class=\"k\">EXEC</span> PGM=UPDATE01\n//<span class=\"nm\"></span>   <span class=\"k\">ELSE</span>\n//<span class=\"nm\">STEP03</span>   <span class=\"k\">EXEC</span> PGM=ERRRPT\n//<span class=\"nm\"></span>   <span class=\"k\">ENDIF</span></code></pre></figure>\n",
    "<p>You can test <code>stepname.RC</code>, <code>ABEND</code>, <code>¬ABEND</code>, <code>RUN</code> and <code>ABENDCC=S0C7</code>, using operators like <code>=</code>, <code>¬=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> and <code>&gt;=</code>, and combine tests with <code>AND</code> and <code>OR</code>.</p>\n",
    "<h3>COND</h3>\n",
    "<p><code>COND=(code,operator)</code> on an EXEC statement <strong>bypasses the step when the test is true</strong>. The result reads backwards, which is why it confuses beginners.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Coding</th><th>Effect</th></tr></thead><tbody><tr><td><code>COND=(4,LT)</code></td><td>Skip this step if 4 is less than any earlier return code; in other words, run only if all earlier return codes are 4 or less</td></tr><tr><td><code>COND=(0,NE)</code></td><td>Skip if any earlier return code is not 0</td></tr><tr><td><code>COND=(0,NE,STEP01)</code></td><td>Test only STEP01's return code</td></tr><tr><td><code>COND=EVEN</code></td><td>Run even if an earlier step abended</td></tr><tr><td><code>COND=ONLY</code></td><td>Run only if an earlier step abended</td></tr></tbody></table></div>\n",
    "<h3>Flush on error</h3>\n",
    "<p>If JES finds a JCL error, the job is \"flushed\": no steps run. If a step abends, later steps are bypassed unless you coded <code>COND=EVEN</code> or an <code>IF</code> that allows them.</p>\n",
    "<h3>Worked example: which steps run?</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">STEP01</span>   <span class=\"k\">EXEC</span> PGM=EDIT01\n//<span class=\"nm\"></span>   <span class=\"k\">IF</span> (STEP01.RC = 0) <span class=\"k\">THEN</span>\n//<span class=\"nm\">STEP02</span>   <span class=\"k\">EXEC</span> PGM=UPDATE01\n//<span class=\"nm\"></span>   <span class=\"k\">ELSE</span>\n//<span class=\"nm\">STEP03</span>   <span class=\"k\">EXEC</span> PGM=ERRRPT\n//<span class=\"nm\"></span>   <span class=\"k\">ENDIF</span></code></pre></figure>\n",
    "<div class=\"tw\"><table><thead><tr><th>STEP01 return code</th><th>STEP02</th><th>STEP03</th></tr></thead><tbody><tr><td>0</td><td>runs</td><td>skipped</td></tr><tr><td>4</td><td>skipped</td><td>runs</td></tr><tr><td>8</td><td>skipped</td><td>runs</td></tr></tbody></table></div>\n",
    "<p>The same idea with <code>COND</code>: if STEP02 is coded <code>COND=(4,LT)</code>, it is <strong>bypassed when 4 is less than any earlier return code</strong>. After a STEP01 return code of 0 or 4 it runs; after 8 it is bypassed. Reading <code>COND</code> as \"skip if this is true\" is what keeps it straight.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Mixing <code>COND</code> on the JOB statement with <code>COND</code> on steps can skip more than you intended. Choose one style per job and prefer IF/THEN/ELSE.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"COND versus IF/THEN/ELSE?\" Say IF/THEN/ELSE is easier to read, can test abends and specific steps, while COND tests the opposite way (bypass when true).</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Build a three-step job where step 1 returns 0 on good input and 8 on bad input (you can make IDCAMS do this), then route to different steps with IF/THEN/ELSE.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T12 = [
  ["What return code usually means a warning?", "4."],
  ["How do you read <code>COND=(4,LT)</code>?", "Bypass the step if 4 is less than the return code of an earlier step."],
  ["Why prefer IF/THEN/ELSE over COND?", "It reads naturally, can test specific steps and abends, and avoids the inverted logic of COND."]
];
