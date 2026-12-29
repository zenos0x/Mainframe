D.cheats.push({
  "id": "ispf",
  "title": "ISPF and SDSF",
  "short": "ISPF and SDSF",
  "lead": "Keys and commands for working fast on a 3270 screen.",
  "html": [
    "<h3>Primary commands (command line)</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Action</th></tr></thead><tbody><tr><td><code>F text</code> / <code>F text ALL</code></td><td>Find next / find all</td></tr><tr><td><code>C old new ALL</code></td><td>Change all</td></tr><tr><td><code>X ALL</code> then <code>F text ALL</code></td><td>Exclude lines, then show only matches</td></tr><tr><td><code>RESET</code></td><td>Clear highlights and exclusions</td></tr><tr><td><code>SUB</code></td><td>Submit JCL</td></tr><tr><td><code>SAVE</code>, <code>CANCEL</code>, <code>END</code> (<code>F3</code>)</td><td>Save, abandon, leave</td></tr><tr><td><code>HEX ON</code></td><td>Show hexadecimal</td></tr><tr><td><code>COLS</code></td><td>Show a ruler</td></tr><tr><td><code>SORT</code></td><td>Sort lines</td></tr></tbody></table></div>\n",
    "<h3>Line commands</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Action</th></tr></thead><tbody><tr><td><code>I</code></td><td>Insert a line</td></tr><tr><td><code>D</code> / <code>DD...DD</code></td><td>Delete one / a block</td></tr><tr><td><code>R</code></td><td>Repeat a line</td></tr><tr><td><code>C</code> or <code>M</code> with <code>A</code> or <code>B</code></td><td>Copy or move after or before</td></tr><tr><td><code>)</code> / <code>(</code></td><td>Shift right or left</td></tr></tbody></table></div>\n",
    "<h3>Menus</h3>\n",
    "<p><code>1</code> View, <code>2</code> Edit, <code>3.2</code> dataset utility, <code>3.3</code> copy/move, <code>3.4</code> list datasets, <code>6</code> TSO commands.</p>\n",
    "<h3>Function keys</h3>\n",
    "<p><code>F1</code> help, <code>F3</code> end, <code>F7</code> up, <code>F8</code> down, <code>F10</code> left, <code>F11</code> right, <code>F12</code> cancel.</p>\n",
    "<h3>SDSF</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Action</th></tr></thead><tbody><tr><td><code>ST</code></td><td>Job status</td></tr><tr><td><code>DA</code></td><td>Active address spaces</td></tr><tr><td><code>PREFIX name*</code></td><td>Filter by job name</td></tr><tr><td><code>OWNER userid</code></td><td>Filter by owner</td></tr><tr><td><code>S</code> on a job</td><td>Open its output</td></tr><tr><td><code>?</code> on a job</td><td>List output datasets (DDs)</td></tr><tr><td><code>P</code> / <code>C</code> on a job</td><td>Purge / cancel</td></tr></tbody></table></div>"
  ].join("")
});
