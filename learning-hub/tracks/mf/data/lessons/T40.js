// T40: IDCAMS commands for VSAM
D.lessons.T40 = {
  "title": "IDCAMS commands for VSAM",
  "summary": "Defining, loading, inspecting and repairing VSAM datasets all go through IDCAMS.",
  "lead": "Defining, loading, inspecting and repairing VSAM datasets all go through IDCAMS.",
  "html": [
    "<h3>DEFINE CLUSTER, in more detail</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>  <span class=\"k\">DEFINE</span> <span class=\"k\">CLUSTER</span> (NAME(MY.CUST.KSDS)    -\n         INDEXED                         -\n         KEYS(10 0)                      -\n         RECORDSIZE(80 120)              -\n         CYLINDERS(5 2)                  -\n         FREESPACE(10 10)                -\n         SHAREOPTIONS(2 3))              -\n     DATA  (NAME(MY.CUST.KSDS.DATA)      -\n            CONTROLINTERVALSIZE(4096))   -\n     INDEX (NAME(MY.CUST.KSDS.INDEX))</code></pre></figure>\n",
    "<p>Other organisations: <code>NONINDEXED</code> (ESDS), <code>NUMBERED</code> (RRDS), <code>LINEAR</code>. <code>SHAREOPTIONS</code> control how many jobs can read or write at the same time, and <code>REUSE</code> lets the file be reset and reloaded.</p>\n",
    "<h3>REPRO</h3>\n",
    "<p>Copies data between a VSAM or non-VSAM dataset and another:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>  <span class=\"k\">REPRO</span> INFILE(INDD) OUTFILE(OUTDD)\n  <span class=\"k\">REPRO</span> INDATASET(MY.CUST.KSDS) OUTDATASET(MY.CUST.BACKUP)\n  <span class=\"k\">REPRO</span> INDATASET(MY.CUST.KSDS) OUTDATASET(MY.CUST.OUT) -\n        FROMKEY(100000) TOKEY(199999)</code></pre></figure>\n",
    "<p>Useful options include <code>COUNT(n)</code>, <code>SKIP(n)</code> and <code>REPLACE</code>.</p>\n",
    "<h3>LISTCAT, PRINT, VERIFY, ALTER, DELETE</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>  <span class=\"k\">LISTCAT</span> ENTRIES(MY.CUST.KSDS) ALL\n  <span class=\"k\">LISTCAT</span> LEVEL(MY.CUST) \n  <span class=\"k\">PRINT</span> INDATASET(MY.CUST.KSDS) CHARACTER <span class=\"k\">COUNT</span>(20)\n  <span class=\"k\">PRINT</span> INDATASET(MY.CUST.KSDS) HEX FROMKEY(100000) <span class=\"k\">COUNT</span>(5)\n  <span class=\"k\">VERIFY</span> DATASET(MY.CUST.KSDS)\n  <span class=\"k\">ALTER</span> MY.CUST.KSDS NEWNAME(MY.CUST.KSDS.OLD)\n  <span class=\"k\">DELETE</span> MY.CUST.KSDS <span class=\"k\">CLUSTER</span> PURGE</code></pre></figure>\n",
    "<ul><li><strong>VERIFY</strong> repairs the end-of-data information after a job abends while the file was open.</li><li><strong>EXPORT/IMPORT</strong> move or back up a dataset together with its catalog information.</li></ul>\n",
    "<h3>Reading results</h3>\n",
    "<p>Check <code>IDC</code> messages and the condition codes: 0 success, 4 a warning, 8 a failure such as \"entry not found\", and 12 or more for serious errors.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Deleting a cluster that does not exist returns 8. Add <code>SET MAXCC=0</code> after the delete when you want the job to be rerunnable.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you copy a KSDS to a flat file and back?\" (<code>REPRO</code>) and \"What does VERIFY do?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Define a KSDS, load it, print records by key range, back it up with <code>REPRO</code>, delete it and restore it from the backup.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T40 = [
  ["What does VERIFY repair?", "The end-of-data information after the dataset was not closed properly."],
  ["What IDCAMS command shows catalog attributes?", "<code>LISTCAT</code>."],
  ["What does <code>REPRO FROMKEY TOKEY</code> do?", "Copies only the records in that key range."]
];
