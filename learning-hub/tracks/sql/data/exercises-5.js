D.exercises.push(
  {
    "id": "X33",
    "topic": "S26",
    "diff": "Easy",
    "title": "View of top margins",
    "phase": "P4 Changing data and integrity",
    "prompt": "Create a view of products with their margin percentage and query it for the three highest margins.",
    "hint": "CREATE VIEW then SELECT from it with ORDER BY and LIMIT.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">VIEW</span> v_product_margin <span class=\"k\">AS</span>\n<span class=\"k\">SELECT</span> product_name, category, <span class=\"f\">ROUND</span>((price - cost) * <span class=\"n\">100.0</span> / price, <span class=\"n\">1</span>) <span class=\"k\">AS</span> margin_pct <span class=\"k\">FROM</span> products;\n<span class=\"k\">SELECT</span> * <span class=\"k\">FROM</span> v_product_margin <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> margin_pct <span class=\"k\">DESC</span>, product_name <span class=\"k\">LIMIT</span> <span class=\"n\">3</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 3 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">product_name</th><th class=\"\">category</th><th class=\"r\">margin_pct</th></tr></thead><tbody><tr><td class=\"\">Resistance Bands</td><td class=\"\">Fitness</td><td class=\"r\">72.4</td></tr><tr><td class=\"\">Sunscreen SPF 50</td><td class=\"\">Beauty</td><td class=\"r\">68.7</td></tr><tr><td class=\"\">Face Serum</td><td class=\"\">Beauty</td><td class=\"r\">67.3</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X34",
    "topic": "S27",
    "diff": "Medium",
    "title": "Library design",
    "phase": "P5 Design and performance",
    "prompt": "Design tables for a library (books, members, loans), insert sample data and list which member currently has which book.",
    "hint": "loans is the junction table with a returned_on that is NULL while the book is out.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> books (book_id <span class=\"k\">INTEGER</span> <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span>, title <span class=\"k\">VARCHAR</span>(<span class=\"n\">100</span>) <span class=\"k\">NOT</span> <span class=\"k\">NULL</span>);\n<span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> members (member_id <span class=\"k\">INTEGER</span> <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span>, member_name <span class=\"k\">VARCHAR</span>(<span class=\"n\">80</span>) <span class=\"k\">NOT</span> <span class=\"k\">NULL</span>);\n<span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> loans (loan_id <span class=\"k\">INTEGER</span> <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span>, book_id <span class=\"k\">INTEGER</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">REFERENCES</span> books(book_id),\n                    member_id <span class=\"k\">INTEGER</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">REFERENCES</span> members(member_id),\n                    loaned_on <span class=\"k\">DATE</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span>, returned_on <span class=\"k\">DATE</span>);\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> books <span class=\"k\">VALUES</span> (<span class=\"n\">1</span>, <span class=\"s\">'Relational Thinking'</span>), (<span class=\"n\">2</span>, <span class=\"s\">'Window Functions in Practice'</span>);\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> members <span class=\"k\">VALUES</span> (<span class=\"n\">1</span>, <span class=\"s\">'Anita'</span>), (<span class=\"n\">2</span>, <span class=\"s\">'Ben'</span>);\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> loans <span class=\"k\">VALUES</span> (<span class=\"n\">1</span>, <span class=\"n\">1</span>, <span class=\"n\">1</span>, <span class=\"s\">'2025-11-01'</span>, <span class=\"s\">'2025-11-10'</span>), (<span class=\"n\">2</span>, <span class=\"n\">2</span>, <span class=\"n\">2</span>, <span class=\"s\">'2025-11-20'</span>, <span class=\"k\">NULL</span>);\n<span class=\"k\">SELECT</span> m.member_name, b.title <span class=\"k\">FROM</span> loans l\n<span class=\"k\">JOIN</span> books b <span class=\"k\">ON</span> b.book_id = l.book_id <span class=\"k\">JOIN</span> members m <span class=\"k\">ON</span> m.member_id = l.member_id\n<span class=\"k\">WHERE</span> l.returned_on <span class=\"k\">IS</span> <span class=\"k\">NULL</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"\">member_name</th><th class=\"\">title</th></tr></thead><tbody><tr><td class=\"\">Ben</td><td class=\"\">Window Functions in Practice</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X35",
    "topic": "S28",
    "diff": "Medium",
    "title": "Speed up a category lookup",
    "phase": "P5 Design and performance",
    "prompt": "Create an index that helps find products by category and display the query plan for a category search.",
    "hint": "CREATE INDEX then EXPLAIN QUERY PLAN.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">INDEX</span> idx_products_category <span class=\"k\">ON</span> products (category);\n<span class=\"k\">EXPLAIN</span> <span class=\"k\">QUERY</span> <span class=\"k\">PLAN</span> <span class=\"k\">SELECT</span> product_name <span class=\"k\">FROM</span> products <span class=\"k\">WHERE</span> category = <span class=\"s\">'Books'</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">id</th><th class=\"r\">parent</th><th class=\"r\">notused</th><th class=\"\">detail</th></tr></thead><tbody><tr><td class=\"r\">3</td><td class=\"r\">0</td><td class=\"r\">0</td><td class=\"\">SEARCH products USING INDEX idx_products_category (category=?)</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X36",
    "topic": "S29",
    "diff": "Medium",
    "title": "Make it sargable",
    "phase": "P5 Design and performance",
    "prompt": "Rewrite this so it can use an index on order_date: WHERE strftime('%Y', order_date) = '2025' AND strftime('%m', order_date) = '06'.",
    "hint": "Use a range from the first day of the month to the first day of the next.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> orders_in_june\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">WHERE</span> order_date &gt;= <span class=\"s\">'2025-06-01'</span> <span class=\"k\">AND</span> order_date &lt; <span class=\"s\">'2025-07-01'</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">orders_in_june</th></tr></thead><tbody><tr><td class=\"r\">5</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X37",
    "topic": "S30",
    "diff": "Medium",
    "title": "One query, not a loop",
    "phase": "P5 Design and performance",
    "prompt": "In one statement, return each customer's name, number of delivered or shipped orders and gross spend, including customers with no orders.",
    "hint": "LEFT JOIN with the status condition in ON.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> c.first_name, <span class=\"k\">COUNT</span>(<span class=\"k\">DISTINCT</span> o.order_id) <span class=\"k\">AS</span> orders,\n       <span class=\"f\">COALESCE</span>(<span class=\"f\">ROUND</span>(<span class=\"k\">SUM</span>(i.quantity * i.unit_price), <span class=\"n\">2</span>), <span class=\"n\">0</span>) <span class=\"k\">AS</span> gross_spend\n<span class=\"k\">FROM</span> customers c\n<span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> orders o <span class=\"k\">ON</span> o.customer_id = c.customer_id <span class=\"k\">AND</span> o.status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>, <span class=\"s\">'shipped'</span>)\n<span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> order_items i <span class=\"k\">ON</span> i.order_id = o.order_id\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> c.customer_id, c.first_name\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> gross_spend <span class=\"k\">DESC</span>, c.first_name\n<span class=\"k\">LIMIT</span> <span class=\"n\">6</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 6 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">first_name</th><th class=\"r\">orders</th><th class=\"r\">gross_spend</th></tr></thead><tbody><tr><td class=\"\">Chitra</td><td class=\"r\">9</td><td class=\"r\">1968.81</td></tr><tr><td class=\"\">Noah</td><td class=\"r\">7</td><td class=\"r\">1757.45</td></tr><tr><td class=\"\">Olivia</td><td class=\"r\">4</td><td class=\"r\">1344.95</td></tr><tr><td class=\"\">Esha</td><td class=\"r\">5</td><td class=\"r\">1299.49</td></tr><tr><td class=\"\">Kate</td><td class=\"r\">2</td><td class=\"r\">1151.5</td></tr><tr><td class=\"\">Gita</td><td class=\"r\">2</td><td class=\"r\">1120.98</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X38",
    "topic": "S31",
    "diff": "Medium",
    "title": "Clean country values",
    "phase": "P6 Real-world and career",
    "prompt": "Show the staging country values standardised into India, UK, USA or Singapore, and how many rows each standard value covers.",
    "hint": "CASE with UPPER(TRIM(country)) IN (...).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"k\">CASE</span> <span class=\"k\">WHEN</span> <span class=\"f\">UPPER</span>(<span class=\"f\">TRIM</span>(country)) <span class=\"k\">IN</span> (<span class=\"s\">'IN'</span>,<span class=\"s\">'IND'</span>,<span class=\"s\">'INDIA'</span>) <span class=\"k\">THEN</span> <span class=\"s\">'India'</span>\n            <span class=\"k\">WHEN</span> <span class=\"f\">UPPER</span>(<span class=\"f\">TRIM</span>(country)) <span class=\"k\">IN</span> (<span class=\"s\">'UK'</span>,<span class=\"s\">'UNITED KINGDOM'</span>) <span class=\"k\">THEN</span> <span class=\"s\">'UK'</span>\n            <span class=\"k\">WHEN</span> <span class=\"f\">UPPER</span>(<span class=\"f\">TRIM</span>(country)) <span class=\"k\">IN</span> (<span class=\"s\">'US'</span>,<span class=\"s\">'USA'</span>,<span class=\"s\">'UNITED STATES'</span>) <span class=\"k\">THEN</span> <span class=\"s\">'USA'</span>\n            <span class=\"k\">WHEN</span> <span class=\"f\">UPPER</span>(<span class=\"f\">TRIM</span>(country)) <span class=\"k\">IN</span> (<span class=\"s\">'SG'</span>,<span class=\"s\">'SINGAPORE'</span>) <span class=\"k\">THEN</span> <span class=\"s\">'Singapore'</span>\n            <span class=\"k\">ELSE</span> <span class=\"f\">TRIM</span>(country) <span class=\"k\">END</span> <span class=\"k\">AS</span> standard_country,\n       <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> rows_covered\n<span class=\"k\">FROM</span> staging_contacts\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> standard_country\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> rows_covered <span class=\"k\">DESC</span>, standard_country;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 4 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">standard_country</th><th class=\"r\">rows_covered</th></tr></thead><tbody><tr><td class=\"\">India</td><td class=\"r\">6</td></tr><tr><td class=\"\">Singapore</td><td class=\"r\">2</td></tr><tr><td class=\"\">UK</td><td class=\"r\">2</td></tr><tr><td class=\"\">USA</td><td class=\"r\">2</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X39",
    "topic": "S31",
    "diff": "Medium",
    "title": "Unique emails",
    "phase": "P6 Real-world and career",
    "prompt": "Count how many unique, non-empty emails the staging table holds after trimming and lowercasing.",
    "hint": "COUNT(DISTINCT LOWER(TRIM(email))) with a filter for empty values.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"k\">COUNT</span>(<span class=\"k\">DISTINCT</span> <span class=\"f\">LOWER</span>(<span class=\"f\">TRIM</span>(email))) <span class=\"k\">AS</span> unique_emails\n<span class=\"k\">FROM</span> staging_contacts\n<span class=\"k\">WHERE</span> email <span class=\"k\">IS</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">AND</span> <span class=\"f\">TRIM</span>(email) &lt;&gt; <span class=\"s\">''</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">unique_emails</th></tr></thead><tbody><tr><td class=\"r\">8</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X40",
    "topic": "S32",
    "diff": "Medium",
    "title": "Basket size",
    "phase": "P6 Real-world and career",
    "prompt": "Calculate the average number of units per delivered or shipped order.",
    "hint": "Sum units per order in a derived table, then average.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"f\">ROUND</span>(<span class=\"k\">AVG</span>(units), <span class=\"n\">2</span>) <span class=\"k\">AS</span> avg_units_per_order\n<span class=\"k\">FROM</span> (<span class=\"k\">SELECT</span> o.order_id, <span class=\"k\">SUM</span>(i.quantity) <span class=\"k\">AS</span> units\n      <span class=\"k\">FROM</span> orders o <span class=\"k\">JOIN</span> order_items i <span class=\"k\">ON</span> i.order_id = o.order_id\n      <span class=\"k\">WHERE</span> o.status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>, <span class=\"s\">'shipped'</span>)\n      <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> o.order_id);</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">avg_units_per_order</th></tr></thead><tbody><tr><td class=\"r\">3.42</td></tr></tbody></table></div></div>"
    ].join("")
  }
);
