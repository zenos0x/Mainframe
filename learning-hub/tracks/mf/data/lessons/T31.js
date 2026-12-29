// T31: SQL on Db2 for z/OS
D.lessons.T31 = {
  "title": "SQL on Db2 for z/OS",
  "summary": "Db2 SQL is standard SQL with mainframe-specific data types, special registers and bind-time behaviour.",
  "lead": "Db2 SQL is standard SQL with mainframe-specific data types, special registers and bind-time behaviour.",
  "html": [
    "<h3>Creating tables</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> CUSTOMER\n  (CUST_ID    INTEGER       <span class=\"k\">NOT</span> <span class=\"k\">NULL</span>,\n   CUST_NAME  VARCHAR(<span class=\"n\">30</span>)   <span class=\"k\">NOT</span> <span class=\"k\">NULL</span>,\n   CITY       CHAR(<span class=\"n\">20</span>),\n   BALANCE    DECIMAL(<span class=\"n\">9</span>,<span class=\"n\">2</span>)  <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">WITH</span> <span class=\"k\">DEFAULT</span>,\n   OPENED_<span class=\"k\">ON</span>  DATE,\n   <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span> (CUST_ID))\n  <span class=\"k\">IN</span> MYDB.MYTS;\n\n<span class=\"k\">CREATE</span> <span class=\"k\">UNIQUE</span> <span class=\"k\">INDEX</span> CUSTIX1 <span class=\"k\">ON</span> CUSTOMER (CUST_ID);</code></pre></figure>\n",
    "<h3>Common data types</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Type</th><th>Notes</th></tr></thead><tbody><tr><td><code>SMALLINT</code>, <code>INTEGER</code>, <code>BIGINT</code></td><td>Whole numbers</td></tr><tr><td><code>DECIMAL(p,s)</code></td><td>Exact numbers; the usual choice for money</td></tr><tr><td><code>CHAR(n)</code>, <code>VARCHAR(n)</code></td><td>Fixed and variable text</td></tr><tr><td><code>DATE</code>, <code>TIME</code>, <code>TIMESTAMP</code></td><td>Date and time values</td></tr></tbody></table></div>\n",
    "<h3>Everyday statements</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> CUST_ID, CUST_NAME\n  <span class=\"k\">FROM</span> CUSTOMER\n <span class=\"k\">WHERE</span> BALANCE &gt; <span class=\"n\">1000</span>\n <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> BALANCE <span class=\"k\">DESC</span>\n <span class=\"k\">FETCH</span> <span class=\"k\">FIRST</span> <span class=\"n\">10</span> <span class=\"k\">ROWS</span> <span class=\"k\">ONLY</span>;\n\n<span class=\"k\">SELECT</span> <span class=\"k\">CURRENT</span> DATE <span class=\"k\">FROM</span> SYSIBM.SYSDUMMY1;\n\n<span class=\"k\">UPDATE</span> CUSTOMER\n   <span class=\"k\">SET</span> BALANCE = BALANCE - <span class=\"n\">200</span>\n <span class=\"k\">WHERE</span> CUST_ID = <span class=\"n\">101</span>;</code></pre></figure>\n",
    "<ul><li><code>SYSIBM.SYSDUMMY1</code> is a one-row table for testing expressions.</li><li><code>CURRENT DATE</code>, <code>CURRENT TIMESTAMP</code> and <code>CURRENT SQLID</code> are special registers.</li><li><code>COALESCE(col, 0)</code> (also <code>VALUE</code>) replaces NULLs.</li><li><code>WITH UR</code> at the end of a query reads without waiting for locks (use carefully).</li></ul>\n",
    "<h3>Constraints and keys</h3>\n",
    "<p>A <strong>primary key</strong> identifies rows uniquely; a <strong>foreign key</strong> (<code>REFERENCES</code>) enforces links between tables; a <strong>check constraint</strong> limits column values. Violations return negative SQLCODEs such as <code>-530</code> (foreign key) or <code>-803</code> (duplicate key).</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> <code>NOT NULL</code> columns without <code>WITH DEFAULT</code> need a value on every insert, or the insert fails.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is the difference between <code>CHAR</code> and <code>VARCHAR</code>?\" and \"Which data type do you use for money?\" (<code>DECIMAL</code>).</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create the customer table, a unique index and a related <code>ACCOUNT</code> table with a foreign key, then trigger a foreign key error on purpose.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T31 = [
  ["Which data type should hold money values?", "<code>DECIMAL(p,s)</code>."],
  ["What is <code>SYSIBM.SYSDUMMY1</code> for?", "A one-row table for testing expressions such as <code>SELECT CURRENT DATE</code>."],
  ["What does SQLCODE <code>-803</code> mean?", "A duplicate key violated a unique index."]
];
