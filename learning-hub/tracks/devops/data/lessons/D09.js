// D09: Web servers, reverse proxies and load balancing
D.lessons.D09 = {
  "title": "Web servers, reverse proxies and load balancing",
  "summary": "Run nginx, proxy traffic to an application and spread load across servers.",
  "lead": "Nearly every service you deploy sits behind a web server, reverse proxy or load balancer. nginx is the most common, and its ideas carry to cloud load balancers.",
  "html": [
    "<h3>Web server versus reverse proxy</h3>\n",
    "<p>A <strong>web server</strong> serves files. A <strong>reverse proxy</strong> receives requests on behalf of backend servers and forwards them. It can terminate TLS, cache, compress, rate-limit and hide the backends. A <strong>load balancer</strong> is a reverse proxy that distributes requests across several backends.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Algorithm</th><th>How it picks</th></tr></thead><tbody><tr><td>Round robin</td><td>takes servers in turn</td></tr><tr><td>Least connections</td><td>sends to the least busy server</td></tr><tr><td>IP hash</td><td>same client goes to the same server (stickiness)</td></tr><tr><td>Weighted</td><td>bigger servers get more traffic</td></tr></tbody></table></div>\n",
    "<p><strong>Layer 4</strong> balancing routes on IP and port (fast, simple). <strong>Layer 7</strong> balancing reads HTTP and can route by path or header (<code>/api</code> to one pool, <code>/</code> to another).</p>\n",
    "<h3>Installing and the config layout</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">sudo</span> <span class=\"k\">apt</span> install nginx\n<span class=\"k\">sudo</span> <span class=\"k\">systemctl</span> enable --now nginx\n<span class=\"k\">sudo</span> nginx -t                  <span class=\"c\"># always test config first</span>\n<span class=\"k\">sudo</span> <span class=\"k\">systemctl</span> reload nginx</code></pre></figure>\n",
    "<p>Config is in <code>/etc/nginx/nginx.conf</code> with site files in <code>/etc/nginx/conf.d/</code> or <code>sites-enabled/</code>. Logs: <code>/var/log/nginx/access.log</code> and <code>error.log</code>.</p>\n",
    "<h3>A reverse proxy with load balancing</h3>\n",
    "<figure class=\"code\"><figcaption><span>NGINX</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>upstream app_pool {\n    least_conn;\n    server <span class=\"n\">10.0</span>.<span class=\"n\">1.11</span>:<span class=\"n\">8080</span> max_fails=<span class=\"n\">3</span> fail_timeout=30s;\n    server <span class=\"n\">10.0</span>.<span class=\"n\">1.12</span>:<span class=\"n\">8080</span> max_fails=<span class=\"n\">3</span> fail_timeout=30s;\n}\n\nserver {\n    listen <span class=\"n\">80</span>;\n    server_name shop.example.com;\n    return <span class=\"n\">301</span> https://$host$request_uri;\n}\n\nserver {\n    listen <span class=\"n\">443</span> ssl;\n    server_name shop.example.com;\n    ssl_certificate     /etc/letsencrypt/live/shop.example.com/fullchain.pem;\n    ssl_certificate_key /etc/letsencrypt/live/shop.example.com/privkey.pem;\n\n    location /static/ {\n        root /var/www;\n        expires 7d;\n    }\n\n    location / {\n        proxy_pass http://app_pool;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}</code></pre></figure>\n",
    "<p><strong>Health checks</strong> remove a failing backend from rotation. Open-source nginx does passive checks (<code>max_fails</code>); active checks come from paid nginx, HAProxy or cloud load balancers.</p>\n",
    "<h3>Reading the access log</h3>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>10.0.0.5 - - [03/Mar/2026:10:15:32 +0000] \"GET /api/orders HTTP/1.1\" 502 157 \"-\" \"curl/8.5\"</code></pre></figure>\n",
    "<p>A burst of 502 or 504 lines with the error log saying <code>connect() failed</code> means the backend is down or slow.</p>\n",
    "<h3>Worked example: a quick traffic split</h3>\n",
    "<p>Run two copies of an app on ports 8081 and 8082, define them in <code>upstream</code>, reload, then <code>for i in $(seq 1 6); do curl -s localhost/; done</code> and confirm the responses alternate.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Always run <code>nginx -t</code> before reload. A typo in one file can take the site down.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Why put a reverse proxy in front of an app?\" TLS termination, load balancing, caching, compression, security headers and the ability to deploy backends without changing the public address.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Build the config above for two small Python servers and test failover by stopping one.</p>"
  ].join(""),
  "mins": 2
};
D.quiz.D09 = [
  ["What is the difference between a reverse proxy and a forward proxy?", "A reverse proxy sits in front of servers and serves clients; a forward proxy sits in front of clients and serves them."],
  ["What does least connections do?", "Sends each new request to the backend with the fewest active connections."],
  ["Which command validates nginx configuration?", "<code>nginx -t</code>."]
];
