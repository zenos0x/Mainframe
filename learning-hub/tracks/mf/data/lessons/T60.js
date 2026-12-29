// T60: GitHub portfolio
D.lessons.T60 = {
  "title": "GitHub portfolio",
  "summary": "A portfolio proves you can do the work, which matters most when you have no job history on the mainframe.",
  "lead": "A portfolio proves you can do the work, which matters most when you have no job history on the mainframe.",
  "html": [
    "<h3>What to publish</h3>\n",
    "<ul><li>5 to 8 COBOL programs (report, control break, match-merge, validation, table lookup, Db2, VSAM, CICS)</li><li>10 or more JCL members (compile, sort, IDCAMS, GDG, PROC, conditional flow)</li><li>A capstone project with a clear README</li><li>Short write-ups of problems you solved, including screenshots of output (hide user IDs where needed)</li></ul>\n",
    "<h3>Suggested repository layout</h3>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>mainframe-portfolio/\n  README.md\n  cobol/\n  copy/\n  jcl/\n  sql/\n  rexx/\n  data/            (small, synthetic test files only)\n  docs/            (diagrams, screenshots)</code></pre></figure>\n",
    "<h3>README that works</h3>\n",
    "<ol><li><strong>Purpose</strong> in two sentences.</li><li><strong>Skills shown</strong> (JCL, COBOL, Db2, VSAM, CICS...).</li><li><strong>How it runs:</strong> order of jobs, datasets needed, how to compile.</li><li><strong>Sample input and output.</strong></li><li><strong>Design notes</strong> and decisions.</li><li><strong>What you learned</strong> and what you would improve.</li></ol>\n",
    "<h3>Rules</h3>\n",
    "<ul><li>Use <strong>synthetic data only</strong>; never post real customer data or any employer or training-provider code you are not allowed to share.</li><li>Keep commits small with meaningful messages so your progress is visible.</li><li>Pin your best three repositories and link them from your resume and LinkedIn.</li></ul>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> An empty or messy repository hurts more than none. Publish fewer, finished, well documented items.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Be ready to open a repository and walk through one program: the problem, your design, an error you hit and how you fixed it.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create the repository, add your first three finished exercises with READMEs, and ask a friend to follow the instructions.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T60 = [
  ["Why use synthetic data in a portfolio?", "Real data or employer code may be confidential."],
  ["What should a README explain?", "Purpose, skills shown, how to run, sample input and output, design notes and lessons."],
  ["How many projects should you pin?", "Your best three."]
];
