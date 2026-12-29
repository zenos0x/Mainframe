// T03: SQL fundamentals
D.lessons.T03 = {
  "title": "SQL fundamentals",
  "summary": "SQL is the language of Db2, so strong SQL basics make the DB2 phase far easier.",
  "lead": "SQL is the language of Db2, so strong SQL basics make the DB2 phase far easier.",
  "html": [
    "<p>SQL (Structured Query Language) reads and changes data in relational databases. The examples use two sample tables: <code>CUSTOMER(CUST_ID, NAME, CITY, BALANCE)</code> and <code>ORDERS(ORDER_ID, CUST_ID, AMOUNT, ORDER_DATE)</code>.</p>\n",
    "<h3>Querying</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> CUST_ID, NAME, BALANCE\n  <span class=\"k\">FROM</span> CUSTOMER\n <span class=\"k\">WHERE</span> CITY = <span class=\"s\">'Pune'</span> <span class=\"k\">AND</span> BALANCE &gt; <span class=\"n\">1000</span>\n <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> BALANCE <span class=\"k\">DESC</span>;</code></pre></figure>\n",
    "<h3>Joins</h3>\n",
    "<p>An <strong>inner join</strong> returns rows that match in both tables. A <strong>left join</strong> keeps every row from the left table even when there is no match.</p>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> C.NAME, O.<span class=\"k\">ORDER</span>_ID, O.AMOUNT\n  <span class=\"k\">FROM</span> CUSTOMER C\n  <span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> ORDERS O <span class=\"k\">ON</span> O.CUST_ID = C.CUST_ID;</code></pre></figure>\n",
    "<h3>Grouping</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> CUST_ID, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> <span class=\"k\">ORDER</span>_<span class=\"k\">COUNT</span>, <span class=\"k\">SUM</span>(AMOUNT) <span class=\"k\">AS</span> TOTAL\n  <span class=\"k\">FROM</span> ORDERS\n <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> CUST_ID\n<span class=\"k\">HAVING</span> <span class=\"k\">SUM</span>(AMOUNT) &gt; <span class=\"n\">5000</span>;</code></pre></figure>\n",
    "<p><code>WHERE</code> filters rows before grouping; <code>HAVING</code> filters groups after.</p>\n",
    "<h3>Subqueries and changing data</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> NAME <span class=\"k\">FROM</span> CUSTOMER\n <span class=\"k\">WHERE</span> CUST_ID <span class=\"k\">IN</span> (<span class=\"k\">SELECT</span> CUST_ID <span class=\"k\">FROM</span> ORDERS <span class=\"k\">WHERE</span> AMOUNT &gt; <span class=\"n\">10000</span>);\n\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> CUSTOMER (CUST_ID, NAME, CITY, BALANCE) <span class=\"k\">VALUES</span> (<span class=\"n\">101</span>, <span class=\"s\">'Asha'</span>, <span class=\"s\">'Pune'</span>, <span class=\"n\">2500</span>);\n<span class=\"k\">UPDATE</span> CUSTOMER <span class=\"k\">SET</span> BALANCE = BALANCE + <span class=\"n\">500</span> <span class=\"k\">WHERE</span> CUST_ID = <span class=\"n\">101</span>;\n<span class=\"k\">DELETE</span> <span class=\"k\">FROM</span> CUSTOMER <span class=\"k\">WHERE</span> CUST_ID = <span class=\"n\">101</span>;</code></pre></figure>\n",
    "<h3>NULL handling</h3>\n",
    "<p><code>NULL</code> means \"unknown\". <code>BALANCE = NULL</code> is never true; use <code>IS NULL</code> and <code>IS NOT NULL</code>. <code>COUNT(*)</code> counts rows, while <code>COUNT(BALANCE)</code> skips NULLs. <code>COALESCE(BALANCE, 0)</code> substitutes a default.</p>\n",
    "<h3>Worked example: joins and grouping on sample data</h3>\n",
    "<p>Sample rows used below:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>CUSTOMER: CUST_ID</th><th>NAME</th><th>CITY</th><th>BALANCE</th></tr></thead><tbody><tr><td>101</td><td>Asha</td><td>Pune</td><td>2500</td></tr><tr><td>102</td><td>Bala</td><td>Delhi</td><td>800</td></tr><tr><td>103</td><td>Chitra</td><td>Pune</td><td>5200</td></tr><tr><td>104</td><td>Dev</td><td>Mumbai</td><td>1500</td></tr></tbody></table></div>\n",
    "<div class=\"tw\"><table><thead><tr><th>ORDERS: ORDER_ID</th><th>CUST_ID</th><th>AMOUNT</th></tr></thead><tbody><tr><td>1</td><td>101</td><td>1200</td></tr><tr><td>2</td><td>101</td><td>3000</td></tr><tr><td>3</td><td>103</td><td>700</td></tr><tr><td>4</td><td>104</td><td>15000</td></tr></tbody></table></div>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> C.NAME,\n       <span class=\"k\">COUNT</span>(O.<span class=\"k\">ORDER</span>_ID)           <span class=\"k\">AS</span> ORDERS_PLACED,\n       <span class=\"k\">COALESCE</span>(<span class=\"k\">SUM</span>(O.AMOUNT), <span class=\"n\">0</span>)  <span class=\"k\">AS</span> TOTAL\n  <span class=\"k\">FROM</span> CUSTOMER C\n  <span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> ORDERS O <span class=\"k\">ON</span> O.CUST_ID = C.CUST_ID\n <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> C.NAME\n <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> C.NAME;</code></pre></figure>\n",
    "<p>Result:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>NAME</th><th>ORDERS_PLACED</th><th>TOTAL</th></tr></thead><tbody><tr><td>Asha</td><td>2</td><td>4200</td></tr><tr><td>Bala</td><td>0</td><td>0</td></tr><tr><td>Chitra</td><td>1</td><td>700</td></tr><tr><td>Dev</td><td>1</td><td>15000</td></tr></tbody></table></div>\n",
    "<p>Bala has no orders, so the left join keeps the row, <code>COUNT(O.ORDER_ID)</code> skips the NULL and returns 0, and <code>COALESCE</code> turns the NULL total into 0. An inner join would have dropped Bala entirely. Adding <code>HAVING SUM(O.AMOUNT) &gt; 1000</code> would keep only Asha and Dev.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> An <code>UPDATE</code> or <code>DELETE</code> without a <code>WHERE</code> clause changes every row.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Be ready to explain the difference between <code>WHERE</code> and <code>HAVING</code>, inner and left joins, and <code>COUNT(*)</code> versus <code>COUNT(column)</code>.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Install SQLite (free), create both tables, load a few rows and write ten different queries including a join, a group-by and a subquery.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T03 = [
  ["What is the difference between <code>WHERE</code> and <code>HAVING</code>?", "<code>WHERE</code> filters rows before grouping; <code>HAVING</code> filters groups after aggregation."],
  ["Why does <code>WHERE BALANCE = NULL</code> return nothing?", "NULL is \"unknown\", so equality is never true; use <code>IS NULL</code>."],
  ["What does a left join return that an inner join does not?", "Rows from the left table that have no match, with NULLs in the right table's columns."]
];
