D.cheats.push({
  "id": "window",
  "title": "Window functions",
  "lead": "Calculations across related rows without collapsing them.",
  "html": [
    "<h3>Syntax</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>function(args) <span class=\"k\">OVER</span> (\n  <span class=\"k\">PARTITION</span> <span class=\"k\">BY</span> group_cols\n  <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> sort_cols\n  <span class=\"k\">ROWS</span> <span class=\"k\">BETWEEN</span> <span class=\"n\">2</span> <span class=\"k\">PRECEDING</span> <span class=\"k\">AND</span> <span class=\"k\">CURRENT</span> <span class=\"k\">ROW</span>\n)</code></pre></figure>\n",
    "<h3>Function families</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Family</th><th>Functions</th><th>Use</th></tr></thead><tbody><tr><td>Ranking</td><td><code>ROW_NUMBER</code>, <code>RANK</code>, <code>DENSE_RANK</code>, <code>NTILE(n)</code></td><td>Top N per group, deduplication, quartiles</td></tr><tr><td>Offset</td><td><code>LAG(col, n)</code>, <code>LEAD(col, n)</code></td><td>Compare with previous or next row</td></tr><tr><td>Value</td><td><code>FIRST_VALUE</code>, <code>LAST_VALUE</code>, <code>NTH_VALUE</code></td><td>Value from a frame edge</td></tr><tr><td>Aggregate</td><td><code>SUM</code>, <code>AVG</code>, <code>COUNT</code>, <code>MIN</code>, <code>MAX</code></td><td>Running totals, moving averages, share of total</td></tr></tbody></table></div>\n",
    "<h3>Recipes</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Task</th><th>Recipe</th></tr></thead><tbody><tr><td>Top 2 per group</td><td><code>ROW_NUMBER() OVER (PARTITION BY g ORDER BY m DESC)</code> then <code>WHERE rn &lt;= 2</code></td></tr><tr><td>Running total</td><td><code>SUM(x) OVER (ORDER BY d, id)</code></td></tr><tr><td>Month-over-month change</td><td><code>x - LAG(x) OVER (ORDER BY month)</code></td></tr><tr><td>Share of total</td><td><code>x * 100.0 / SUM(x) OVER ()</code></td></tr><tr><td>Keep latest row per key</td><td><code>ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated DESC)</code> then <code>rn = 1</code></td></tr><tr><td>Consecutive-run label</td><td><code>value - ROW_NUMBER() OVER (PARTITION BY key ORDER BY value)</code></td></tr></tbody></table></div>"
  ].join("")
});
