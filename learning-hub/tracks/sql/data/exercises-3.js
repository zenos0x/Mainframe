D.exercises.push(
  {
    "id": "X17",
    "topic": "S14",
    "diff": "Hard",
    "title": "Same title, same department",
    "phase": "P2 Combining data",
    "prompt": "List pairs of employees who work in the same department and have the same job title, showing each pair only once.",
    "hint": "Self join with a.employee_id < b.employee_id.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> a.first_name <span class=\"k\">AS</span> employee_a, b.first_name <span class=\"k\">AS</span> employee_b, a.job_title, a.department_id\n<span class=\"k\">FROM</span> employees a\n<span class=\"k\">JOIN</span> employees b <span class=\"k\">ON</span> b.department_id = a.department_id\n                <span class=\"k\">AND</span> b.job_title = a.job_title\n                <span class=\"k\">AND</span> a.employee_id &lt; b.employee_id\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> a.department_id, a.employee_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">employee_a</th><th class=\"\">employee_b</th><th class=\"\">job_title</th><th class=\"r\">department_id</th></tr></thead><tbody><tr><td class=\"\">Dan</td><td class=\"\">Elena</td><td class=\"\">Sales Rep</td><td class=\"r\">2</td></tr><tr><td class=\"\">Dan</td><td class=\"\">Faisal</td><td class=\"\">Sales Rep</td><td class=\"r\">2</td></tr><tr><td class=\"\">Elena</td><td class=\"\">Faisal</td><td class=\"\">Sales Rep</td><td class=\"r\">2</td></tr><tr><td class=\"\">Ivy</td><td class=\"\">Jorge</td><td class=\"\">Engineer</td><td class=\"r\">3</td></tr><tr><td class=\"\">Omar</td><td class=\"\">Pia</td><td class=\"\">Support Agent</td><td class=\"r\">6</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X18",
    "topic": "S15",
    "diff": "Medium",
    "title": "Unsold categories",
    "phase": "P2 Combining data",
    "prompt": "List product categories that appear in the products table but never in a delivered order.",
    "hint": "SELECT category FROM products EXCEPT a joined query of delivered sales.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> category <span class=\"k\">FROM</span> products\n<span class=\"k\">EXCEPT</span>\n<span class=\"k\">SELECT</span> p.category\n<span class=\"k\">FROM</span> order_items i\n<span class=\"k\">JOIN</span> products p <span class=\"k\">ON</span> p.product_id = i.product_id\n<span class=\"k\">JOIN</span> orders o <span class=\"k\">ON</span> o.order_id = i.order_id\n<span class=\"k\">WHERE</span> o.status = <span class=\"s\">'delivered'</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> category;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 0 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">category</th></tr></thead><tbody></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X19",
    "topic": "S16",
    "diff": "Medium",
    "title": "Above-average customers",
    "phase": "P2 Combining data",
    "prompt": "Find customers who placed more orders than the average number of orders per customer who has ordered.",
    "hint": "Use a derived table of counts and compare to its average.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> customer_id, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> orders\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> customer_id\n<span class=\"k\">HAVING</span> <span class=\"k\">COUNT</span>(*) &gt; (<span class=\"k\">SELECT</span> <span class=\"k\">AVG</span>(n) <span class=\"k\">FROM</span> (<span class=\"k\">SELECT</span> <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> n <span class=\"k\">FROM</span> orders <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> customer_id))\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> orders <span class=\"k\">DESC</span>, customer_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 7 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">customer_id</th><th class=\"r\">orders</th></tr></thead><tbody><tr><td class=\"r\">3</td><td class=\"r\">10</td></tr><tr><td class=\"r\">14</td><td class=\"r\">9</td></tr><tr><td class=\"r\">13</td><td class=\"r\">7</td></tr><tr><td class=\"r\">1</td><td class=\"r\">6</td></tr><tr><td class=\"r\">6</td><td class=\"r\">6</td></tr><tr><td class=\"r\">2</td><td class=\"r\">5</td></tr><tr><td class=\"r\">5</td><td class=\"r\">5</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X20",
    "topic": "S17",
    "diff": "Hard",
    "title": "Depth of the org chart",
    "phase": "P2 Combining data",
    "prompt": "Use a recursive CTE to find the number of management levels below the CEO (the maximum depth).",
    "hint": "Anchor on manager_id IS NULL and add 1 per level.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">WITH</span> <span class=\"k\">RECURSIVE</span> chain <span class=\"k\">AS</span> (\n  <span class=\"k\">SELECT</span> employee_id, <span class=\"n\">0</span> <span class=\"k\">AS</span> depth <span class=\"k\">FROM</span> employees <span class=\"k\">WHERE</span> manager_id <span class=\"k\">IS</span> <span class=\"k\">NULL</span>\n  <span class=\"k\">UNION</span> <span class=\"k\">ALL</span>\n  <span class=\"k\">SELECT</span> e.employee_id, c.depth + <span class=\"n\">1</span> <span class=\"k\">FROM</span> employees e <span class=\"k\">JOIN</span> chain c <span class=\"k\">ON</span> e.manager_id = c.employee_id\n)\n<span class=\"k\">SELECT</span> <span class=\"k\">MAX</span>(depth) <span class=\"k\">AS</span> levels_below_ceo <span class=\"k\">FROM</span> chain;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">levels_below_ceo</th></tr></thead><tbody><tr><td class=\"r\">3</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X21",
    "topic": "S18",
    "diff": "Medium",
    "title": "Top earner per department",
    "phase": "P3 Analytics",
    "prompt": "Show the highest-paid employee in each department.",
    "hint": "ROW_NUMBER partitioned by department, then keep rn = 1.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> department_id, first_name, job_title, salary\n<span class=\"k\">FROM</span> (<span class=\"k\">SELECT</span> *, <span class=\"f\">ROW_NUMBER</span>() <span class=\"k\">OVER</span> (<span class=\"k\">PARTITION</span> <span class=\"k\">BY</span> department_id <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> salary <span class=\"k\">DESC</span>) <span class=\"k\">AS</span> rn <span class=\"k\">FROM</span> employees)\n<span class=\"k\">WHERE</span> rn = <span class=\"n\">1</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> department_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 6 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">department_id</th><th class=\"\">first_name</th><th class=\"\">job_title</th><th class=\"r\">salary</th></tr></thead><tbody><tr><td class=\"r\">1</td><td class=\"\">Priya</td><td class=\"\">CEO</td><td class=\"r\">250000</td></tr><tr><td class=\"r\">2</td><td class=\"\">Arjun</td><td class=\"\">VP Sales</td><td class=\"r\">160000</td></tr><tr><td class=\"r\">3</td><td class=\"\">Neha</td><td class=\"\">VP Engineering</td><td class=\"r\">175000</td></tr><tr><td class=\"r\">4</td><td class=\"\">Rahul</td><td class=\"\">HR Director</td><td class=\"r\">120000</td></tr><tr><td class=\"r\">5</td><td class=\"\">Sunita</td><td class=\"\">CFO</td><td class=\"r\">170000</td></tr><tr><td class=\"r\">6</td><td class=\"\">Karan</td><td class=\"\">Support Director</td><td class=\"r\">110000</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X22",
    "topic": "S18",
    "diff": "Medium",
    "title": "Newest hire per department",
    "phase": "P3 Analytics",
    "prompt": "Show the most recently hired employee in each department.",
    "hint": "Same pattern, ordering by hire_date DESC.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> department_id, first_name, hire_date\n<span class=\"k\">FROM</span> (<span class=\"k\">SELECT</span> *, <span class=\"f\">ROW_NUMBER</span>() <span class=\"k\">OVER</span> (<span class=\"k\">PARTITION</span> <span class=\"k\">BY</span> department_id <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> hire_date <span class=\"k\">DESC</span>) <span class=\"k\">AS</span> rn <span class=\"k\">FROM</span> employees)\n<span class=\"k\">WHERE</span> rn = <span class=\"n\">1</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> department_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 6 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">department_id</th><th class=\"\">first_name</th><th class=\"\">hire_date</th></tr></thead><tbody><tr><td class=\"r\">1</td><td class=\"\">Priya</td><td class=\"\">2018-01-10</td></tr><tr><td class=\"r\">2</td><td class=\"\">Faisal</td><td class=\"\">2022-05-30</td></tr><tr><td class=\"r\">3</td><td class=\"\">Jorge</td><td class=\"\">2023-06-05</td></tr><tr><td class=\"r\">4</td><td class=\"\">Kavya</td><td class=\"\">2021-11-15</td></tr><tr><td class=\"r\">5</td><td class=\"\">Mia</td><td class=\"\">2022-10-03</td></tr><tr><td class=\"r\">6</td><td class=\"\">Pia</td><td class=\"\">2024-01-08</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X23",
    "topic": "S19",
    "diff": "Hard",
    "title": "Change from the previous order",
    "phase": "P3 Analytics",
    "prompt": "For delivered or shipped orders, show each order's total and the difference from the same customer's previous order total.",
    "hint": "Aggregate in a CTE first, then use LAG partitioned by customer.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">WITH</span> totals <span class=\"k\">AS</span> (\n  <span class=\"k\">SELECT</span> o.order_id, o.customer_id, o.order_date,\n         <span class=\"f\">ROUND</span>(<span class=\"k\">SUM</span>(i.quantity * i.unit_price * (<span class=\"n\">1</span> - i.discount_pct / <span class=\"n\">100.0</span>)), <span class=\"n\">2</span>) <span class=\"k\">AS</span> total\n  <span class=\"k\">FROM</span> orders o <span class=\"k\">JOIN</span> order_items i <span class=\"k\">ON</span> i.order_id = o.order_id\n  <span class=\"k\">WHERE</span> o.status <span class=\"k\">IN</span> (<span class=\"s\">'delivered'</span>, <span class=\"s\">'shipped'</span>)\n  <span class=\"k\">GROUP</span> <span class=\"k\">BY</span> o.order_id, o.customer_id, o.order_date\n)\n<span class=\"k\">SELECT</span> customer_id, order_id, order_date, total,\n       <span class=\"f\">ROUND</span>(total - <span class=\"f\">LAG</span>(total) <span class=\"k\">OVER</span> (<span class=\"k\">PARTITION</span> <span class=\"k\">BY</span> customer_id <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> order_date, order_id), <span class=\"n\">2</span>) <span class=\"k\">AS</span> change_vs_previous\n<span class=\"k\">FROM</span> totals\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> customer_id, order_date, order_id\n<span class=\"k\">LIMIT</span> <span class=\"n\">8</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">customer_id</th><th class=\"r\">order_id</th><th class=\"\">order_date</th><th class=\"r\">total</th><th class=\"r\">change_vs_previous</th></tr></thead><tbody><tr><td class=\"r\">1</td><td class=\"r\">26</td><td class=\"\">2025-05-01</td><td class=\"r\">27.19</td><td class=\"r\"><span class=\"nl\">NULL</span></td></tr><tr><td class=\"r\">1</td><td class=\"r\">68</td><td class=\"\">2025-11-14</td><td class=\"r\">357</td><td class=\"r\">329.81</td></tr><tr><td class=\"r\">1</td><td class=\"r\">74</td><td class=\"\">2025-12-08</td><td class=\"r\">84.99</td><td class=\"r\">-272.01</td></tr><tr><td class=\"r\">2</td><td class=\"r\">35</td><td class=\"\">2025-06-01</td><td class=\"r\">190.1</td><td class=\"r\"><span class=\"nl\">NULL</span></td></tr><tr><td class=\"r\">2</td><td class=\"r\">38</td><td class=\"\">2025-06-30</td><td class=\"r\">10.8</td><td class=\"r\">-179.3</td></tr><tr><td class=\"r\">2</td><td class=\"r\">60</td><td class=\"\">2025-10-11</td><td class=\"r\">37.99</td><td class=\"r\">27.19</td></tr><tr><td class=\"r\">2</td><td class=\"r\">63</td><td class=\"\">2025-10-17</td><td class=\"r\">44.98</td><td class=\"r\">6.99</td></tr><tr><td class=\"r\">2</td><td class=\"r\">64</td><td class=\"\">2025-10-30</td><td class=\"r\">27.5</td><td class=\"r\">-17.48</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X24",
    "topic": "S19",
    "diff": "Medium",
    "title": "Account running balance",
    "phase": "P3 Analytics",
    "prompt": "Produce a statement for account 3 with a running balance.",
    "hint": "SUM(amount) OVER (ORDER BY txn_date, txn_id).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> txn_date, txn_type, amount,\n       <span class=\"k\">SUM</span>(amount) <span class=\"k\">OVER</span> (<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> txn_date, txn_id) <span class=\"k\">AS</span> balance\n<span class=\"k\">FROM</span> transactions\n<span class=\"k\">WHERE</span> account_id = <span class=\"n\">3</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> txn_date, txn_id;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 7 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">txn_date</th><th class=\"\">txn_type</th><th class=\"r\">amount</th><th class=\"r\">balance</th></tr></thead><tbody><tr><td class=\"\">2025-03-27</td><td class=\"\">deposit</td><td class=\"r\">1500</td><td class=\"r\">1500</td></tr><tr><td class=\"\">2025-05-29</td><td class=\"\">fee</td><td class=\"r\">-5</td><td class=\"r\">1495</td></tr><tr><td class=\"\">2025-06-04</td><td class=\"\">withdrawal</td><td class=\"r\">-250</td><td class=\"r\">1245</td></tr><tr><td class=\"\">2025-10-13</td><td class=\"\">withdrawal</td><td class=\"r\">-120</td><td class=\"r\">1125</td></tr><tr><td class=\"\">2025-11-01</td><td class=\"\">fee</td><td class=\"r\">-10</td><td class=\"r\">1115</td></tr><tr><td class=\"\">2025-11-12</td><td class=\"\">transfer_out</td><td class=\"r\">-400</td><td class=\"r\">715</td></tr><tr><td class=\"\">2025-12-06</td><td class=\"\">withdrawal</td><td class=\"r\">-120</td><td class=\"r\">595</td></tr></tbody></table></div></div>"
    ].join("")
  }
);
