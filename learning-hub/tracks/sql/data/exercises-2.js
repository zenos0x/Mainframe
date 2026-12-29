D.exercises.push(
  {
    "id": "X09",
    "topic": "S07",
    "diff": "Medium",
    "title": "Long-serving staff",
    "phase": "P1 Querying core",
    "prompt": "List employees who had at least 5 years of service on 31 December 2025, with their years of service.",
    "hint": "(julianday('2025-12-31') - julianday(hire_date)) / 365.25.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> first_name, last_name, hire_date,\n       <span class=\"f\">ROUND</span>((<span class=\"f\">julianday</span>(<span class=\"s\">'2025-12-31'</span>) - <span class=\"f\">julianday</span>(hire_date)) / <span class=\"n\">365.25</span>, <span class=\"n\">1</span>) <span class=\"k\">AS</span> years\n<span class=\"k\">FROM</span> employees\n<span class=\"k\">WHERE</span> (<span class=\"f\">julianday</span>(<span class=\"s\">'2025-12-31'</span>) - <span class=\"f\">julianday</span>(hire_date)) / <span class=\"n\">365.25</span> &gt;= <span class=\"n\">5</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> years <span class=\"k\">DESC</span>\n<span class=\"k\">LIMIT</span> <span class=\"n\">8</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">first_name</th><th class=\"\">last_name</th><th class=\"\">hire_date</th><th class=\"r\">years</th></tr></thead><tbody><tr><td class=\"\">Priya</td><td class=\"\">Shah</td><td class=\"\">2018-01-10</td><td class=\"r\">8</td></tr><tr><td class=\"\">Neha</td><td class=\"\">Gupta</td><td class=\"\">2018-03-15</td><td class=\"r\">7.8</td></tr><tr><td class=\"\">Arjun</td><td class=\"\">Mehta</td><td class=\"\">2018-06-01</td><td class=\"r\">7.6</td></tr><tr><td class=\"\">Sunita</td><td class=\"\">Rao</td><td class=\"\">2018-09-03</td><td class=\"r\">7.3</td></tr><tr><td class=\"\">Rahul</td><td class=\"\">Bose</td><td class=\"\">2019-02-11</td><td class=\"r\">6.9</td></tr><tr><td class=\"\">Grace</td><td class=\"\">Lee</td><td class=\"\">2019-04-19</td><td class=\"r\">6.7</td></tr><tr><td class=\"\">Karan</td><td class=\"\">Joshi</td><td class=\"\">2019-07-22</td><td class=\"r\">6.4</td></tr><tr><td class=\"\">Meera</td><td class=\"\">Pillai</td><td class=\"\">2019-10-01</td><td class=\"r\">6.3</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X10",
    "topic": "S08",
    "diff": "Medium",
    "title": "Weekend versus weekday",
    "phase": "P1 Querying core",
    "prompt": "Count orders placed on weekends versus weekdays.",
    "hint": "strftime('%w', date) is 0 for Sunday and 6 for Saturday.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"k\">CASE</span> <span class=\"k\">WHEN</span> <span class=\"f\">strftime</span>(<span class=\"s\">'%w'</span>, order_date) <span class=\"k\">IN</span> (<span class=\"s\">'0'</span>, <span class=\"s\">'6'</span>) <span class=\"k\">THEN</span> <span class=\"s\">'Weekend'</span> <span class=\"k\">ELSE</span> <span class=\"s\">'Weekday'</span> <span class=\"k\">END</span> <span class=\"k\">AS</span> day_type,\n       <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> orders\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> day_type\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> day_type;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 2 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">day_type</th><th class=\"r\">orders</th></tr></thead><tbody><tr><td class=\"\">Weekday</td><td class=\"r\">56</td></tr><tr><td class=\"\">Weekend</td><td class=\"r\">22</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X11",
    "topic": "S09",
    "diff": "Easy",
    "title": "Units and discount",
    "phase": "P1 Querying core",
    "prompt": "Find the total number of units sold across all order lines and the average discount percentage.",
    "hint": "SUM(quantity) and AVG(discount_pct).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"k\">SUM</span>(quantity) <span class=\"k\">AS</span> total_units, <span class=\"f\">ROUND</span>(<span class=\"k\">AVG</span>(discount_pct), <span class=\"n\">2</span>) <span class=\"k\">AS</span> avg_discount_pct\n<span class=\"k\">FROM</span> order_items;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">total_units</th><th class=\"r\">avg_discount_pct</th></tr></thead><tbody><tr><td class=\"r\">268</td><td class=\"r\">2.43</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X12",
    "topic": "S10",
    "diff": "Medium",
    "title": "Busy channel and status combinations",
    "phase": "P1 Querying core",
    "prompt": "Count orders for each channel and status combination and keep only combinations with at least four orders.",
    "hint": "GROUP BY both columns, then HAVING COUNT(*) >= 4.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> channel, status, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> orders\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> channel, status\n<span class=\"k\">HAVING</span> <span class=\"k\">COUNT</span>(*) &gt;= <span class=\"n\">4</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> orders <span class=\"k\">DESC</span>, channel, status;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 6 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">channel</th><th class=\"\">status</th><th class=\"r\">orders</th></tr></thead><tbody><tr><td class=\"\">web</td><td class=\"\">delivered</td><td class=\"r\">35</td></tr><tr><td class=\"\">mobile</td><td class=\"\">delivered</td><td class=\"r\">16</td></tr><tr><td class=\"\">phone</td><td class=\"\">delivered</td><td class=\"r\">5</td></tr><tr><td class=\"\">web</td><td class=\"\">cancelled</td><td class=\"r\">4</td></tr><tr><td class=\"\">web</td><td class=\"\">returned</td><td class=\"r\">4</td></tr><tr><td class=\"\">web</td><td class=\"\">shipped</td><td class=\"r\">4</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X13",
    "topic": "S11",
    "diff": "Medium",
    "title": "Orphan check",
    "phase": "P2 Combining data",
    "prompt": "Check that no transaction refers to an account that does not exist (the result should be zero rows).",
    "hint": "LEFT JOIN accounts and look for NULL.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> t.txn_id\n<span class=\"k\">FROM</span> transactions t\n<span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> accounts a <span class=\"k\">ON</span> a.account_id = t.account_id\n<span class=\"k\">WHERE</span> a.account_id <span class=\"k\">IS</span> <span class=\"k\">NULL</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 0 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">txn_id</th></tr></thead><tbody></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X14",
    "topic": "S12",
    "diff": "Easy",
    "title": "Delivered orders with names",
    "phase": "P2 Combining data",
    "prompt": "List the ten most recent delivered orders with the customer's full name and city.",
    "hint": "JOIN customers on customer_id.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> o.order_id, o.order_date, c.first_name || <span class=\"s\">' '</span> || c.last_name <span class=\"k\">AS</span> customer, c.city\n<span class=\"k\">FROM</span> orders o\n<span class=\"k\">JOIN</span> customers c <span class=\"k\">ON</span> c.customer_id = o.customer_id\n<span class=\"k\">WHERE</span> o.status = <span class=\"s\">'delivered'</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> o.order_date <span class=\"k\">DESC</span>, o.order_id <span class=\"k\">DESC</span>\n<span class=\"k\">LIMIT</span> <span class=\"n\">10</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 10 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">order_id</th><th class=\"\">order_date</th><th class=\"\">customer</th><th class=\"\">city</th></tr></thead><tbody><tr><td class=\"r\">78</td><td class=\"\">2025-12-20</td><td class=\"\">Farhan Sheikh</td><td class=\"\">Kolkata</td></tr><tr><td class=\"r\">77</td><td class=\"\">2025-12-18</td><td class=\"\">Esha Kapoor</td><td class=\"\">Hyderabad</td></tr><tr><td class=\"r\">72</td><td class=\"\">2025-11-20</td><td class=\"\">Tina Wong</td><td class=\"\">Sydney</td></tr><tr><td class=\"r\">71</td><td class=\"\">2025-11-18</td><td class=\"\">Maya Singh</td><td class=\"\">London</td></tr><tr><td class=\"r\">70</td><td class=\"\">2025-11-18</td><td class=\"\">Kate Morgan</td><td class=\"\">London</td></tr><tr><td class=\"r\">69</td><td class=\"\">2025-11-14</td><td class=\"\">Chitra Iyer</td><td class=\"\">Delhi</td></tr><tr><td class=\"r\">68</td><td class=\"\">2025-11-14</td><td class=\"\">Asha Rao</td><td class=\"\">Bengaluru</td></tr><tr><td class=\"r\">67</td><td class=\"\">2025-11-04</td><td class=\"\">Maya Singh</td><td class=\"\">London</td></tr><tr><td class=\"r\">66</td><td class=\"\">2025-11-03</td><td class=\"\">Rita Tan</td><td class=\"\">Singapore</td></tr><tr><td class=\"r\">65</td><td class=\"\">2025-10-31</td><td class=\"\">Noah Davis</td><td class=\"\">New York</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X15",
    "topic": "S13",
    "diff": "Easy",
    "title": "Empty departments",
    "phase": "P2 Combining data",
    "prompt": "Find departments that have no employees.",
    "hint": "LEFT JOIN employees and keep the NULL matches.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> d.department_id, d.department_name\n<span class=\"k\">FROM</span> departments d\n<span class=\"k\">LEFT</span> <span class=\"k\">JOIN</span> employees e <span class=\"k\">ON</span> e.department_id = d.department_id\n<span class=\"k\">WHERE</span> e.employee_id <span class=\"k\">IS</span> <span class=\"k\">NULL</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">department_id</th><th class=\"\">department_name</th></tr></thead><tbody><tr><td class=\"r\">7</td><td class=\"\">Legal</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X16",
    "topic": "S13",
    "diff": "Easy",
    "title": "Top of the hierarchy",
    "phase": "P2 Combining data",
    "prompt": "List the employees who have no manager.",
    "hint": "manager_id IS NULL.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> employee_id, first_name, last_name, job_title\n<span class=\"k\">FROM</span> employees\n<span class=\"k\">WHERE</span> manager_id <span class=\"k\">IS</span> <span class=\"k\">NULL</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 1 row</div><div class=\"tw\"><table><thead><tr><th class=\"r\">employee_id</th><th class=\"\">first_name</th><th class=\"\">last_name</th><th class=\"\">job_title</th></tr></thead><tbody><tr><td class=\"r\">1</td><td class=\"\">Priya</td><td class=\"\">Shah</td><td class=\"\">CEO</td></tr></tbody></table></div></div>"
    ].join("")
  }
);
