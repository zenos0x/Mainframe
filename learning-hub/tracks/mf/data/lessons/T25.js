// T25: Tables and searching
D.lessons.T25 = {
  "title": "Tables and searching",
  "summary": "Tables are repeating groups; choose SEARCH for small or unsorted tables and SEARCH ALL (binary search) for sorted ones.",
  "lead": "Tables are repeating groups; choose SEARCH for small or unsorted tables and SEARCH ALL (binary search) for sorted ones.",
  "html": [
    "<h3>Defining a table with an index</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"n\">01</span>  RATE-TABLE.\n           <span class=\"n\">05</span>  RATE-ENTRY <span class=\"k\">OCCURS</span> <span class=\"n\">50</span> <span class=\"k\">TIMES</span>\n                  <span class=\"k\">ASCENDING</span> <span class=\"k\">KEY</span> <span class=\"k\">IS</span> RATE-CODE\n                  <span class=\"k\">INDEXED</span> <span class=\"k\">BY</span> RATE-IDX.\n               <span class=\"n\">10</span>  RATE-CODE   <span class=\"k\">PIC</span> X(<span class=\"n\">3</span>).\n               <span class=\"n\">10</span>  RATE-PCT    <span class=\"k\">PIC</span> 9V99.</code></pre></figure>\n",
    "<h3>Subscripts versus indexes</h3>\n",
    "<ul><li>A <strong>subscript</strong> is an ordinary numeric item holding the occurrence number (<code>WS-I</code>); change it with <code>ADD</code>/<code>MOVE</code>.</li><li>An <strong>index</strong> (declared with <code>INDEXED BY</code>) holds a displacement internally, is faster, and is changed with <code>SET RATE-IDX UP BY 1</code> or <code>SET RATE-IDX TO 1</code>.</li></ul>\n",
    "<h3>Serial search</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">SET</span> RATE-IDX <span class=\"k\">TO</span> <span class=\"n\">1</span>\n           <span class=\"k\">SEARCH</span> RATE-ENTRY\n              <span class=\"k\">AT</span> <span class=\"k\">END</span> <span class=\"k\">MOVE</span> <span class=\"s\">'NOT FOUND'</span> <span class=\"k\">TO</span> WS-MSG\n              <span class=\"k\">WHEN</span> RATE-CODE (RATE-IDX) = WS-IN-CODE\n                   <span class=\"k\">MOVE</span> RATE-PCT (RATE-IDX) <span class=\"k\">TO</span> WS-PCT\n           END-SEARCH</code></pre></figure>\n",
    "<p>Always set the index to 1 first. A serial search checks entries one by one.</p>\n",
    "<h3>Binary search</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">SEARCH</span> <span class=\"k\">ALL</span> RATE-ENTRY\n              <span class=\"k\">AT</span> <span class=\"k\">END</span> <span class=\"k\">MOVE</span> <span class=\"s\">'NOT FOUND'</span> <span class=\"k\">TO</span> WS-MSG\n              <span class=\"k\">WHEN</span> RATE-CODE (RATE-IDX) = WS-IN-CODE\n                   <span class=\"k\">MOVE</span> RATE-PCT (RATE-IDX) <span class=\"k\">TO</span> WS-PCT\n           END-SEARCH</code></pre></figure>\n",
    "<p><code>SEARCH ALL</code> needs the table <strong>sorted</strong> in the order given in <code>ASCENDING KEY</code> or <code>DESCENDING KEY</code>, and you do not set the index first. If the table is out of order, it can miss entries without an error.</p>\n",
    "<h3>Variable-length tables and loading</h3>\n",
    "<p><code>OCCURS 1 TO 500 TIMES DEPENDING ON WS-COUNT</code> lets the active size vary. A table is usually loaded from a file in a loop, with a counter and a check that the table does not overflow (<code>IF WS-COUNT = 50 ...</code>). Tables can have up to seven dimensions: <code>OCCURS</code> inside <code>OCCURS</code>.</p>\n",
    "<h3>Worked example: binary search step by step</h3>\n",
    "<p>The table holds seven sorted codes: <code>A10 B20 C30 D40 E50 F60 G70</code>, and you look up <code>F60</code> with <code>SEARCH ALL</code>.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Probe</th><th>Low</th><th>High</th><th>Middle entry</th><th>Comparison</th><th>Next action</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>7</td><td>4 (<code>D40</code>)</td><td><code>D40</code> is lower than <code>F60</code></td><td>Search entries 5 to 7</td></tr><tr><td>2</td><td>5</td><td>7</td><td>6 (<code>F60</code>)</td><td>Equal</td><td>Found at index 6</td></tr></tbody></table></div>\n",
    "<p>Two probes instead of up to six. A lookup of <code>B25</code> ends with the <code>AT END</code> branch, because no entry matches. If the table were not sorted, the same search could skip over a code that is really there, with no error message.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Reading past the last entry (a subscript greater than the <code>OCCURS</code> count) causes S0C4 or silent data corruption. Compile with <code>SSRANGE</code> while testing.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"SEARCH versus SEARCH ALL?\" and \"Subscript versus index?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Load a 20-code table from a file, then look up 30 transaction codes with <code>SEARCH ALL</code>, counting hits and misses.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T25 = [
  ["When must you use SEARCH ALL rather than SEARCH?", "When the table is sorted by key and large enough to benefit from binary search."],
  ["What must be true of the table for SEARCH ALL?", "It must be in key order and have <code>ASCENDING</code>/<code>DESCENDING KEY</code> and an <code>INDEXED BY</code> clause."],
  ["What do you set before a serial SEARCH?", "The index to 1."]
];
