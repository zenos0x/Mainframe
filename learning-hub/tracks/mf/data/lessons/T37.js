// T37: EXPLAIN and performance basics
D.lessons.T37 = {
  "title": "EXPLAIN and performance basics",
  "summary": "EXPLAIN shows how Db2 will run your SQL, and a few habits prevent most performance problems.",
  "lead": "EXPLAIN shows how Db2 will run your SQL, and a few habits prevent most performance problems.",
  "html": [
    "<h3>Using EXPLAIN</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">EXPLAIN</span> <span class=\"k\">PLAN</span> <span class=\"k\">SET</span> QUERYNO = <span class=\"n\">1</span> <span class=\"k\">FOR</span>\n  <span class=\"k\">SELECT</span> CUST_NAME <span class=\"k\">FROM</span> CUSTOMER <span class=\"k\">WHERE</span> CUST_ID = <span class=\"n\">101</span>;\n\n<span class=\"k\">SELECT</span> QUERYNO, TNAME, ACCESSTYPE, MATCHCOLS, ACCESSNAME, INDEXONLY\n  <span class=\"k\">FROM</span> <span class=\"k\">PLAN</span>_<span class=\"k\">TABLE</span>\n <span class=\"k\">WHERE</span> QUERYNO = <span class=\"n\">1</span>;</code></pre></figure>\n",
    "<p>Read these columns first:</p>\n",
    "<ul><li><strong>ACCESSTYPE:</strong> <code>I</code> index access, <code>R</code> table space scan (usually the thing to avoid on big tables), <code>M</code> multiple-index access, <code>N</code> index with <code>IN</code> list.</li><li><strong>MATCHCOLS:</strong> how many index columns were used to narrow the search; higher is better.</li><li><strong>INDEXONLY:</strong> <code>Y</code> means the data came from the index alone.</li><li><strong>ACCESSNAME:</strong> the index used.</li></ul>\n",
    "<h3>Habits that help</h3>\n",
    "<ul><li>Write <strong>indexable</strong> conditions: compare the column itself, not a function of it (<code>WHERE CUST_ID = :ID</code>, not <code>WHERE CUST_ID + 0 = :ID</code>).</li><li>Select only the columns you need instead of <code>SELECT *</code>.</li><li>Keep statistics current with <strong>RUNSTATS</strong>, then <strong>REBIND</strong> so access paths are chosen from fresh data.</li><li>Use <code>FETCH FIRST n ROWS ONLY</code> when you need only a few rows.</li><li>Avoid doing in COBOL (reading everything then filtering) what SQL can filter with <code>WHERE</code>.</li><li>Commit regularly in batch.</li></ul>\n",
    "<h3>Tools</h3>\n",
    "<p>EXPLAIN output can be viewed in data studio tools; many sites also have monitors that show the most expensive statements.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you check whether a query uses an index?\" (<code>EXPLAIN</code> and <code>PLAN_TABLE</code>) and \"What does RUNSTATS do?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a table with a few thousand rows, EXPLAIN a query with and without an index, and compare <code>ACCESSTYPE</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T37 = [
  ["In PLAN_TABLE, what does ACCESSTYPE <code>R</code> mean?", "A table space scan."],
  ["Why can <code>WHERE col + 0 = :X</code> hurt performance?", "The function on the column prevents index use."],
  ["What is the purpose of RUNSTATS?", "To update the statistics that the optimiser uses to choose access paths."]
];
