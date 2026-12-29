// T19: COBOL program structure
D.lessons.T19 = {
  "title": "COBOL program structure",
  "summary": "Every COBOL program has four divisions in a fixed order, and its column rules matter more than you would expect.",
  "lead": "Every COBOL program has four divisions in a fixed order, and its column rules matter more than you would expect.",
  "html": [
    "<h3>The four divisions</h3>\n",
    "<ol><li><strong>IDENTIFICATION DIVISION:</strong> names the program (<code>PROGRAM-ID</code>).</li><li><strong>ENVIRONMENT DIVISION:</strong> links the program to the outside world, mainly files.</li><li><strong>DATA DIVISION:</strong> describes every file record and variable.</li><li><strong>PROCEDURE DIVISION:</strong> the logic.</li></ol>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"k\">IDENTIFICATION</span> <span class=\"k\">DIVISION</span>.\n       <span class=\"k\">PROGRAM-ID</span>. HELLO.\n       <span class=\"k\">ENVIRONMENT</span> <span class=\"k\">DIVISION</span>.\n       <span class=\"k\">DATA</span> <span class=\"k\">DIVISION</span>.\n       <span class=\"k\">WORKING-STORAGE</span> <span class=\"k\">SECTION</span>.\n       <span class=\"n\">01</span>  WS-MSG        <span class=\"k\">PIC</span> X(<span class=\"n\">20</span>) <span class=\"k\">VALUE</span> <span class=\"s\">'HELLO MAINFRAME'</span>.\n       <span class=\"k\">PROCEDURE</span> <span class=\"k\">DIVISION</span>.\n       0000-MAIN.\n           <span class=\"k\">DISPLAY</span> WS-MSG\n           <span class=\"k\">STOP</span> <span class=\"k\">RUN</span>.</code></pre></figure>\n",
    "<h3>Column layout (fixed format)</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Columns</th><th>Use</th></tr></thead><tbody><tr><td>1 to 6</td><td>Sequence numbers (ignored)</td></tr><tr><td>7</td><td>Indicator: <code>*</code> comment, <code>-</code> continuation, <code>D</code> debug line</td></tr><tr><td>8 to 11</td><td><strong>Area A:</strong> division, section and paragraph names, <code>01</code>/<code>77</code> levels, <code>FD</code></td></tr><tr><td>12 to 72</td><td><strong>Area B:</strong> statements and subordinate data items</td></tr><tr><td>73 to 80</td><td>Ignored (identification area)</td></tr></tbody></table></div>\n",
    "<p>Newer compiler versions also support a free source format through a compiler directive; check what your site uses.</p>\n",
    "<h3>Sections, paragraphs, sentences</h3>\n",
    "<p>The PROCEDURE DIVISION is made of <strong>paragraphs</strong> (a name followed by a period) holding <strong>sentences</strong> and statements. Modern style ends each statement with a scope terminator (<code>END-IF</code>, <code>END-PERFORM</code>, <code>END-READ</code>) and uses a period only at the end of a paragraph.</p>\n",
    "<h3>Naming rules</h3>\n",
    "<p>Names are up to 30 characters, using letters, digits and hyphens; they cannot start or end with a hyphen and cannot be reserved words.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> A stray period inside an <code>IF</code> ends the IF. Use scope terminators and avoid periods inside paragraphs.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Code that starts in column 7 instead of 8 is the classic first compile error.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Name the four divisions and what each contains.\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Type the Hello program, compile it with the JCL from the compile topic, and change the message.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T19 = [
  ["Name the four COBOL divisions in order.", "Identification, Environment, Data, Procedure."],
  ["Which columns are Area A and Area B?", "Area A is columns 8 to 11; Area B is columns 12 to 72."],
  ["Why prefer <code>END-IF</code> to a period?", "A period ends every open IF; scope terminators make the extent of each statement explicit."]
];
