D.cheats.push({
  "id": "docker",
  "title": "Docker and Compose",
  "short": "Docker",
  "lead": "Image, container and Compose commands plus Dockerfile patterns.",
  "html": [
    "<h3>Containers and images</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">docker</span> build -t name:tag .; <span class=\"k\">docker</span> run -d --name c -p <span class=\"n\">8080</span>:<span class=\"n\">80</span> -e K=V -v vol:/data --restart unless-stopped img\n<span class=\"k\">docker</span> <span class=\"k\">ps</span> -a; <span class=\"k\">docker</span> logs -f c; <span class=\"k\">docker</span> exec -it c sh; <span class=\"k\">docker</span> inspect c\n<span class=\"k\">docker</span> stop c; <span class=\"k\">docker</span> <span class=\"k\">rm</span> -f c; <span class=\"k\">docker</span> rmi img; <span class=\"k\">docker</span> system prune -f\n<span class=\"k\">docker</span> tag img reg/ns/img:<span class=\"n\">1.0</span>; <span class=\"k\">docker</span> push reg/ns/img:<span class=\"n\">1.0</span>\n<span class=\"k\">docker</span> history img; <span class=\"k\">docker</span> stats; <span class=\"k\">docker</span> <span class=\"k\">cp</span> c:/path ./\n<span class=\"k\">docker</span> network create n; <span class=\"k\">docker</span> volume create v</code></pre></figure>\n",
    "<h3>Compose</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">docker</span> compose up -d --build; <span class=\"k\">docker</span> compose <span class=\"k\">ps</span>; <span class=\"k\">docker</span> compose logs -f svc\n<span class=\"k\">docker</span> compose exec svc sh; <span class=\"k\">docker</span> compose down; <span class=\"k\">docker</span> compose down -v   <span class=\"c\"># -v deletes volumes</span></code></pre></figure>\n",
    "<h3>Dockerfile pattern (Python, non-root)</h3>\n",
    "<figure class=\"code\"><figcaption><span>Dockerfile</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">FROM</span> python:<span class=\"n\">3.12</span>-slim\n<span class=\"k\">WORKDIR</span> /app\n<span class=\"k\">COPY</span> requirements.txt .\n<span class=\"k\">RUN</span> pip install --no-cache-dir -r requirements.txt\n<span class=\"k\">COPY</span> . .\n<span class=\"k\">RUN</span> useradd -r -u <span class=\"n\">1001</span> app\n<span class=\"k\">USER</span> app\n<span class=\"k\">CMD</span> [<span class=\"s\">\"python\"</span>, <span class=\"s\">\"app.py\"</span>]</code></pre></figure>\n",
    "<h3>Rules of thumb</h3>\n",
    "<ul><li>Pin versions; avoid <code>latest</code>.</li><li>Order layers from least to most changing.</li><li>No secrets in the image; use runtime injection.</li><li>Scan: <code>trivy image name:tag</code>; lint: <code>hadolint Dockerfile</code>.</li></ul>"
  ].join("")
});
