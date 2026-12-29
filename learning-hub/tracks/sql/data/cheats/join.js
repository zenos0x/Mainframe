D.cheats.push({
  "id": "join",
  "title": "Joins, sets and subqueries",
  "lead": "Choosing the right way to combine data.",
  "html": [
    "<h3>Join types</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Join</th><th>Returns</th></tr></thead><tbody><tr><td><code>INNER JOIN</code></td><td>Rows matching in both tables</td></tr><tr><td><code>LEFT JOIN</code></td><td>All left rows; right columns NULL when no match</td></tr><tr><td><code>RIGHT JOIN</code></td><td>All right rows; left columns NULL when no match</td></tr><tr><td><code>FULL JOIN</code></td><td>All rows from both sides</td></tr><tr><td><code>CROSS JOIN</code></td><td>Every combination</td></tr><tr><td>Self join</td><td>A table joined to itself with two aliases</td></tr></tbody></table></div>\n",
    "<h3>Patterns</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Need</th><th>Pattern</th></tr></thead><tbody><tr><td>Rows with no match</td><td><code>LEFT JOIN b ON ... WHERE b.key IS NULL</code> or <code>WHERE NOT EXISTS (SELECT 1 ...)</code></td></tr><tr><td>Existence test</td><td><code>WHERE EXISTS (SELECT 1 FROM b WHERE b.a_id = a.id)</code></td></tr><tr><td>Compare to an aggregate</td><td><code>WHERE x &gt; (SELECT AVG(x) FROM t)</code></td></tr><tr><td>Aggregate then join</td><td><code>JOIN (SELECT key, SUM(v) s FROM t GROUP BY key) t ON ...</code></td></tr><tr><td>Complete grid with zeros</td><td><code>CROSS JOIN</code> the dimensions, then <code>LEFT JOIN</code> the facts</td></tr></tbody></table></div>\n",
    "<h3>Set operations</h3>\n",
    "<p><code>UNION</code> (distinct), <code>UNION ALL</code> (keep duplicates), <code>INTERSECT</code>, <code>EXCEPT</code> (<code>MINUS</code> in Oracle). Same column count and compatible types, matched by position.</p>\n",
    "<h3>CTE</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">WITH</span> step1 <span class=\"k\">AS</span> (<span class=\"k\">SELECT</span> ...), step2 <span class=\"k\">AS</span> (<span class=\"k\">SELECT</span> ... <span class=\"k\">FROM</span> step1)\n<span class=\"k\">SELECT</span> ... <span class=\"k\">FROM</span> step2;</code></pre></figure>\n",
    "<p>Recursive: <code>WITH RECURSIVE r AS (anchor UNION ALL recursive_part)</code>.</p>"
  ].join("")
});
