D.cheats.push({
  "id": "query",
  "title": "Query syntax",
  "lead": "The shape of a full SELECT and the clauses you will use most.",
  "html": [
    "<h3>The full pattern</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span>   <span class=\"k\">DISTINCT</span> column_or_expression <span class=\"k\">AS</span> alias\n<span class=\"k\">FROM</span>     table_a a\n<span class=\"k\">JOIN</span>     table_b b <span class=\"k\">ON</span> b.<span class=\"k\">key</span> = a.<span class=\"k\">key</span>\n<span class=\"k\">WHERE</span>    row_condition\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> grouping_columns\n<span class=\"k\">HAVING</span>   group_condition\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> <span class=\"k\">column</span> <span class=\"k\">DESC</span>\n<span class=\"k\">LIMIT</span>    <span class=\"n\">10</span> <span class=\"k\">OFFSET</span> <span class=\"n\">0</span>;</code></pre></figure>\n",
    "<h3>Operators and predicates</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Need</th><th>Syntax</th></tr></thead><tbody><tr><td>Comparison</td><td><code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></td></tr><tr><td>Combine</td><td><code>AND</code>, <code>OR</code>, <code>NOT</code> (AND binds tighter than OR)</td></tr><tr><td>List / range</td><td><code>IN (a, b)</code>, <code>BETWEEN a AND b</code></td></tr><tr><td>Pattern</td><td><code>LIKE 'S%'</code>, <code>_</code> matches one character</td></tr><tr><td>Missing values</td><td><code>IS NULL</code>, <code>IS NOT NULL</code>, <code>COALESCE(x, default)</code>, <code>NULLIF(a, b)</code></td></tr><tr><td>Conditional</td><td><code>CASE WHEN cond THEN a ELSE b END</code></td></tr></tbody></table></div>\n",
    "<h3>Aggregates</h3>\n",
    "<p><code>COUNT(*)</code>, <code>COUNT(col)</code>, <code>COUNT(DISTINCT col)</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>. They ignore NULLs (except <code>COUNT(*)</code>). Use <code>HAVING</code> to filter on them.</p>\n",
    "<h3>Logical order</h3>\n",
    "<p><code>FROM</code> and <code>JOIN</code>, then <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>SELECT</code>, <code>DISTINCT</code>, <code>ORDER BY</code>, <code>LIMIT</code>.</p>\n",
    "<h3>Changing data</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> t (a, b) <span class=\"k\">VALUES</span> (<span class=\"n\">1</span>, <span class=\"s\">'x'</span>);\n<span class=\"k\">UPDATE</span> t <span class=\"k\">SET</span> a = <span class=\"n\">2</span> <span class=\"k\">WHERE</span> id = <span class=\"n\">1</span>;\n<span class=\"k\">DELETE</span> <span class=\"k\">FROM</span> t <span class=\"k\">WHERE</span> id = <span class=\"n\">1</span>;\n<span class=\"k\">BEGIN</span>;  <span class=\"c\">-- statements --  COMMIT;   (or ROLLBACK;)</span></code></pre></figure>"
  ].join("")
});
