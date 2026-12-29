// T09: TSO/ISPF hands-on
D.lessons.T09 = {
  "title": "TSO/ISPF hands-on",
  "summary": "ISPF is the menu-driven workbench where you will edit, submit and inspect almost everything, so speed here saves hours.",
  "lead": "ISPF is the menu-driven workbench where you will edit, submit and inspect almost everything, so speed here saves hours.",
  "html": [
    "<p><strong>TSO</strong> (Time Sharing Option) is the interactive environment; <strong>ISPF</strong> (Interactive System Productivity Facility) is its menu and editor interface.</p>\n",
    "<h3>Key menu options</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Option</th><th>Use</th></tr></thead><tbody><tr><td>1</td><td>View a dataset (read-only)</td></tr><tr><td>2</td><td>Edit a dataset</td></tr><tr><td>3.2</td><td>Dataset utility: allocate, rename, delete, display attributes</td></tr><tr><td>3.3</td><td>Move/copy datasets or members</td></tr><tr><td>3.4</td><td>DSLIST: list datasets by name pattern</td></tr><tr><td>6</td><td>TSO command line</td></tr><tr><td>SD or S</td><td>SDSF (menu position varies by site)</td></tr></tbody></table></div>\n",
    "<h3>Primary commands (typed on the command line)</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Meaning</th></tr></thead><tbody><tr><td><code>FIND text</code> (or <code>F</code>)</td><td>Locate text; <code>F text ALL</code> finds every occurrence</td></tr><tr><td><code>CHANGE old new ALL</code> (or <code>C</code>)</td><td>Replace text</td></tr><tr><td><code>SUBMIT</code> (or <code>SUB</code>)</td><td>Submit the JCL being edited</td></tr><tr><td><code>SAVE</code></td><td>Save changes</td></tr><tr><td><code>CANCEL</code></td><td>Leave without saving</td></tr><tr><td><code>HEX ON</code></td><td>Show data in hexadecimal</td></tr><tr><td><code>RESET</code></td><td>Clear line commands and highlights</td></tr><tr><td><code>X ALL</code> / <code>FIND text ALL</code></td><td>Exclude lines, then show only matches</td></tr></tbody></table></div>\n",
    "<h3>Line commands (typed in the line-number area)</h3>\n",
    "<p><code>I</code> insert a line, <code>D</code> delete, <code>R</code> repeat, <code>C</code> copy and <code>M</code> move (then <code>A</code> after or <code>B</code> before), <code>COLS</code> ruler, <code>(</code> or <code>)</code> shift. Add numbers like <code>D5</code> or doubled commands <code>DD ... DD</code> for blocks.</p>\n",
    "<h3>Function keys</h3>\n",
    "<p><code>F3</code> exit, <code>F7</code>/<code>F8</code> up/down, <code>F10</code>/<code>F11</code> left/right, <code>F12</code> cancel, <code>F1</code> help.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Pressing <code>F3</code> after editing saves the member in most setups, while <code>CANCEL</code> discards. Learn your site's behaviour before you rely on it.</p>\n",
    "<p class=\"co co-tip\"><b>Tip.</b> Type <code>3.4</code> directly on the command line of any panel to jump to DSLIST; prefix with <code>=</code> (for example <code>=3.4</code>) from within another option.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a member, type a JCL job with a few errors on purpose, fix them using <code>FIND</code>, <code>CHANGE ALL</code> and line commands, then <code>SUBMIT</code> it.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T09 = [
  ["Which ISPF option lists datasets by name pattern?", "3.4 (DSLIST)."],
  ["How do you replace every occurrence of text in the editor?", "<code>CHANGE old new ALL</code> (or <code>C old new ALL</code>)."],
  ["What does <code>HEX ON</code> do?", "It displays the data in hexadecimal so you can see unprintable or packed data."]
];
