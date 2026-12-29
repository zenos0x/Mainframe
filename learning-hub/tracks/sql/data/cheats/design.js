D.cheats.push({
  "id": "design",
  "title": "Design, integrity and performance",
  "lead": "Checklists for building and tuning.",
  "html": [
    "<h3>DDL skeleton</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> orders (\n  order_id    <span class=\"k\">INTEGER</span> <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span>,\n  customer_id <span class=\"k\">INTEGER</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">REFERENCES</span> customers(customer_id),\n  order_date  <span class=\"k\">DATE</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span>,\n  status      <span class=\"k\">VARCHAR</span>(<span class=\"n\">20</span>) <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">CHECK</span> (status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>,<span class=\"s\">'shipped'</span>,<span class=\"s\">'cancelled'</span>,<span class=\"s\">'returned'</span>)),\n  total       <span class=\"k\">DECIMAL</span>(<span class=\"n\">12</span>,<span class=\"n\">2</span>) <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">DEFAULT</span> <span class=\"n\">0</span>\n);\n<span class=\"k\">CREATE</span> <span class=\"k\">INDEX</span> idx_orders_customer <span class=\"k\">ON</span> orders (customer_id);</code></pre></figure>\n",
    "<h3>Constraints</h3>\n",
    "<p><code>PRIMARY KEY</code>, <code>FOREIGN KEY ... ON DELETE CASCADE | RESTRICT | SET NULL</code>, <code>UNIQUE</code>, <code>NOT NULL</code>, <code>CHECK</code>, <code>DEFAULT</code>.</p>\n",
    "<h3>Normal forms</h3>\n",
    "<p>1NF atomic values, 2NF whole key, 3NF only the key.</p>\n",
    "<h3>Index rules of thumb</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Do</th><th>Avoid</th></tr></thead><tbody><tr><td>Index columns used in joins, filters and sorts</td><td>Indexing every column</td></tr><tr><td>Put equality columns first in composite indexes</td><td>Functions on indexed columns in WHERE</td></tr><tr><td>Use covering indexes for hot queries</td><td>Leading wildcards <code>LIKE '%x'</code></td></tr><tr><td>Refresh statistics after big loads</td><td>Comparing different data types</td></tr></tbody></table></div>\n",
    "<h3>Tuning checklist</h3>\n",
    "<ol><li>Measure and get the plan.</li><li>Look for scans, large sorts and row-estimate mismatches.</li><li>Make conditions sargable; select only needed columns.</li><li>Add or adjust indexes; refresh statistics.</li><li>Aggregate before joining; replace loops with set-based SQL.</li><li>Re-measure.</li></ol>\n",
    "<h3>Transactions</h3>\n",
    "<p><code>BEGIN; ... COMMIT;</code> or <code>ROLLBACK;</code>. ACID: atomicity, consistency, isolation, durability. Isolation levels: read uncommitted, read committed, repeatable read, serializable.</p>"
  ].join("")
});
