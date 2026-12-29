// T01: Computing basics
D.lessons.T01 = {
  "title": "Computing basics",
  "summary": "Every mainframe skill rests on how data is stored: bits, bytes, hexadecimal and the EBCDIC character set.",
  "lead": "Every mainframe skill rests on how data is stored: bits, bytes, hexadecimal and the EBCDIC character set.",
  "html": [
    "<p>Computers store everything as <strong>bits</strong> (0 or 1). Eight bits make a <strong>byte</strong>, and one byte is written as two <strong>hexadecimal</strong> digits (00 to FF). You will read hex constantly on the mainframe: in dumps, in the ISPF editor's <code>HEX ON</code> mode, and in abend offsets.</p>\n",
    "<h3>Number systems</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Decimal</th><th>Binary</th><th>Hex</th></tr></thead><tbody><tr><td>10</td><td>00001010</td><td>0A</td></tr><tr><td>15</td><td>00001111</td><td>0F</td></tr><tr><td>65</td><td>01000001</td><td>41</td></tr><tr><td>255</td><td>11111111</td><td>FF</td></tr></tbody></table></div>\n",
    "<h3>EBCDIC versus ASCII</h3>\n",
    "<p>Mainframes encode text in <strong>EBCDIC</strong> (Extended Binary Coded Decimal Interchange Code). Windows, Linux and the web use ASCII or UTF-8. The same character has a different byte value:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Character</th><th>ASCII (hex)</th><th>EBCDIC (hex)</th></tr></thead><tbody><tr><td>A</td><td>41</td><td>C1</td></tr><tr><td>a</td><td>61</td><td>81</td></tr><tr><td>0</td><td>30</td><td>F0</td></tr><tr><td>space</td><td>20</td><td>40</td></tr></tbody></table></div>\n",
    "<p>This has practical consequences:</p>\n",
    "<ul><li><strong>Sort order differs.</strong> In EBCDIC, lowercase letters sort before uppercase, and digits sort last. In ASCII, digits come first, then uppercase, then lowercase.</li><li><strong>File transfers must convert</strong> between the two encodings, otherwise text arrives as garbage. FTP in ASCII mode, Zowe and similar tools do the conversion for you.</li><li>COBOL's <code>LOW-VALUES</code> is hex <code>00</code> and <code>HIGH-VALUES</code> is hex <code>FF</code>.</li></ul>\n",
    "<h3>Byte order</h3>\n",
    "<p>Mainframes are <strong>big-endian</strong>: the most significant byte is stored first, so the number 258 (hex 0102) is stored as <code>01 02</code>. Most PCs are little-endian and store it as <code>02 01</code>.</p>\n",
    "<h3>Hardware vocabulary</h3>\n",
    "<p>The <strong>CPU</strong> executes instructions, <strong>memory</strong> is fast but loses its contents when power is off, and <strong>storage</strong> (disk, called DASD on the mainframe, and tape) keeps data permanently.</p>\n",
    "<h3>Worked example: spell HELLO in both encodings</h3>\n",
    "<p>Look up each letter in the table for each encoding and write the bytes in hex.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Letter</th><th>ASCII</th><th>EBCDIC</th></tr></thead><tbody><tr><td>H</td><td>48</td><td>C8</td></tr><tr><td>E</td><td>45</td><td>C5</td></tr><tr><td>L</td><td>4C</td><td>D3</td></tr><tr><td>L</td><td>4C</td><td>D3</td></tr><tr><td>O</td><td>4F</td><td>D6</td></tr></tbody></table></div>\n",
    "<p>So <code>HELLO</code> is <code>48 45 4C 4C 4F</code> in ASCII and <code>C8 C5 D3 D3 D6</code> in EBCDIC. If the second form is displayed by a tool that expects ASCII, you see unreadable characters. That is exactly what happens when a text file is transferred in binary mode by mistake.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Do not assume a file sorted on a PC is sorted for z/OS. A COBOL <code>SEARCH ALL</code> or a sequential match-merge on a file sorted in ASCII order can silently fail on EBCDIC data.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is EBCDIC and how does it differ from ASCII?\" Give the example values (A = C1 versus 41), the different sort sequence, and mention conversion during file transfer.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write your first name in hex using an ASCII table and an EBCDIC table, then check the EBCDIC version later in ISPF with <code>HEX ON</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T01 = [
  ["How many bits are in a byte, and how many hex digits describe one byte?", "Eight bits, shown as two hex digits (00 to FF)."],
  ["What is the EBCDIC hex value of the letter A, and the ASCII value?", "EBCDIC <code>C1</code>; ASCII <code>41</code>."],
  ["Why can a file sorted on a PC break a z/OS match-merge?", "EBCDIC has a different sort sequence (for example digits sort after letters), so the order the program expects differs."]
];
