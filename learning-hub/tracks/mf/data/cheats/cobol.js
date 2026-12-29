D.cheats.push({
  "id": "cobol",
  "title": "COBOL",
  "short": "COBOL",
  "lead": "Syntax reminders for everyday batch programming.",
  "html": [
    "<h3>Layout</h3>\n",
    "<p>Area A is columns 8-11 (divisions, sections, paragraphs, 01 levels); Area B is columns 12-72; column 7 holds <code>*</code> for comments.</p>\n",
    "<h3>PICTURE and USAGE</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Item</th><th>Meaning</th></tr></thead><tbody><tr><td><code>9</code>, <code>X</code>, <code>A</code>, <code>S</code>, <code>V</code></td><td>Digit, any character, letter, sign, implied decimal</td></tr><tr><td><code>COMP</code></td><td>Binary: 2 bytes (1-4 digits), 4 bytes (5-9), 8 bytes (10-18)</td></tr><tr><td><code>COMP-3</code></td><td>Packed decimal: (digits + 1) / 2 bytes, rounded up</td></tr><tr><td><code>Z</code>, <code>$</code>, <code>,</code>, <code>.</code>, <code>-</code>, <code>CR</code></td><td>Editing symbols for printed output</td></tr></tbody></table></div>\n",
    "<h3>Common statements</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Task</th><th>Statement</th></tr></thead><tbody><tr><td>Decision</td><td><code>IF cond ... ELSE ... END-IF</code></td></tr><tr><td>Multi-way</td><td><code>EVALUATE TRUE WHEN cond ... WHEN OTHER ... END-EVALUATE</code></td></tr><tr><td>Loop</td><td><code>PERFORM UNTIL cond ... END-PERFORM</code>, <code>PERFORM VARYING i FROM 1 BY 1 UNTIL i &gt; n</code></td></tr><tr><td>Call paragraph</td><td><code>PERFORM 2000-PROCESS</code></td></tr><tr><td>Call program</td><td><code>CALL 'PGM' USING BY REFERENCE a BY CONTENT b</code></td></tr><tr><td>Arithmetic</td><td><code>ADD</code>, <code>SUBTRACT</code>, <code>MULTIPLY</code>, <code>DIVIDE</code>, <code>COMPUTE x ROUNDED = ... ON SIZE ERROR ...</code></td></tr><tr><td>Text</td><td><code>STRING ... INTO</code>, <code>UNSTRING ... INTO</code>, <code>INSPECT ... TALLYING / REPLACING / CONVERTING</code></td></tr><tr><td>Files</td><td><code>OPEN INPUT/OUTPUT/I-O/EXTEND</code>, <code>READ ... AT END</code>, <code>WRITE</code>, <code>REWRITE</code>, <code>CLOSE</code></td></tr><tr><td>Tables</td><td><code>OCCURS n TIMES INDEXED BY ix</code>, <code>SEARCH</code>, <code>SEARCH ALL</code></td></tr><tr><td>End</td><td><code>GOBACK</code> (subprogram or main), <code>STOP RUN</code> (main only)</td></tr></tbody></table></div>\n",
    "<h3>File status</h3>\n",
    "<p><code>00</code> OK, <code>10</code> end of file, <code>22</code> duplicate key, <code>23</code> not found, <code>35</code> file not found, <code>39</code> attribute conflict, <code>41</code> already open, <code>46</code> read past end.</p>\n",
    "<h3>Special values</h3>\n",
    "<p><code>SPACES</code>, <code>ZEROS</code>, <code>HIGH-VALUES</code> (hex FF), <code>LOW-VALUES</code> (hex 00), <code>RETURN-CODE</code>.</p>"
  ].join("")
});
