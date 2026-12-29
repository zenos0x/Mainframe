// T62: Resume and LinkedIn
D.lessons.T62 = {
  "title": "Resume and LinkedIn",
  "summary": "Your resume must pass automated filters and convince a human in thirty seconds that you can already do the basics.",
  "lead": "Your resume must pass automated filters and convince a human in thirty seconds that you can already do the basics.",
  "html": [
    "<h3>Structure</h3>\n",
    "<ol><li><strong>Headline and summary:</strong> \"Entry-level mainframe developer (COBOL, JCL, Db2, CICS) with hands-on projects on z/OS.\"</li><li><strong>Skills block</strong> (grouped): Languages (COBOL, JCL, REXX, SQL), Systems (z/OS, TSO/ISPF, SDSF), Data (Db2, VSAM, IDCAMS, DFSORT), Online (CICS, BMS), Tools (Zowe, Git).</li><li><strong>Projects:</strong> your capstone and best exercises.</li><li><strong>Education and certifications/badges.</strong></li><li><strong>Earlier experience,</strong> with transferable skills highlighted.</li></ol>\n",
    "<h3>Writing strong bullets</h3>\n",
    "<p>Use the pattern <strong>action + what + technology + result</strong>. Example bullets for a practice project (adjust the numbers to your real work):</p>\n",
    "<ul><li>Built a six-step batch cycle in JCL and COBOL that validates, sorts and applies 50,000 test transactions to a VSAM master, with rejects written to an error file.</li><li>Wrote a Db2 cursor program that commits every 500 rows and restarts from a checkpoint key.</li><li>Created a pseudo-conversational CICS inquiry transaction with BMS maps and COMMAREA state.</li></ul>\n",
    "<h3>Keywords</h3>\n",
    "<p>Copy exact terms from the job description where they are true for you: z/OS, COBOL, JCL, Db2, VSAM, CICS, TSO/ISPF, SDSF, REXX, DFSORT, IDCAMS, Endevor, SQL, batch, production support.</p>\n",
    "<h3>LinkedIn</h3>\n",
    "<ul><li>A clear headline using the same keywords and a short summary of what you can do.</li><li>Link your GitHub portfolio and badges.</li><li>Follow mainframe groups and companies and join Open Mainframe Project and IBM Z communities.</li></ul>\n",
    "<h3>Avoid</h3>\n",
    "<p>Claiming production experience you do not have, listing every tool you have read about, a long objective statement, and photos or personal details that do not belong on a resume.</p>\n",
    "<h3>Worked example: rewriting a weak bullet</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Version</th><th>Text</th></tr></thead><tbody><tr><td>Weak</td><td>\"Worked on COBOL programs.\"</td></tr><tr><td>Better</td><td>\"Wrote a COBOL control-break report that reads a sorted transaction file and prints branch subtotals and a grand total.\"</td></tr><tr><td>Strongest</td><td>\"Built a six-step JCL/COBOL batch cycle on z/OS (sort, validate, update VSAM master, load Db2, report, backup); tested with 50,000 synthetic transactions and a reject file for invalid records.\"</td></tr></tbody></table></div>\n",
    "<p>The strongest version names the technology, the scale, and the result, and every word in it is something you could explain in an interview. Adjust the numbers to match your real project.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Honesty matters. Interviews test the claims on your resume with practical questions.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Be able to explain every line of every project on your resume in more depth than it appears on the page.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write a one-page resume, then rewrite it twice: once for a development role and once for a production support role.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T62 = [
  ["What is the pattern for a strong bullet?", "Action, what you built, the technology and the result."],
  ["Should you list technologies you only read about?", "No; list only what you can explain and demonstrate."],
  ["Where should your GitHub link go?", "On your resume and LinkedIn profile."]
];
