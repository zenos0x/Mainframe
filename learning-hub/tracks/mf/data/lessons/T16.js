// T16: IDCAMS
D.lessons.T16 = {
  "title": "IDCAMS",
  "summary": "IDCAMS is the utility for VSAM datasets and catalog work: define, load, list, print and delete.",
  "lead": "IDCAMS is the utility for VSAM datasets and catalog work: define, load, list, print and delete.",
  "html": [
    "<p>IDCAMS (Access Method Services) reads control statements from <code>SYSIN</code>. Line continuation uses a trailing hyphen (<code>-</code>).</p>\n",
    "<h3>Common commands</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Purpose</th></tr></thead><tbody><tr><td><code>DEFINE CLUSTER</code></td><td>Create a VSAM dataset</td></tr><tr><td><code>DEFINE GDG</code></td><td>Create a GDG base</td></tr><tr><td><code>REPRO</code></td><td>Copy records between datasets (load or unload)</td></tr><tr><td><code>LISTCAT</code></td><td>Show catalog entries and attributes</td></tr><tr><td><code>PRINT</code></td><td>Display records in character or hex</td></tr><tr><td><code>DELETE</code></td><td>Remove a dataset or catalog entry</td></tr><tr><td><code>ALTER</code></td><td>Change attributes such as the name</td></tr><tr><td><code>VERIFY</code></td><td>Fix end-of-data after an abnormal close</td></tr></tbody></table></div>\n",
    "<h3>Define a KSDS</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">IDCAM1</span>   <span class=\"k\">EXEC</span> PGM=IDCAMS\n//<span class=\"nm\">SYSPRINT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> *\n  <span class=\"k\">DEFINE</span> <span class=\"k\">CLUSTER</span> (NAME(MY.CUST.KSDS) -\n         INDEXED KEYS(10 0) RECORDSIZE(80 80) -\n         CYLINDERS(1 1) FREESPACE(10 10)) -\n     DATA  (NAME(MY.CUST.KSDS.DATA)) -\n     INDEX (NAME(MY.CUST.KSDS.INDEX))\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<p><code>KEYS(10 0)</code> means the key is 10 bytes long starting at offset 0. <code>RECORDSIZE(average maximum)</code>. A VOLUMES parameter may be needed at sites without storage management.</p>\n",
    "<h3>Load, list and print</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> *\n  <span class=\"k\">REPRO</span> INDATASET(MY.CUST.INPUT) OUTDATASET(MY.CUST.KSDS)\n  <span class=\"k\">LISTCAT</span> ENTRIES(MY.CUST.KSDS) ALL\n  <span class=\"k\">PRINT</span> INDATASET(MY.CUST.KSDS) CHARACTER <span class=\"k\">COUNT</span>(10)\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<h3>Deleting safely</h3>\n",
    "<p><code>DELETE</code> of a dataset that does not exist returns return code 8, which can stop a rerunnable job. A common pattern is to add <code>SET MAXCC=0</code> after the delete so the step ends cleanly.</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>  <span class=\"k\">DELETE</span> MY.CUST.KSDS <span class=\"k\">CLUSTER</span> PURGE\n  <span class=\"k\">SET</span> <span class=\"k\">MAXCC</span>=0</code></pre></figure>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Loading an empty KSDS with <code>REPRO</code> requires the input in ascending key order; out-of-sequence records cause errors.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Know <code>DEFINE CLUSTER</code> parameters (<code>KEYS</code>, <code>RECORDSIZE</code>, <code>FREESPACE</code>, <code>CYLINDERS</code>) and what <code>REPRO</code>, <code>LISTCAT</code> and <code>PRINT</code> do.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Define a KSDS, load it with <code>REPRO</code> from a sorted file, list its attributes with <code>LISTCAT</code>, print ten records and delete it.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T16 = [
  ["What does <code>KEYS(10 0)</code> mean in DEFINE CLUSTER?", "A 10-byte key starting at offset 0 (the first byte)."],
  ["Why add <code>SET MAXCC=0</code> after a DELETE?", "DELETE of a missing dataset returns 8; resetting keeps the job rerunnable."],
  ["Which IDCAMS command copies records into a VSAM file?", "<code>REPRO</code>."]
];
