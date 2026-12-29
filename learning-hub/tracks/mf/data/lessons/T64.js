// T64: Interview rehearsal
D.lessons.T64 = {
  "title": "Interview rehearsal",
  "summary": "Interviews for mainframe roles mix concept questions, hands-on technical questions and scenarios; practising aloud is the quickest improvement.",
  "lead": "Interviews for mainframe roles mix concept questions, hands-on technical questions and scenarios; practising aloud is the quickest improvement.",
  "html": [
    "<h3>What to expect</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Round</th><th>Typical content</th></tr></thead><tbody><tr><td>Screening</td><td>Motivation, background, why mainframe, availability, location, shifts</td></tr><tr><td>Technical</td><td>JCL, COBOL, Db2, VSAM, CICS fundamentals; short written or live exercises</td></tr><tr><td>Scenario</td><td>\"A job abends at 2 a.m.\", \"How do you restart this job?\"</td></tr><tr><td>Behavioural</td><td>Teamwork, learning, handling pressure, communication</td></tr><tr><td>HR / offer</td><td>Salary, notice, training terms</td></tr></tbody></table></div>\n",
    "<h3>A two-week rehearsal plan</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Days</th><th>Focus</th></tr></thead><tbody><tr><td>1 to 3</td><td>z/OS concepts, JCL (DISP, COND/IF, PROC, GDG, utilities)</td></tr><tr><td>4 to 6</td><td>COBOL (data types, tables, file handling, patterns, abends)</td></tr><tr><td>7 to 9</td><td>Db2 and VSAM</td></tr><tr><td>10 to 11</td><td>CICS</td></tr><tr><td>12</td><td>Scenarios and production support</td></tr><tr><td>13</td><td>Full mock interview with a friend or recording</td></tr><tr><td>14</td><td>Review weak spots and prepare questions to ask</td></tr></tbody></table></div>\n",
    "<p>Use the <strong>Interview prep</strong> questions in the tracker and rate each one.</p>\n",
    "<h3>Techniques</h3>\n",
    "<ul><li><strong>Answer in layers:</strong> a one-sentence definition, then a short example.</li><li>Use <strong>STAR</strong> for behavioural answers: Situation, Task, Action, Result.</li><li>Say your thinking aloud on exercises; interviewers value method.</li><li>If you do not know, say so, then describe how you would find out (the manual, the listing, a test).</li><li>Have a clear answer to \"Tell me about yourself\": background, what attracted you, what you built, what you want.</li></ul>\n",
    "<h3>Questions to ask them</h3>\n",
    "<p>What does a typical week look like? How does the team handle on-call? What training or mentoring is provided? What tools (change management, scheduling, debugging) do you use?</p>\n",
    "<h3>Worked example: a model answer to a scenario question</h3>\n",
    "<p><strong>Question:</strong> \"A nightly job abended at 2 a.m. What do you do?\"</p>\n",
    "<p><strong>Model answer:</strong> \"First I open the job output and find the step, the abend code and the messages around it, for example an <code>S0C7</code> in step UPDATE01. I check whether it is a data problem, a program problem or an environment problem such as space or a missing dataset. If it is bad input data, I look at the record being processed, correct or reject it and make sure the job is safe to rerun, including cleaning up any partial output. Then I follow the restart instructions or the scheduler procedure to rerun from the failed step, confirm the results, and tell the team what happened. Afterwards I add a note or a fix to prevent it from recurring.\"</p>\n",
    "<p>Why it works: it follows a clear order (evidence, cause, safe fix, restart, communication), uses a concrete example, and mentions rerun safety, which interviewers listen for.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not memorise answers word for word. Understand them well enough to explain with your own example.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Rehearse the \"Why mainframes?\" answer until it is natural: stable demand, interesting scale, and a path with real skills.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Record yourself answering ten questions, listen back, and note unclear or rambling answers to improve.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T64 = [
  ["What does STAR stand for?", "Situation, Task, Action, Result."],
  ["What should you do if you do not know an answer?", "Say so, then explain how you would find out."],
  ["Why rehearse out loud?", "It exposes unclear thinking and builds fluent answers."]
];
