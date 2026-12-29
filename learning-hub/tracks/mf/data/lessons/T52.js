// T52: REXX
D.lessons.T52 = {
  "title": "REXX",
  "summary": "REXX is the friendly scripting language of z/OS, used to automate ISPF and TSO tasks without compiling anything.",
  "lead": "REXX is the friendly scripting language of z/OS, used to automate ISPF and TSO tasks without compiling anything.",
  "html": [
    "<p>A REXX program (an <strong>exec</strong>) is interpreted, so you edit and run it immediately. The first line must be a comment containing the word REXX.</p>\n",
    "<figure class=\"code\"><figcaption><span>REXX</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\">/* REXX - list lines containing ERROR */</span>\n<span class=\"k\">parse</span> <span class=\"k\">arg</span> dsn\n<span class=\"k\">address</span> TSO <span class=\"s\">\"ALLOC F(IN) DA('\"</span>dsn<span class=\"s\">\"') SHR REUSE\"</span>\n<span class=\"s\">\"EXECIO * DISKR IN (STEM line. FINIS\"</span>\nerrors = 0\n<span class=\"k\">do</span> i = 1 <span class=\"k\">to</span> line.0\n   <span class=\"k\">if</span> pos(<span class=\"s\">'ERROR'</span>, line.i) &gt; 0 <span class=\"k\">then</span> <span class=\"k\">do</span>\n      <span class=\"k\">say</span> line.i\n      errors = errors + 1\n   <span class=\"k\">end</span>\n<span class=\"k\">end</span>\n<span class=\"s\">\"FREE F(IN)\"</span>\n<span class=\"k\">say</span> errors <span class=\"s\">'error lines found'</span>\n<span class=\"k\">exit</span> 0</code></pre></figure>\n",
    "<h3>Language basics</h3>\n",
    "<ul><li>Variables need no declaration, and everything is a string that can behave as a number.</li><li><code>say</code> prints, <code>parse arg</code> reads arguments, and <code>pull</code> reads terminal input.</li><li><strong>Stem variables</strong> (<code>line.1</code>, <code>line.2</code>, with <code>line.0</code> holding the count) act as arrays.</li><li>Control: <code>if ... then ... else</code>, <code>do ... end</code>, <code>do i = 1 to n</code>, <code>do while</code>, <code>select ... when ... otherwise ... end</code>.</li><li>Strings: <code>substr()</code>, <code>pos()</code>, <code>length()</code>, <code>translate()</code>, <code>word()</code>, <code>strip()</code>; the <code>||</code> operator joins text.</li><li><code>parse var text a b c</code> splits text into words or by a template.</li></ul>\n",
    "<h3>Talking to the system</h3>\n",
    "<ul><li><code>address TSO</code> sends commands to TSO (such as <code>ALLOC</code>, <code>FREE</code>, <code>LISTDS</code>).</li><li><code>address ISPEXEC</code> calls ISPF services (such as <code>DISPLAY</code>, <code>EDIT</code>, <code>SELECT</code>), and <code>address ISREDIT</code> drives the editor, which is how many edit macros are written.</li><li><code>EXECIO</code> reads and writes datasets, with <code>STEM</code> to read all records into a stem and <code>FINIS</code> to close the file.</li></ul>\n",
    "<h3>Running an exec</h3>\n",
    "<p>Store it in a library allocated to <code>SYSEXEC</code> or <code>SYSPROC</code>. Run it with <code>TSO EXEC 'MY.REXX(MEMBER)' 'arguments' EXEC</code>, or by typing <code>%MEMBER arguments</code> in ISPF, or in batch under <code>IKJEFT01</code>.</p>\n",
    "<h3>Where REXX shines</h3>\n",
    "<p>Bulk edits across many members, reports from <code>LISTCAT</code>, parsing job output, and menu-driven helper tools for a team.</p>\n",
    "<h3>Worked example: running the exec</h3>\n",
    "<p>If the dataset <code>USER01.APP.LOG</code> contains:</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>10:01 START JOB A\n10:03 ERROR DISK FULL\n10:04 RETRY JOB A\n10:07 ERROR TIMEOUT</code></pre></figure>\n",
    "<p>and you run <code>TSO EXEC 'USER01.REXX(FINDERR)' 'USER01.APP.LOG' EXEC</code>, the exec prints:</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>10:03 ERROR DISK FULL\n10:07 ERROR TIMEOUT\n2 error lines found</code></pre></figure>\n",
    "<p>The argument <code>USER01.APP.LOG</code> arrives in <code>dsn</code> through <code>parse arg</code>, <code>EXECIO</code> loads the four lines into <code>line.1</code> to <code>line.4</code> with <code>line.0</code> set to 4, and the loop checks each line with <code>pos</code>.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Quoted commands going to the host must be spelled and spaced exactly; a missing quote or space turns a command into a variable expression.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is REXX used for?\" and \"How do you read a file into an array?\" (<code>EXECIO ... STEM</code>).</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write an exec that takes a dataset name, reads all records, counts those containing a word and prints the count.</p>"
  ].join(""),
  "mins": 4
};
D.quiz.T52 = [
  ["What must the first line of a REXX exec be?", "A comment containing the word REXX."],
  ["What does <code>line.0</code> hold after <code>EXECIO ... STEM line.</code>?", "The number of records read."],
  ["Which statement runs a TSO command from REXX?", "<code>address TSO \"command\"</code>."]
];
