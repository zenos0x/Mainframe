// S11: Keys and relationships
D.lessons.S11 = {
  "title": "Keys and relationships",
  "summary": "Keys are how tables point at each other; understanding them tells you which joins are possible and what counts as a duplicate.",
  "lead": "Keys are how tables point at each other; understanding them tells you which joins are possible and what counts as a duplicate.",
  "html": [
    "<h3>Primary key</h3>\n",
    "<p>A <strong>primary key (PK)</strong> uniquely identifies each row in a table: no duplicates, never NULL. In the practice database <code>customers.customer_id</code> is the primary key of <code>customers</code>. A key can be made of several columns (a <strong>composite key</strong>).</p>\n",
    "<h3>Foreign key</h3>\n",
    "<p>A <strong>foreign key (FK)</strong> is a column whose values must exist as a primary key in another table. <code>orders.customer_id</code> is a foreign key to <code>customers.customer_id</code>: an order cannot belong to a customer who does not exist. This protection is called <strong>referential integrity</strong>.</p>\n",
    "<h3>Relationship types</h3>\n",
    "<div class=\"tw\"><table class=\"plain\"><thead><tr><th>Type</th><th>Example here</th><th>How it is built</th></tr></thead><tbody><tr><td><strong>One-to-many</strong></td><td>One customer has many orders</td><td>Foreign key on the \"many\" side (<code>orders.customer_id</code>)</td></tr><tr><td><strong>Many-to-many</strong></td><td>Orders contain many products and products appear in many orders</td><td>A <strong>junction table</strong> (<code>order_items</code>) with a foreign key to each side</td></tr><tr><td><strong>One-to-one</strong></td><td>A person and their passport</td><td>Foreign key that is also unique</td></tr><tr><td><strong>Self-reference</strong></td><td>An employee reports to another employee</td><td><code>employees.manager_id</code> points to <code>employees.employee_id</code></td></tr></tbody></table></div>\n",
    "<h3>Look at the keys in the data</h3>\n",
    "<p>Every order points to a customer, and one customer can appear many times in <code>orders</code>:</p>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> customer_id, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> orders\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> customer_id\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> orders <span class=\"k\">DESC</span>, customer_id\n<span class=\"k\">LIMIT</span> <span class=\"n\">5</span>;</code></pre></figure>\n",
    "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">customer_id</th><th class=\"r\">orders</th></tr></thead><tbody><tr><td class=\"r\">3</td><td class=\"r\">10</td></tr><tr><td class=\"r\">14</td><td class=\"r\">9</td></tr><tr><td class=\"r\">13</td><td class=\"r\">7</td></tr><tr><td class=\"r\">1</td><td class=\"r\">6</td></tr><tr><td class=\"r\">6</td><td class=\"r\">6</td></tr></tbody></table></div></div>\n",
    "<p><code>order_items</code> links orders to products. The lines of a single order:</p>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> order_item_id, order_id, product_id, quantity, unit_price\n<span class=\"k\">FROM</span> order_items\n<span class=\"k\">WHERE</span> order_id = <span class=\"n\">1</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> order_item_id;</code></pre></figure>\n",
    "<div class=\"res\"><div class=\"rh\">Result: 2 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">order_item_id</th><th class=\"r\">order_id</th><th class=\"r\">product_id</th><th class=\"r\">quantity</th><th class=\"r\">unit_price</th></tr></thead><tbody><tr><td class=\"r\">1</td><td class=\"r\">1</td><td class=\"r\">14</td><td class=\"r\">1</td><td class=\"r\">27.5</td></tr><tr><td class=\"r\">2</td><td class=\"r\">1</td><td class=\"r\">8</td><td class=\"r\">1</td><td class=\"r\">22</td></tr></tbody></table></div></div>\n",
    "<p>The numbers <code>product_id</code> and <code>order_id</code> mean little on their own; joining to <code>products</code> and <code>orders</code> (the next lessons) turns them into names and dates.</p>\n",
    "<h3>Natural keys versus surrogate keys</h3>\n",
    "<p>A <strong>natural key</strong> comes from the real world (an email address, a national ID). A <strong>surrogate key</strong> is a meaningless number the database generates (<code>customer_id</code>). Surrogate keys are stable: emails change, ids do not.</p>\n",
    "<div class=\"scn\"><b>Real-world scenario: Detecting duplicate customers</b><p>A data steward suspects that the same person was registered twice. A unique constraint on <code>email</code> should prevent exact duplicates. This query looks for emails that appear more than once.</p></div>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> email, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> times_used\n<span class=\"k\">FROM</span> customers\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> email\n<span class=\"k\">HAVING</span> <span class=\"k\">COUNT</span>(*) &gt; <span class=\"n\">1</span>;</code></pre></figure>\n",
    "<div class=\"res\"><div class=\"rh\">Result: 0 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">email</th><th class=\"\">times_used</th></tr></thead><tbody></tbody></table></div></div>\n",
    "<p class=\"co co-insight\"><b>What it tells the business.</b> No rows come back because <code>email</code> is <code>UNIQUE</code>; the database enforces it. When the same check on a column with no constraint does return rows, you have found duplicates to clean up.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Without foreign keys enforced, \"orphan\" rows appear (orders for deleted customers) and joins silently lose data. Also note that some databases (older MySQL storage engines, SQLite by default) need foreign key checking switched on.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is the difference between a primary key and a unique key?\" (a table has one primary key and it cannot be NULL; it can have many unique keys) and \"How do you model a many-to-many relationship?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Draw the relationship between <code>departments</code> and <code>employees</code>, then explain what <code>employees.manager_id</code> represents.</p>"
  ].join(""),
  "mins": 4
};
D.quiz.S11 = [
  ["What is a foreign key?", "A column whose values must exist as a primary key in another table."],
  ["How is a many-to-many relationship modelled?", "With a junction table holding a foreign key to each side."],
  ["What is referential integrity?", "The guarantee that foreign key values always point at existing rows."]
];
