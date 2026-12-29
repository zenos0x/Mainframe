D.cheats.push({
  "id": "jcl",
  "title": "JCL",
  "short": "JCL",
  "lead": "The statements, parameters and patterns you will type most often.",
  "html": [
    "<h3>Statement skeleton</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">JOBNAME</span>  <span class=\"k\">JOB</span> (ACCT),<span class=\"s\">'NAME'</span>,CLASS=A,MSGCLASS=X,NOTIFY=<span class=\"n\">&amp;SYSUID</span>\n//<span class=\"nm\">STEPNAME</span> <span class=\"k\">EXEC</span> PGM=PROGRAM       (or PROC=name)\n//<span class=\"nm\">DDNAME</span>   <span class=\"k\">DD</span> DSN=A.B.C,DISP=SHR\n//<span class=\"nm\">SYSOUT</span>   <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> *\n  control statements\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<h3>DD parameters</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Parameter</th><th>Use</th></tr></thead><tbody><tr><td><code>DSN=</code></td><td>Dataset name; <code>DSN=A.B(MEM)</code> for a member; <code>DSN=&amp;&amp;TEMP</code> for a temporary dataset</td></tr><tr><td><code>DISP=(status,normal,abnormal)</code></td><td>Status NEW, OLD, SHR, MOD; disposition CATLG, UNCATLG, KEEP, DELETE, PASS</td></tr><tr><td><code>SPACE=(CYL,(p,s),RLSE)</code></td><td>Primary and secondary space; add a third value for PDS directory blocks</td></tr><tr><td><code>DCB=(RECFM=FB,LRECL=80,BLKSIZE=0)</code></td><td>Record format, length, and system-chosen block size</td></tr><tr><td><code>LIKE=dsn</code></td><td>Copy attributes from a model dataset</td></tr><tr><td><code>UNIT=SYSDA</code>, <code>VOL=SER=xxxxxx</code></td><td>Device group and specific volume</td></tr><tr><td><code>SYSOUT=*</code> / <code>DUMMY</code> / <code>DD *</code></td><td>Print, discard or in-stream data</td></tr></tbody></table></div>\n",
    "<h3>Control</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Need</th><th>Coding</th></tr></thead><tbody><tr><td>Run a step only if earlier steps were fine</td><td><code>COND=(4,LT)</code> or <code>IF (STEP1.RC &lt;= 4) THEN</code></td></tr><tr><td>Run a step if another abended</td><td><code>COND=EVEN</code> or <code>IF (ABEND) THEN</code></td></tr><tr><td>Check syntax only</td><td><code>TYPRUN=SCAN</code> on JOB</td></tr><tr><td>Restart at a step</td><td><code>RESTART=stepname</code> on JOB</td></tr><tr><td>Procedure library</td><td><code>// JCLLIB ORDER=(MY.PROCLIB)</code></td></tr><tr><td>Symbolic parameter</td><td><code>&amp;NAME</code> and <code>// SET NAME=value</code></td></tr></tbody></table></div>\n",
    "<h3>GDG references</h3>\n",
    "<p><code>DSN=BASE(0)</code> current, <code>(-1)</code> previous, <code>(+1)</code> new.</p>\n",
    "<h3>Return code convention</h3>\n",
    "<p>0 success, 4 warning, 8 error, 12 severe, 16 terminal.</p>"
  ].join("")
});
