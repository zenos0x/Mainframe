// T14: Generation Data Groups (GDG)
D.lessons.T14 = {
  "title": "Generation Data Groups (GDG)",
  "summary": "A GDG keeps a rolling set of dated versions of the same dataset, which is how daily and weekly batch files are normally managed.",
  "lead": "A GDG keeps a rolling set of dated versions of the same dataset, which is how daily and weekly batch files are normally managed.",
  "html": [
    "<p>A <strong>generation data group</strong> is a collection of related datasets sharing one base name. Each version is a <strong>generation</strong> with a system-assigned name such as <code>MY.DAILY.FILE.G0005V00</code>, which you never type. You refer to it by relative position.</p>\n",
    "<h3>Relative references</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Reference</th><th>Meaning</th></tr></thead><tbody><tr><td><code>MY.DAILY.FILE(0)</code></td><td>The newest (current) generation</td></tr><tr><td><code>MY.DAILY.FILE(-1)</code></td><td>The previous generation</td></tr><tr><td><code>MY.DAILY.FILE(+1)</code></td><td>A new generation to be created in this job</td></tr></tbody></table></div>\n",
    "<p>Within a single job, <code>(+1)</code> always refers to the same new generation, even though other steps may read it.</p>\n",
    "<h3>Defining the base</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">DEFGDG</span>   <span class=\"k\">EXEC</span> PGM=IDCAMS\n//<span class=\"nm\">SYSPRINT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> *\n  <span class=\"k\">DEFINE</span> <span class=\"k\">GDG</span> (NAME(MY.DAILY.FILE) -\n              LIMIT(7) SCRATCH NOEMPTY)\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<ul><li><code>LIMIT</code> is the number of generations kept.</li><li><code>SCRATCH</code> deletes the oldest generation physically when the limit is exceeded; <code>NOSCRATCH</code> only uncatalogs it.</li><li><code>NOEMPTY</code> removes only the oldest generation on overflow; <code>EMPTY</code> removes all of them.</li></ul>\n",
    "<h3>Creating a new generation</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">OUT1</span> <span class=\"k\">DD</span> DSN=MY.DAILY.FILE(+1),DISP=(NEW,CATLG,DELETE),\n//<span class=\"nm\"></span>        SPACE=(TRK,(10,5),RLSE),\n//<span class=\"nm\"></span>        DCB=(RECFM=FB,LRECL=80,BLKSIZE=0)</code></pre></figure>\n",
    "<h3>Tomorrow's job reads today's file</h3>\n",
    "<p><code>DSN=MY.DAILY.FILE(0),DISP=SHR</code> reads the newest generation. In the same job that created <code>(+1)</code>, later steps still use <code>(+1)</code>; after the job ends, that generation becomes <code>(0)</code>.</p>\n",
    "<h3>Worked example: a GDG with LIMIT(3) over four runs</h3>\n",
    "<p>Each run creates <code>MY.DAILY.FILE(+1)</code>:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>After run</th><th>Generations kept</th><th>(0)</th><th>(-1)</th><th>(-2)</th></tr></thead><tbody><tr><td>1</td><td>G0001V00</td><td>G0001V00</td><td>none</td><td>none</td></tr><tr><td>2</td><td>G0001V00, G0002V00</td><td>G0002V00</td><td>G0001V00</td><td>none</td></tr><tr><td>3</td><td>G0001V00, G0002V00, G0003V00</td><td>G0003V00</td><td>G0002V00</td><td>G0001V00</td></tr><tr><td>4</td><td>G0002V00, G0003V00, G0004V00</td><td>G0004V00</td><td>G0003V00</td><td>G0002V00</td></tr></tbody></table></div>\n",
    "<p>On run 4 the limit of 3 is exceeded, so G0001V00 is removed (and physically deleted with <code>SCRATCH</code>). A job that reads <code>(0)</code> therefore always gets the newest data without changing its JCL.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> If a job abends after creating a generation, rerunning it can create yet another generation, shifting <code>(0)</code> and <code>(-1)</code>. Check the catalog (<code>LISTCAT</code>) before restarting.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is a GDG and how do (0), (-1) and (+1) work?\" Mention the LIMIT behaviour.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Define a GDG with LIMIT(3), run a job four times creating <code>(+1)</code>, and use <code>LISTCAT</code> to see the oldest roll off.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T14 = [
  ["What does <code>MY.DAILY.FILE(-1)</code> refer to?", "The generation before the current one."],
  ["What does <code>(+1)</code> mean in a job that creates a new generation?", "The new generation being created; it keeps that meaning throughout the job."],
  ["What happens when the limit is exceeded with <code>SCRATCH</code>?", "The oldest generation is removed and physically deleted."]
];
