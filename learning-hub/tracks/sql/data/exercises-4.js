D.exercises.push(
  {
    "id": "X25",
    "topic": "S20",
    "diff": "Hard",
    "title": "Channel average order value by month",
    "phase": "P3 Analytics",
    "prompt": "For each channel and month, show the number of delivered or shipped orders and their average order value.",
    "hint": "Compute order totals in a CTE, then group by channel and month.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">WITH</span> totals <span class=\"k\">AS</span> (\n  <span class=\"k\">SELECT</span> o.order_id, o.channel, <span class=\"f\">strftime</span>(<span class=\"s\">'%Y-%m'</span>, o.order_date) <span class=\"k\">AS</span> month,\n         <span class=\"k\">SUM</span>(i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>)) <span class=\"k\">AS</span> total\n  <span class=\"k\">FROM</span> orders o <span class=\"k\">JOIN</span> order_items i <span class=\"k\">ON</span> i.order_id = o.order_id\n  <span class=\"k\">WHERE</span> o.status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>, <span class=\"s\">'shipped'</span>)\n  <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> o.order_id, o.channel, month\n)\n<span class=\"k\">SELECT</span> channel, month, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> orders, <span class=\"f\">ROUND</span>(<span class=\"k\">AVG</span>(total), <span class=\"n\">2</span>) <span class=\"k\">AS</span> avg_order_value\n<span class=\"k\">FROM</span> totals\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> channel, month\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> avg_order_value <span class=\"k\">DESC</span>\n<span class=\"k\">LIMIT</span> <span class=\"n\">6</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 6 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">channel</th><th class=\"\">month</th><th class=\"r\">orders</th><th class=\"r\">avg_order_value</th></tr></thead><tbody><tr><td class=\"\">mobile</td><td class=\"\">2025-10</td><td class=\"r\">1</td><td class=\"r\">914</td></tr><tr><td class=\"\">web</td><td class=\"\">2025-09</td><td class=\"r\">1</td><td class=\"r\">511.2</td></tr><tr><td class=\"\">mobile</td><td class=\"\">2025-08</td><td class=\"r\">3</td><td class=\"r\">394.13</td></tr><tr><td class=\"\">mobile</td><td class=\"\">2025-02</td><td class=\"r\">1</td><td class=\"r\">371.75</td></tr><tr><td class=\"\">mobile</td><td class=\"\">2025-11</td><td class=\"r\">1</td><td class=\"r\">357</td></tr><tr><td class=\"\">web</td><td class=\"\">2025-05</td><td class=\"r\">4</td><td class=\"r\">353.56</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X26",
    "topic": "S20",
    "diff": "Medium",
    "title": "Signup cohorts that bought",
    "phase": "P3 Analytics",
    "prompt": "Count, for each signup month, how many of those customers placed at least one order.",
    "hint": "Join customers to orders, COUNT(DISTINCT customer_id).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"f\">strftime</span>(<span class=\"s\">'%Y-%m'</span>, c.signup_date) <span class=\"k\">AS</span> signup_month,\n       <span class=\"k\">COUNT</span>(<span class=\"k\">DISTINCT</span> c.customer_id) <span class=\"k\">AS</span> customers,\n       <span class=\"k\">COUNT</span>(<span class=\"k\">DISTINCT</span> o.customer_id) <span class=\"k\">AS</span> bought_at_least_once\n<span class=\"k\">FROM</span> customers c\n<span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> orders o <span class=\"k\">ON</span> o.customer_id = c.customer_id\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> <span class=\"f\">strftime</span>(<span class=\"s\">'%Y-%m'</span>, c.signup_date)\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> signup_month\n<span class=\"k\">LIMIT</span> <span class=\"n\">8</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">signup_month</th><th class=\"r\">customers</th><th class=\"r\">bought_at_least_once</th></tr></thead><tbody><tr><td class=\"\">2024-01</td><td class=\"r\">1</td><td class=\"r\">1</td></tr><tr><td class=\"\">2024-02</td><td class=\"r\">2</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-03</td><td class=\"r\">2</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-04</td><td class=\"r\">2</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-05</td><td class=\"r\">1</td><td class=\"r\">1</td></tr><tr><td class=\"\">2024-06</td><td class=\"r\">2</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-07</td><td class=\"r\">1</td><td class=\"r\">1</td></tr><tr><td class=\"\">2024-08</td><td class=\"r\">1</td><td class=\"r\">1</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X27",
    "topic": "S21",
    "diff": "Hard",
    "title": "Quarterly revenue by category",
    "phase": "P3 Analytics",
    "prompt": "Build a table with one row per category and one column per quarter showing net revenue for delivered and shipped orders.",
    "hint": "SUM(CASE WHEN quarter = ... THEN revenue END). Quarter from the month number.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> p.category,\n       <span class=\"f\">ROUND</span>(<span class=\"k\">SUM</span>(<span class=\"k\">CASE</span> <span class=\"k\">WHEN</span> <span class=\"f\">CAST</span>(<span class=\"f\">strftime</span>(<span class=\"s\">'%m'</span>, o.order_date) <span class=\"k\">AS</span> <span class=\"k\">INTEGER</span>) <span class=\"k\">BETWEEN</span> <span class=\"n\">1</span> <span class=\"k\">AND</span> <span class=\"n\">3</span> <span class=\"k\">THEN</span> i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>) <span class=\"k\">ELSE</span> <span class=\"n\">0</span> <span class=\"k\">END</span>), <span class=\"n\">2</span>) <span class=\"k\">AS</span> q1,\n       <span class=\"f\">ROUND</span>(<span class=\"k\">SUM</span>(<span class=\"k\">CASE</span> <span class=\"k\">WHEN</span> <span class=\"f\">CAST</span>(<span class=\"f\">strftime</span>(<span class=\"s\">'%m'</span>, o.order_date) <span class=\"k\">AS</span> <span class=\"k\">INTEGER</span>) <span class=\"k\">BETWEEN</span> <span class=\"n\">4</span> <span class=\"k\">AND</span> <span class=\"n\">6</span> <span class=\"k\">THEN</span> i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>) <span class=\"k\">ELSE</span> <span class=\"n\">0</span> <span class=\"k\">END</span>), <span class=\"n\">2</span>) <span class=\"k\">AS</span> q2,\n       <span class=\"f\">ROUND</span>(<span class=\"k\">SUM</span>(<span class=\"k\">CASE</span> <span class=\"k\">WHEN</span> <span class=\"f\">CAST</span>(<span class=\"f\">strftime</span>(<span class=\"s\">'%m'</span>, o.order_date) <span class=\"k\">AS</span> <span class=\"k\">INTEGER</span>) <span class=\"k\">BETWEEN</span> <span class=\"n\">7</span> <span class=\"k\">AND</span> <span class=\"n\">9</span> <span class=\"k\">THEN</span> i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>) <span class=\"k\">ELSE</span> <span class=\"n\">0</span> <span class=\"k\">END</span>), <span class=\"n\">2</span>) <span class=\"k\">AS</span> q3,\n       <span class=\"f\">ROUND</span>(<span class=\"k\">SUM</span>(<span class=\"k\">CASE</span> <span class=\"k\">WHEN</span> <span class=\"f\">CAST</span>(<span class=\"f\">strftime</span>(<span class=\"s\">'%m'</span>, o.order_date) <span class=\"k\">AS</span> <span class=\"k\">INTEGER</span>) <span class=\"k\">BETWEEN</span> <span class=\"n\">10</span> <span class=\"k\">AND</span> <span class=\"n\">12</span> <span class=\"k\">THEN</span> i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>) <span class=\"k\">ELSE</span> <span class=\"n\">0</span> <span class=\"k\">END</span>), <span class=\"n\">2</span>) <span class=\"k\">AS</span> q4\n<span class=\"k\">FROM</span> orders o\n<span class=\"k\">JOIN</span> order_items i <span class=\"k\">ON</span> i.order_id = o.order_id\n<span class=\"k\">JOIN</span> products p <span class=\"k\">ON</span> p.product_id = i.product_id\n<span class=\"k\">WHERE</span> o.status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>, <span class=\"s\">'shipped'</span>)\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> p.category\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> p.category;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">category</th><th class=\"r\">q1</th><th class=\"r\">q2</th><th class=\"r\">q3</th><th class=\"r\">q4</th></tr></thead><tbody><tr><td class=\"\">Beauty</td><td class=\"r\">184.35</td><td class=\"r\">179.17</td><td class=\"r\">62.36</td><td class=\"r\">180.99</td></tr><tr><td class=\"\">Books</td><td class=\"r\">196.9</td><td class=\"r\">473.9</td><td class=\"r\">136.8</td><td class=\"r\">230.2</td></tr><tr><td class=\"\">Electronics</td><td class=\"r\">678.24</td><td class=\"r\">980.07</td><td class=\"r\">1002.72</td><td class=\"r\">1880.02</td></tr><tr><td class=\"\">Fitness</td><td class=\"r\">320.7</td><td class=\"r\">897.85</td><td class=\"r\">1028.75</td><td class=\"r\">1227.65</td></tr><tr><td class=\"\">Home</td><td class=\"r\">601.6</td><td class=\"r\">1176.66</td><td class=\"r\">1695.67</td><td class=\"r\">564.97</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X28",
    "topic": "S22",
    "diff": "Easy",
    "title": "Price rise with verification",
    "phase": "P4 Changing data and integrity",
    "prompt": "Increase the price of all Home products by 3 percent (rounded to two decimals) and show the new prices.",
    "hint": "Preview with SELECT, then UPDATE with the same WHERE.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">UPDATE</span> products <span class=\"k\">SET</span> price = <span class=\"f\">ROUND</span>(price * <span class=\"n\">1.03</span>, <span class=\"n\">2</span>) <span class=\"k\">WHERE</span> category = <span class=\"s\">'Home'</span>;\n<span class=\"k\">SELECT</span> product_name, price <span class=\"k\">FROM</span> products <span class=\"k\">WHERE</span> category = <span class=\"s\">'Home'</span> <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> product_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 4 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">product_name</th><th class=\"r\">price</th></tr></thead><tbody><tr><td class=\"\">Smart LED Bulb 4-Pack</td><td class=\"r\">30.89</td></tr><tr><td class=\"\">Coffee Maker</td><td class=\"r\">92.6</td></tr><tr><td class=\"\">Air Purifier</td><td class=\"r\">153.47</td></tr><tr><td class=\"\">Standing Desk Mat</td><td class=\"r\">46.35</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X29",
    "topic": "S22",
    "diff": "Medium",
    "title": "Remove lines of cancelled orders",
    "phase": "P4 Changing data and integrity",
    "prompt": "Delete the order lines that belong to cancelled orders and report how many order lines remain.",
    "hint": "DELETE ... WHERE order_id IN (SELECT ...).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">DELETE</span> <span class=\"k\">FROM</span> order_items <span class=\"k\">WHERE</span> order_id <span class=\"k\">IN</span> (<span class=\"k\">SELECT</span> order_id <span class=\"k\">FROM</span> orders <span class=\"k\">WHERE</span> status = <span class=\"s\">'cancelled'</span>);\n<span class=\"k\">SELECT</span> <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> remaining_order_lines <span class=\"k\">FROM</span> order_items;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">remaining_order_lines</th></tr></thead><tbody><tr><td class=\"r\">155</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X30",
    "topic": "S23",
    "diff": "Medium",
    "title": "Reviews table",
    "phase": "P4 Changing data and integrity",
    "prompt": "Create a reviews table with a rating that must be 1 to 5 and a foreign key to products, then insert one valid review and show the table.",
    "hint": "CHECK (rating BETWEEN 1 AND 5).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> reviews (\n  review_id <span class=\"k\">INTEGER</span> <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span>,\n  product_id <span class=\"k\">INTEGER</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">REFERENCES</span> products(product_id),\n  rating <span class=\"k\">INTEGER</span> <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">CHECK</span> (rating <span class=\"k\">BETWEEN</span> <span class=\"n\">1</span> <span class=\"k\">AND</span> <span class=\"n\">5</span>),\n  comment <span class=\"k\">VARCHAR</span>(<span class=\"n\">200</span>)\n);\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> reviews (product_id, rating, comment) <span class=\"k\">VALUES</span> (<span class=\"n\">4</span>, <span class=\"n\">5</span>, <span class=\"s\">'Great sound'</span>);\n<span class=\"k\">SELECT</span> * <span class=\"k\">FROM</span> reviews;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">review_id</th><th class=\"r\">product_id</th><th class=\"r\">rating</th><th class=\"\">comment</th></tr></thead><tbody><tr><td class=\"r\">1</td><td class=\"r\">4</td><td class=\"r\">5</td><td class=\"\">Great sound</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X31",
    "topic": "S24",
    "diff": "Medium",
    "title": "Prove a CHECK works",
    "phase": "P4 Changing data and integrity",
    "prompt": "Create a small table that forbids negative salaries and show that inserting a negative salary fails.",
    "hint": "The error message is the evidence.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">TABLE</span> pay (employee_id <span class=\"k\">INTEGER</span> <span class=\"k\">PRIMARY</span> <span class=\"k\">KEY</span>, salary <span class=\"k\">DECIMAL</span>(<span class=\"n\">10</span>,<span class=\"n\">2</span>) <span class=\"k\">NOT</span> <span class=\"k\">NULL</span> <span class=\"k\">CHECK</span> (salary &gt;= <span class=\"n\">0</span>));\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> pay <span class=\"k\">VALUES</span> (<span class=\"n\">1</span>, -<span class=\"n\">100</span>);</code></pre></figure>\n",
      "<div class=\"res err\"><div class=\"rh\">Error</div><p>CHECK constraint failed: salary &gt;= 0</p></div>"
    ].join("")
  },
  {
    "id": "X32",
    "topic": "S25",
    "diff": "Medium",
    "title": "Cancel and restock, then roll back",
    "phase": "P4 Changing data and integrity",
    "prompt": "Inside a transaction, cancel order 5, add its quantities back to stock, show the new stock levels and then roll everything back.",
    "hint": "Use BEGIN ... ROLLBACK and check the data afterwards.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">BEGIN</span>;\n<span class=\"k\">UPDATE</span> orders <span class=\"k\">SET</span> status = <span class=\"s\">'cancelled'</span> <span class=\"k\">WHERE</span> order_id = <span class=\"n\">5</span>;\n<span class=\"k\">UPDATE</span> products <span class=\"k\">SET</span> stock = stock + (<span class=\"k\">SELECT</span> <span class=\"f\">COALESCE</span>(<span class=\"k\">SUM</span>(quantity), <span class=\"n\">0</span>) <span class=\"k\">FROM</span> order_items <span class=\"k\">WHERE</span> order_id = <span class=\"n\">5</span> <span class=\"k\">AND</span> product_id = products.product_id);\n<span class=\"k\">ROLLBACK</span>;\n<span class=\"k\">SELECT</span> status <span class=\"k\">FROM</span> orders <span class=\"k\">WHERE</span> order_id = <span class=\"n\">5</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"\">status</th></tr></thead><tbody><tr><td class=\"\">cancelled</td></tr></tbody></table></div></div>"
    ].join("")
  }
);
