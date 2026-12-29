// T43: CICS architecture
D.lessons.T43 = {
  "title": "CICS architecture",
  "summary": "CICS is the transaction server that runs online applications; users type a four-character transaction ID and CICS runs the matching program.",
  "lead": "CICS is the transaction server that runs online applications; users type a four-character transaction ID and CICS runs the matching program.",
  "html": [
    "<p><strong>CICS</strong> (Customer Information Control System) manages thousands of short transactions a second, handling terminals, files, databases, queues and security so application programs can focus on business logic.</p>\n",
    "<h3>Main terms</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td><strong>Region</strong></td><td>A CICS server, running as one address space</td></tr><tr><td><strong>Transaction</strong></td><td>A four-character ID (for example <code>CUST</code>) that starts a program</td></tr><tr><td><strong>Task</strong></td><td>One running instance of a transaction for one user</td></tr><tr><td><strong>Program</strong></td><td>The code a transaction runs, usually COBOL</td></tr><tr><td><strong>Resource definitions</strong></td><td>Entries describing programs, transactions, files and terminals (managed with <code>CEDA</code>)</td></tr></tbody></table></div>\n",
    "<h3>How a transaction runs</h3>\n",
    "<ol><li>A user types a transaction ID at a terminal (or a web client calls a service).</li><li>CICS <strong>attaches a task</strong> and loads the program named in the transaction definition.</li><li>The program uses <code>EXEC CICS</code> commands to send and receive screens, read files, call databases and so on.</li><li>The program returns control to CICS and the task ends.</li></ol>\n",
    "<h3>Key resources</h3>\n",
    "<ul><li><strong>Programs</strong> and <strong>transactions</strong> must be defined and installed in the region (via the CICS system definition file, CSD, using <code>CEDA</code>).</li><li><strong>Files</strong> are VSAM datasets known to CICS by a short file name, not by the DD name used in batch.</li><li><strong>Terminals</strong> are real 3270 devices or emulators; web and API access come through other connection types.</li></ul>\n",
    "<h3>Command-level programming</h3>\n",
    "<p>COBOL programs include <code>EXEC CICS ... END-EXEC</code> commands. Before compiling, a <strong>translator</strong> converts them into calls (or the compiler does this itself with the <code>CICS</code> option). Programs are <strong>quasi-reentrant</strong>: many tasks share one copy of the code, each with its own working storage.</p>\n",
    "<h3>Scale</h3>\n",
    "<p>Larger sites run several regions (for example application-owning and file-owning regions) connected together in a <strong>CICSplex</strong> for availability and balance.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Defining a transaction is not enough. Resources must also be <strong>installed</strong>, and a new program version may need a <code>NEWCOPY</code> or <code>PHASEIN</code> to take effect.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What are a transaction, a task and a program in CICS?\" and \"How does a user's terminal input reach your program?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> On your practice region, sign on with <code>CESN</code>, run a supplied transaction, and use <code>CEMT INQUIRE PROGRAM</code> to find its program.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T43 = [
  ["What is a CICS transaction ID?", "A four-character name that starts a program."],
  ["What is the difference between a task and a transaction?", "A transaction is the definition; a task is one running instance for one user."],
  ["What does <code>CEDA</code> do?", "Defines and installs CICS resources."]
];
