// T02: OS and command line basics
D.lessons.T02 = {
  "title": "OS and command line basics",
  "summary": "Linux-style command-line skills carry over directly to z/OS Unix System Services, Zowe CLI and Git.",
  "lead": "Linux-style command-line skills carry over directly to z/OS Unix System Services, Zowe CLI and Git.",
  "html": [
    "<p>An <strong>operating system</strong> manages hardware, files and running programs. A <strong>shell</strong> is the text interface where you type commands. z/OS has its own classic interfaces (TSO/ISPF), but it also includes <strong>Unix System Services (USS)</strong>: a POSIX shell and a hierarchical file system (zFS) used by Java, Node.js, Git, Zowe and CICS Liberty. Learning Linux first pays off twice.</p>\n",
    "<h3>Essential commands</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Task</th><th>Command</th></tr></thead><tbody><tr><td>Where am I / list files</td><td><code>pwd</code>, <code>ls -l</code></td></tr><tr><td>Change directory</td><td><code>cd /home/user</code></td></tr><tr><td>View a file</td><td><code>cat file</code>, <code>head -20 file</code>, <code>tail -f log</code></td></tr><tr><td>Copy / move / delete</td><td><code>cp</code>, <code>mv</code>, <code>rm</code></td></tr><tr><td>Search text</td><td><code>grep -i \"error\" file</code></td></tr><tr><td>Permissions</td><td><code>chmod 755 script.sh</code></td></tr><tr><td>Processes</td><td><code>ps -ef</code>, <code>kill &lt;pid&gt;</code></td></tr></tbody></table></div>\n",
    "<h3>Pipes and redirection</h3>\n",
    "<p>A pipe sends one command's output to the next, which lets you build small tools:</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>grep -i <span class=\"s\">\"error\"</span> app.log | sort | uniq -c | sort -nr | head</code></pre></figure>\n",
    "<p>This finds error lines, counts duplicates and shows the most frequent ones. <code>&gt;</code> writes output to a file, <code>&gt;&gt;</code> appends, and <code>&lt;</code> reads input from a file.</p>\n",
    "<h3>Permissions</h3>\n",
    "<p>Each file has read (r), write (w) and execute (x) permissions for owner, group and others. <code>chmod 755</code> means the owner can read, write and execute; everyone else can read and execute.</p>\n",
    "<p class=\"co co-tip\"><b>Tip.</b> Install WSL on Windows, or use any Linux virtual machine, and spend an hour a day on the command line during week 1.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Expect basic questions such as \"How do you search for a string in a file?\" or \"What does <code>chmod 755</code> mean?\", especially for roles that touch USS or Zowe.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a folder, write a small text file, search it with <code>grep</code>, count its lines with <code>wc -l</code>, and change its permissions.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T02 = [
  ["What does <code>grep -i \"error\" app.log | sort | uniq -c</code> do?", "It finds lines containing \"error\" (ignoring case), sorts them and counts how many times each distinct line appears."],
  ["What does <code>chmod 755 script.sh</code> mean?", "Owner can read, write and execute; group and others can read and execute."],
  ["Why does Linux practice help on z/OS?", "z/OS Unix System Services, Zowe, Git and Node.js use the same shell and file concepts."]
];
