D.exercises.push(
  {
    "id": "X41",
    "topic": "S32",
    "diff": "Hard",
    "title": "Concentration of revenue",
    "phase": "P6 Real-world and career",
    "prompt": "Find the share of net revenue that comes from the five best-selling products by revenue.",
    "hint": "Rank products by revenue and divide the top five's sum by the total.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">WITH</span> rev <span class=\"k\">AS</span> (\n  <span class=\"k\">SELECT</span> i.product_id, <span class=\"k\">SUM</span>(i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>)) <span class=\"k\">AS</span> r\n  <span class=\"k\">FROM</span> order_items i <span class=\"k\">JOIN</span> orders o <span class=\"k\">ON</span> o.order_id = i.order_id\n  <span class=\"k\">WHERE</span> o.status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>, <span class=\"s\">'shipped'</span>)\n  <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> i.product_id\n)\n<span class=\"k\">SELECT</span> <span class=\"f\">ROUND</span>(<span class=\"n\">100.0</span> * (<span class=\"k\">SELECT</span> <span class=\"k\">SUM</span>(r) <span class=\"k\">FROM</span> (<span class=\"k\">SELECT</span> r <span class=\"k\">FROM</span> rev <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> r <span class=\"k\">DESC</span> <span class=\"k\">LIMIT</span> <span class=\"n\">5</span>)) / (<span class=\"k\">SELECT</span> <span class=\"k\">SUM</span>(r) <span class=\"k\">FROM</span> rev), <span class=\"n\">1</span>) <span class=\"k\">AS</span> top5_share_pct;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">top5_share_pct</th></tr></thead><tbody><tr><td class=\"r\">74.5</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X42",
    "topic": "S33",
    "diff": "Easy",
    "title": "View without salary",
    "phase": "P6 Real-world and career",
    "prompt": "Create a view that exposes employee names, department and job title but hides salary, and query it.",
    "hint": "Leave salary out of the view's SELECT list.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">CREATE</span> <span class=\"k\">VIEW</span> v_staff_directory <span class=\"k\">AS</span>\n<span class=\"k\">SELECT</span> first_name, last_name, department_id, job_title <span class=\"k\">FROM</span> employees;\n<span class=\"k\">SELECT</span> * <span class=\"k\">FROM</span> v_staff_directory <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> last_name <span class=\"k\">LIMIT</span> <span class=\"n\">5</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">first_name</th><th class=\"\">last_name</th><th class=\"r\">department_id</th><th class=\"\">job_title</th></tr></thead><tbody><tr><td class=\"\">Omar</td><td class=\"\">Ali</td><td class=\"r\">6</td><td class=\"\">Support Agent</td></tr><tr><td class=\"\">Jorge</td><td class=\"\">Alves</td><td class=\"r\">3</td><td class=\"\">Engineer</td></tr><tr><td class=\"\">Rahul</td><td class=\"\">Bose</td><td class=\"r\">4</td><td class=\"\">HR Director</td></tr><tr><td class=\"\">Ivy</td><td class=\"\">Chen</td><td class=\"r\">3</td><td class=\"\">Engineer</td></tr><tr><td class=\"\">Nina</td><td class=\"\">Das</td><td class=\"r\">6</td><td class=\"\">Support Lead</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X43",
    "topic": "S34",
    "diff": "Easy",
    "title": "Same query, other dialect",
    "phase": "P6 Real-world and career",
    "prompt": "Write the query \"three cheapest products\" for SQL Server and for Oracle or Db2. (The reference answer is below; the SQLite version is run for comparison.)",
    "hint": "SQL Server uses TOP; Oracle and Db2 use FETCH FIRST.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> product_name, price <span class=\"k\">FROM</span> products <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> price, product_id <span class=\"k\">LIMIT</span> <span class=\"n\">3</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 3 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">product_name</th><th class=\"r\">price</th></tr></thead><tbody><tr><td class=\"\">Project Planner</td><td class=\"r\">12</td></tr><tr><td class=\"\">Resistance Bands</td><td class=\"r\">14.5</td></tr><tr><td class=\"\">Sunscreen SPF 50</td><td class=\"r\">15.99</td></tr></tbody></table></div></div>\n",
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\">-- SQL Server</span>\n<span class=\"k\">SELECT</span> TOP <span class=\"n\">3</span> product_name, price <span class=\"k\">FROM</span> products <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> price, product_id;\n<span class=\"c\">-- Oracle, Db2, standard SQL</span>\n<span class=\"k\">SELECT</span> product_name, price <span class=\"k\">FROM</span> products <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> price, product_id <span class=\"k\">FETCH</span> <span class=\"k\">FIRST</span> <span class=\"n\">3</span> <span class=\"k\">ROWS</span> <span class=\"k\">ONLY</span>;</code></pre></figure>"
    ].join("")
  },
  {
    "id": "X44",
    "topic": "S35",
    "diff": "Hard",
    "title": "Second highest salary per department",
    "phase": "P6 Real-world and career",
    "prompt": "Show the second highest distinct salary in each department that has at least two different salaries.",
    "hint": "DENSE_RANK partitioned by department, keep rank 2.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> department_id, salary <span class=\"k\">AS</span> second_highest_salary\n<span class=\"k\">FROM</span> (<span class=\"k\">SELECT</span> <span class=\"k\">DISTINCT</span> department_id, salary,\n             <span class=\"f\">DENSE_RANK</span>() <span class=\"k\">OVER</span> (<span class=\"k\">PARTITION</span> <span class=\"k\">BY</span> department_id <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> salary <span class=\"k\">DESC</span>) <span class=\"k\">AS</span> r\n      <span class=\"k\">FROM</span> employees)\n<span class=\"k\">WHERE</span> r = <span class=\"n\">2</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> department_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">department_id</th><th class=\"r\">second_highest_salary</th></tr></thead><tbody><tr><td class=\"r\">2</td><td class=\"r\">95000</td></tr><tr><td class=\"r\">3</td><td class=\"r\">140000</td></tr><tr><td class=\"r\">4</td><td class=\"r\">68000</td></tr><tr><td class=\"r\">5</td><td class=\"r\">85000</td></tr><tr><td class=\"r\">6</td><td class=\"r\">72000</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X45",
    "topic": "S35",
    "diff": "Hard",
    "title": "Customers who bought every category",
    "phase": "P6 Real-world and career",
    "prompt": "List customers who have ordered products from every category in the catalogue.",
    "hint": "HAVING COUNT(DISTINCT category) = total number of categories.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> o.customer_id\n<span class=\"k\">FROM</span> orders o\n<span class=\"k\">JOIN</span> order_items i <span class=\"k\">ON</span> i.order_id = o.order_id\n<span class=\"k\">JOIN</span> products p <span class=\"k\">ON</span> p.product_id = i.product_id\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> o.customer_id\n<span class=\"k\">HAVING</span> <span class=\"k\">COUNT</span>(<span class=\"k\">DISTINCT</span> p.category) = (<span class=\"k\">SELECT</span> <span class=\"k\">COUNT</span>(<span class=\"k\">DISTINCT</span> category) <span class=\"k\">FROM</span> products)\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> o.customer_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">customer_id</th></tr></thead><tbody><tr><td class=\"r\">1</td></tr><tr><td class=\"r\">3</td></tr><tr><td class=\"r\">5</td></tr><tr><td class=\"r\">6</td></tr><tr><td class=\"r\">7</td></tr><tr><td class=\"r\">9</td></tr><tr><td class=\"r\">14</td></tr><tr><td class=\"r\">15</td></tr></tbody></table></div></div>"
    ].join("")
  }
);
