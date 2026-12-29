D.cheats.push({
  "id": "zowe",
  "title": "Zowe and z/OS DevOps",
  "short": "Zowe",
  "lead": "Zowe CLI, DBB and Ansible commands for z/OS delivery.",
  "html": [
    "<h3>Zowe CLI</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>zowe config init --global-config\nzowe zos-files list data-set <span class=\"s\">\"USER.*\"</span>; zowe zos-files list all-members <span class=\"s\">\"USER.COBOL\"</span>\nzowe zos-files download data-set <span class=\"s\">\"USER.COBOL(PGM)\"</span> -f pgm.cbl\nzowe zos-files upload file-to-data-set pgm.cbl <span class=\"s\">\"USER.COBOL(PGM)\"</span>\nzowe zos-jobs submit data-set <span class=\"s\">\"USER.JCL(RUN)\"</span> --wait-for-output --rfj\nzowe zos-jobs list jobs --owner USER --prefix NIGHT*\nzowe zos-jobs view all-spool-content JOB01234\nzowe zos-tso issue command <span class=\"s\">\"TIME\"</span>; zowe zos-console issue command <span class=\"s\">\"D A,L\"</span></code></pre></figure>\n",
    "<h3>Git and encoding</h3>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>*.cbl zos-working-tree-encoding=ibm-1047 text eol=lf\n*.cpy zos-working-tree-encoding=ibm-1047 text eol=lf\n*.jcl zos-working-tree-encoding=ibm-1047 text eol=lf</code></pre></figure>\n",
    "<h3>DBB and zAppBuild</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>$DBB_HOME/bin/groovyz build.groovy --workspace WS --application APP --outDir OUT --hlq HLQ --fullBuild\n$DBB_HOME/bin/groovyz build.groovy --workspace WS --application APP --outDir OUT --hlq HLQ --impactBuild</code></pre></figure>\n",
    "<h3>Ansible for z/OS modules</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Module</th><th>Use</th></tr></thead><tbody><tr><td><code>zos_job_submit</code></td><td>submit JCL and wait</td></tr><tr><td><code>zos_job_query</code> and <code>zos_job_output</code></td><td>job status and spool</td></tr><tr><td><code>zos_data_set</code></td><td>create or delete datasets</td></tr><tr><td><code>zos_copy</code> and <code>zos_fetch</code></td><td>move files</td></tr><tr><td><code>zos_operator</code></td><td>operator command</td></tr><tr><td><code>zos_tso_command</code></td><td>TSO command</td></tr></tbody></table></div>\n",
    "<h3>Deployment checklist for a CICS Db2 COBOL change</h3>\n",
    "<p>Promote load module, BIND package, refresh program (NEWCOPY or PHASEIN), update scheduler if needed, smoke test, record evidence.</p>"
  ].join("")
});
