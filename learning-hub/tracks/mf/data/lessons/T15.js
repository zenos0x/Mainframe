// T15: Basic utilities
D.lessons.T15 = {
  "title": "Basic utilities",
  "summary": "IEFBR14, IEBGENER and IEBCOPY are the everyday tools for creating, copying and cleaning datasets.",
  "lead": "IEFBR14, IEBGENER and IEBCOPY are the everyday tools for creating, copying and cleaning datasets.",
  "html": [
    "<h3>IEFBR14: do nothing, allocate everything</h3>\n",
    "<p><code>IEFBR14</code> is a program that simply ends. Because z/OS processes DD statements before a program runs, it can create and delete datasets just by the DISP you code.</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">STEP1</span>    <span class=\"k\">EXEC</span> PGM=IEFBR14\n//<span class=\"nm\">NEWDS</span>    <span class=\"k\">DD</span> DSN=MY.TEST.DATA,DISP=(NEW,CATLG,DELETE),\n//<span class=\"nm\"></span>            SPACE=(TRK,(5,5),RLSE),\n//<span class=\"nm\"></span>            DCB=(RECFM=FB,LRECL=80,BLKSIZE=0)\n//<span class=\"nm\">OLDDS</span>    <span class=\"k\">DD</span> DSN=MY.OLD.DATA,DISP=(MOD,DELETE,DELETE)</code></pre></figure>\n",
    "<p><code>DISP=(MOD,DELETE,DELETE)</code> deletes the dataset if it exists, and does not fail if it is missing, which makes it safe to rerun.</p>\n",
    "<h3>IEBGENER: copy sequential data</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">COPY1</span>    <span class=\"k\">EXEC</span> PGM=IEBGENER\n//<span class=\"nm\">SYSPRINT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SYSUT1</span>   <span class=\"k\">DD</span> DSN=MY.INPUT,DISP=SHR\n//<span class=\"nm\">SYSUT2</span>   <span class=\"k\">DD</span> DSN=MY.OUTPUT,DISP=(NEW,CATLG,DELETE),\n//<span class=\"nm\"></span>            SPACE=(TRK,(5,5)),LIKE=MY.INPUT\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> DUMMY</code></pre></figure>\n",
    "<p><code>SYSUT1</code> is input, <code>SYSUT2</code> is output, and <code>SYSIN DD DUMMY</code> means no control statements. Pointing <code>SYSUT2</code> at <code>SYSOUT=*</code> prints the data to the job log, a quick way to view a file.</p>\n",
    "<h3>IEBCOPY: copy and compress libraries</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">COPY</span>     <span class=\"k\">EXEC</span> PGM=IEBCOPY\n//<span class=\"nm\">SYSPRINT</span> <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">IN</span>       <span class=\"k\">DD</span> DSN=MY.SRC.PDS,DISP=SHR\n//<span class=\"nm\">OUT</span>      <span class=\"k\">DD</span> DSN=MY.TARGET.PDS,DISP=OLD\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> *\n  <span class=\"k\">COPY</span> INDD=IN,OUTDD=OUT\n  <span class=\"k\">SELECT</span> MEMBER=(PGM1,PGM2)\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<p>Use the same DD as input and output (with <code>DISP=OLD</code>) to compress a PDS and reclaim space from deleted members.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> <code>IEBGENER</code> needs matching record formats. A copy into a dataset with different <code>LRECL</code> truncates or pads data without an obvious error.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What does IEFBR14 do and why is it useful?\" and \"How do you compress a PDS?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a PDS with <code>IEFBR14</code>, copy two members into it with <code>IEBCOPY</code>, then delete it again with <code>IEFBR14</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T15 = [
  ["Why can IEFBR14 allocate and delete datasets?", "z/OS processes the DD statements and their dispositions before the program runs, and IEFBR14 does nothing else."],
  ["What are the input and output DD names in IEBGENER?", "<code>SYSUT1</code> input, <code>SYSUT2</code> output."],
  ["How do you compress a PDS with IEBCOPY?", "Copy it onto itself, using the same DD (with <code>DISP=OLD</code>) for input and output."]
];
