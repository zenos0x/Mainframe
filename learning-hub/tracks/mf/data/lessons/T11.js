// T11: DISP, SPACE, DCB and UNIT
D.lessons.T11 = {
  "title": "DISP, SPACE, DCB and UNIT",
  "summary": "DISP controls how a dataset is used and what happens to it afterward; SPACE and DCB define a new dataset's size and record layout.",
  "lead": "DISP controls how a dataset is used and what happens to it afterward; SPACE and DCB define a new dataset's size and record layout.",
  "html": [
    "<h3>DISP</h3>\n",
    "<p><code>DISP=(status,normal-end,abnormal-end)</code></p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Status</th><th>Meaning</th></tr></thead><tbody><tr><td><code>NEW</code></td><td>Create a new dataset</td></tr><tr><td><code>OLD</code></td><td>Existing; exclusive access</td></tr><tr><td><code>SHR</code></td><td>Existing; shared read access</td></tr><tr><td><code>MOD</code></td><td>Append to existing, or create if absent</td></tr></tbody></table></div>\n",
    "<div class=\"tw\"><table><thead><tr><th>Disposition</th><th>Action</th></tr></thead><tbody><tr><td><code>CATLG</code></td><td>Keep and catalog it</td></tr><tr><td><code>UNCATLG</code></td><td>Keep but remove from catalog</td></tr><tr><td><code>KEEP</code></td><td>Keep as is</td></tr><tr><td><code>DELETE</code></td><td>Remove it</td></tr><tr><td><code>PASS</code></td><td>Pass to a later step in the job</td></tr></tbody></table></div>\n",
    "<p>If you omit <code>DISP</code> altogether, the default is <code>(NEW,DELETE,DELETE)</code>: a temporary dataset that vanishes at the end of the step.</p>\n",
    "<p>Common combinations:</p>\n",
    "<ul><li><code>DISP=SHR</code> read an existing dataset.</li><li><code>DISP=(NEW,CATLG,DELETE)</code> create and keep it, but delete it if the step fails.</li><li><code>DISP=(OLD,DELETE)</code> use it exclusively and delete it afterwards.</li><li><code>DISP=(MOD,CATLG)</code> append records to the end.</li></ul>\n",
    "<h3>Creating a dataset</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">OUT1</span> <span class=\"k\">DD</span> DSN=MY.NEW.DATA,DISP=(NEW,CATLG,DELETE),\n//<span class=\"nm\"></span>        UNIT=SYSDA,SPACE=(TRK,(10,5),RLSE),\n//<span class=\"nm\"></span>        DCB=(RECFM=FB,LRECL=80,BLKSIZE=0)</code></pre></figure>\n",
    "<ul><li><strong>SPACE</strong>: <code>(unit,(primary,secondary,directory))</code>. Units are <code>TRK</code>, <code>CYL</code> or block size. A PDS needs directory blocks, for example <code>SPACE=(CYL,(5,1,20))</code>. <code>RLSE</code> frees unused space at close.</li><li><strong>DCB</strong>: record format (<code>RECFM</code>), record length (<code>LRECL</code>) and block size. <code>BLKSIZE=0</code> lets the system choose.</li><li><strong>UNIT</strong>: the device type or group (<code>SYSDA</code> is a common disk group).</li><li><code>LIKE=MY.MODEL.DS</code> copies attributes from an existing dataset, saving typing.</li><li>For a PDSE use <code>DSNTYPE=LIBRARY</code>.</li></ul>\n",
    "<h3>Worked example: what DISP does after success and failure</h3>\n",
    "<p>Consider <code>//OUT1 DD DSN=MY.NEW.DATA,DISP=(NEW,CATLG,DELETE)</code>:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>What happens to the step</th><th>Result for MY.NEW.DATA</th></tr></thead><tbody><tr><td>Ends normally (any return code, no abend)</td><td>Created and <strong>cataloged</strong></td></tr><tr><td>Abends</td><td><strong>Deleted</strong> (nothing left behind)</td></tr></tbody></table></div>\n",
    "<p>Now consider <code>DISP=(NEW,CATLG,CATLG)</code>. After an abend the partly written dataset is cataloged and kept, so the next run fails with a \"duplicate dataset name\" error until you delete it. This is why <code>DELETE</code> is normally the third subparameter for new datasets in reruns.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> <code>DISP=OLD</code> on a dataset another job is using makes your job wait, or fail, because OLD is exclusive. Use <code>SHR</code> for read-only access.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Explain every subparameter of <code>DISP=(NEW,CATLG,DELETE)</code>, and what happens if you leave DISP out.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create the same dataset three times with different DISP and SPACE settings and observe the messages in the job log (for example \"dataset not found\" or \"duplicate name\").</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T11 = [
  ["What is the default DISP if you omit it?", "<code>(NEW,DELETE,DELETE)</code>, a temporary dataset."],
  ["Why use <code>DISP=(NEW,CATLG,DELETE)</code> for a new output file?", "It is kept if the step ends normally and removed if the step abends, so the job can be rerun safely."],
  ["What does <code>BLKSIZE=0</code> mean?", "Let the system choose an efficient block size."]
];
