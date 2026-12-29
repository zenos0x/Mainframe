D.exercises.push(
  {
    "id": "X01",
    "topic": "S01",
    "diff": "Easy",
    "title": "Customers per country",
    "phase": "P0 Foundations",
    "prompt": "Show how many customers live in each country, largest group first (ties by country name).",
    "hint": "GROUP BY country and ORDER BY the count.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> country, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> customers\n<span class=\"k\">FROM</span> customers\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> country\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> customers <span class=\"k\">DESC</span>, country;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">country</th><th class=\"r\">customers</th></tr></thead><tbody><tr><td class=\"\">India</td><td class=\"r\">10</td></tr><tr><td class=\"\">USA</td><td class=\"r\">4</td></tr><tr><td class=\"\">UK</td><td class=\"r\">3</td></tr><tr><td class=\"\">Australia</td><td class=\"r\">2</td></tr><tr><td class=\"\">Singapore</td><td class=\"r\">2</td></tr><tr><td class=\"\">Canada</td><td class=\"r\">1</td></tr><tr><td class=\"\">Germany</td><td class=\"r\">1</td></tr><tr><td class=\"\">UAE</td><td class=\"r\">1</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X02",
    "topic": "S03",
    "diff": "Easy",
    "title": "Price with tax",
    "phase": "P0 Foundations",
    "prompt": "List the five most expensive products with their price and the price including 18 percent tax, rounded to two decimals.",
    "hint": "Use ROUND(price * 1.18, 2) and ORDER BY price DESC with LIMIT.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> product_name, price, <span class=\"f\">ROUND</span>(price * <span class=\"n\">1.18</span>, <span class=\"n\">2</span>) <span class=\"k\">AS</span> price_with_tax\n<span class=\"k\">FROM</span> products\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> price <span class=\"k\">DESC</span>, product_id\n<span class=\"k\">LIMIT</span> <span class=\"n\">5</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">product_name</th><th class=\"r\">price</th><th class=\"r\">price_with_tax</th></tr></thead><tbody><tr><td class=\"\">Noise-Cancelling Headphones</td><td class=\"r\">199</td><td class=\"r\">234.82</td></tr><tr><td class=\"\">Air Purifier</td><td class=\"r\">149</td><td class=\"r\">175.82</td></tr><tr><td class=\"\">Adjustable Dumbbells</td><td class=\"r\">119</td><td class=\"r\">140.42</td></tr><tr><td class=\"\">Coffee Maker</td><td class=\"r\">89.9</td><td class=\"r\">106.08</td></tr><tr><td class=\"\">Mechanical Keyboard</td><td class=\"r\">79</td><td class=\"r\">93.22</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X03",
    "topic": "S03",
    "diff": "Easy",
    "title": "Customer directory",
    "phase": "P0 Foundations",
    "prompt": "Produce a directory with each customer's full name (first and last together) and location as \"city, country\", sorted by full name.",
    "hint": "Join text with ||.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> first_name || <span class=\"s\">' '</span> || last_name <span class=\"k\">AS</span> full_name,\n       city || <span class=\"s\">', '</span> || country <span class=\"k\">AS</span> location\n<span class=\"k\">FROM</span> customers\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> full_name\n<span class=\"k\">LIMIT</span> <span class=\"n\">8</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">full_name</th><th class=\"\">location</th></tr></thead><tbody><tr><td class=\"\">Asha Rao</td><td class=\"\">Bengaluru, India</td></tr><tr><td class=\"\">Bala Menon</td><td class=\"\">Mumbai, India</td></tr><tr><td class=\"\">Chitra Iyer</td><td class=\"\">Delhi, India</td></tr><tr><td class=\"\">Dev Malhotra</td><td class=\"\">Pune, India</td></tr><tr><td class=\"\">Esha Kapoor</td><td class=\"\">Hyderabad, India</td></tr><tr><td class=\"\">Farhan Sheikh</td><td class=\"\">Kolkata, India</td></tr><tr><td class=\"\">Gita Nair</td><td class=\"\">Bengaluru, India</td></tr><tr><td class=\"\">Hari Prasad</td><td class=\"\">Mumbai, India</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X04",
    "topic": "S04",
    "diff": "Easy",
    "title": "Second-half mobile deliveries",
    "phase": "P1 Querying core",
    "prompt": "Find delivered orders placed through the mobile channel between 1 July and 31 December 2025.",
    "hint": "Combine three conditions with AND and use BETWEEN or >=.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> order_id, customer_id, order_date\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">WHERE</span> status = <span class=\"s\">'delivered'</span> <span class=\"k\">AND</span> channel = <span class=\"s\">'mobile'</span>\n  <span class=\"k\">AND</span> order_date <span class=\"k\">BETWEEN</span> <span class=\"s\">'2025-07-01'</span> <span class=\"k\">AND</span> <span class=\"s\">'2025-12-31'</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> order_date;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">order_id</th><th class=\"r\">customer_id</th><th class=\"\">order_date</th></tr></thead><tbody><tr><td class=\"r\">46</td><td class=\"r\">5</td><td class=\"\">2025-07-16</td></tr><tr><td class=\"r\">47</td><td class=\"r\">13</td><td class=\"\">2025-07-30</td></tr><tr><td class=\"r\">52</td><td class=\"r\">6</td><td class=\"\">2025-08-27</td></tr><tr><td class=\"r\">53</td><td class=\"r\">15</td><td class=\"\">2025-08-28</td></tr><tr><td class=\"r\">68</td><td class=\"r\">1</td><td class=\"\">2025-11-14</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X05",
    "topic": "S04",
    "diff": "Medium",
    "title": "Pattern and exclusion",
    "phase": "P1 Querying core",
    "prompt": "List customers whose email contains the letters \"an\" but who do not live in India.",
    "hint": "LIKE '%an%' and country <> 'India'.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> first_name, last_name, email, country\n<span class=\"k\">FROM</span> customers\n<span class=\"k\">WHERE</span> email <span class=\"k\">LIKE</span> <span class=\"s\">'%an%'</span> <span class=\"k\">AND</span> country &lt;&gt; <span class=\"s\">'India'</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> last_name;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 3 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">first_name</th><th class=\"\">last_name</th><th class=\"\">email</th><th class=\"\">country</th></tr></thead><tbody><tr><td class=\"\">Will</td><td class=\"\">Evans</td><td class=\"\">will.evans@example.com</td><td class=\"\">Canada</td></tr><tr><td class=\"\">Kate</td><td class=\"\">Morgan</td><td class=\"\">kate.morgan@example.com</td><td class=\"\">UK</td></tr><tr><td class=\"\">Rita</td><td class=\"\">Tan</td><td class=\"\">rita.tan@example.com</td><td class=\"\">Singapore</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X06",
    "topic": "S05",
    "diff": "Easy",
    "title": "Page three of orders",
    "phase": "P1 Querying core",
    "prompt": "Show page 3 of the orders list when each page holds 7 orders, ordered by order_id.",
    "hint": "OFFSET = (page - 1) * page_size.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> order_id, order_date, status\n<span class=\"k\">FROM</span> orders\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> order_id\n<span class=\"k\">LIMIT</span> <span class=\"n\">7</span> <span class=\"k\">OFFSET</span> <span class=\"n\">14</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 7 rows</div><div class=\"tw\"><table><thead><tr><th class=\"r\">order_id</th><th class=\"\">order_date</th><th class=\"\">status</th></tr></thead><tbody><tr><td class=\"r\">15</td><td class=\"\">2025-03-14</td><td class=\"\">delivered</td></tr><tr><td class=\"r\">16</td><td class=\"\">2025-03-21</td><td class=\"\">shipped</td></tr><tr><td class=\"r\">17</td><td class=\"\">2025-03-22</td><td class=\"\">delivered</td></tr><tr><td class=\"r\">18</td><td class=\"\">2025-03-23</td><td class=\"\">delivered</td></tr><tr><td class=\"r\">19</td><td class=\"\">2025-04-03</td><td class=\"\">delivered</td></tr><tr><td class=\"r\">20</td><td class=\"\">2025-04-03</td><td class=\"\">delivered</td></tr><tr><td class=\"r\">21</td><td class=\"\">2025-04-05</td><td class=\"\">delivered</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X07",
    "topic": "S06",
    "diff": "Medium",
    "title": "Missing phones by country",
    "phase": "P1 Querying core",
    "prompt": "For each country, count how many customers have no phone number, keeping only countries where at least one is missing.",
    "hint": "Filter with phone IS NULL, group by country.",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> country, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> without_phone\n<span class=\"k\">FROM</span> customers\n<span class=\"k\">WHERE</span> phone <span class=\"k\">IS</span> <span class=\"k\">NULL</span>\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> country\n<span class=\"k\">HAVING</span> <span class=\"k\">COUNT</span>(*) &gt;= <span class=\"n\">1</span>\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> without_phone <span class=\"k\">DESC</span>, country;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 5 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">country</th><th class=\"r\">without_phone</th></tr></thead><tbody><tr><td class=\"\">India</td><td class=\"r\">3</td></tr><tr><td class=\"\">Australia</td><td class=\"r\">1</td></tr><tr><td class=\"\">UAE</td><td class=\"r\">1</td></tr><tr><td class=\"\">UK</td><td class=\"r\">1</td></tr><tr><td class=\"\">USA</td><td class=\"r\">1</td></tr></tbody></table></div></div>"
    ].join("")
  },
  {
    "id": "X08",
    "topic": "S07",
    "diff": "Easy",
    "title": "Signups per month",
    "phase": "P1 Querying core",
    "prompt": "Count how many customers signed up in each calendar month, shown as YYYY-MM.",
    "hint": "strftime('%Y-%m', signup_date).",
    "solution": [
      "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> <span class=\"f\">strftime</span>(<span class=\"s\">'%Y-%m'</span>, signup_date) <span class=\"k\">AS</span> signup_month, <span class=\"k\">COUNT</span>(*) <span class=\"k\">AS</span> customers\n<span class=\"k\">FROM</span> customers\n<span class=\"k\">GROUP</span> <span class=\"k\">BY</span> <span class=\"f\">strftime</span>(<span class=\"s\">'%Y-%m'</span>, signup_date)\n<span class=\"k\">ORDER</span> <span class=\"k\">BY</span> signup_month\n<span class=\"k\">LIMIT</span> <span class=\"n\">8</span>;</code></pre></figure>\n",
      "<div class=\"res\"><div class=\"rh\">Result: 8 rows</div><div class=\"tw\"><table><thead><tr><th class=\"\">signup_month</th><th class=\"r\">customers</th></tr></thead><tbody><tr><td class=\"\">2024-01</td><td class=\"r\">1</td></tr><tr><td class=\"\">2024-02</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-03</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-04</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-05</td><td class=\"r\">1</td></tr><tr><td class=\"\">2024-06</td><td class=\"r\">2</td></tr><tr><td class=\"\">2024-07</td><td class=\"r\">1</td></tr><tr><td class=\"\">2024-08</td><td class=\"r\">1</td></tr></tbody></table></div></div>"
    ].join("")
  }
);
