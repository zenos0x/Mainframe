// D07: Networking fundamentals: IP, ports, DNS and HTTP
D.lessons.D07 = {
  "title": "Networking fundamentals: IP, ports, DNS and HTTP",
  "summary": "How machines find and talk to each other: layers, addresses, subnets, ports, DNS and HTTP.",
  "lead": "Every outage ticket eventually becomes \"is it the network?\". Knowing the basics lets you answer with evidence instead of guesses, and cloud networking later builds directly on this.",
  "html": [
    "<h3>The layers</h3>\n",
    "<p>The <strong>TCP/IP model</strong> has four layers; the older <strong>OSI model</strong> has seven. You need the idea that each layer wraps the one above.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>TCP/IP layer</th><th>Job</th><th>Examples</th></tr></thead><tbody><tr><td>Application</td><td>What programs say</td><td>HTTP, DNS, SSH, SMTP</td></tr><tr><td>Transport</td><td>Delivery between programs</td><td>TCP (reliable), UDP (fast, no guarantee)</td></tr><tr><td>Internet</td><td>Addressing and routing</td><td>IP, ICMP</td></tr><tr><td>Link</td><td>Local delivery</td><td>Ethernet, Wi-Fi, MAC addresses</td></tr></tbody></table></div>\n",
    "<h3>IP addresses and subnets</h3>\n",
    "<p>An <strong>IPv4 address</strong> has four numbers 0 to 255, such as <code>10.0.1.25</code>. A <strong>subnet mask</strong> or <strong>CIDR prefix</strong> says which part is the network. <code>10.0.1.0/24</code> means the first 24 bits are the network, leaving 8 bits (256 addresses) for hosts.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>CIDR</th><th>Mask</th><th>Addresses</th><th>Typical use</th></tr></thead><tbody><tr><td>/32</td><td>255.255.255.255</td><td>1</td><td>a single host</td></tr><tr><td>/28</td><td>255.255.255.240</td><td>16</td><td>tiny subnet</td></tr><tr><td>/24</td><td>255.255.255.0</td><td>256</td><td>a normal subnet</td></tr><tr><td>/16</td><td>255.255.0.0</td><td>65,536</td><td>a whole VPC or VNet</td></tr><tr><td>/8</td><td>255.0.0.0</td><td>16.7 million</td><td>huge private block</td></tr></tbody></table></div>\n",
    "<p><strong>Private ranges</strong> (not routable on the internet): <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>. A <strong>gateway</strong> is the router that leads off the subnet. <strong>NAT</strong> lets private hosts share one public address. Cloud providers reserve a few addresses per subnet, so a /28 holds fewer than 16 usable hosts.</p>\n",
    "<h3>Ports and sockets</h3>\n",
    "<p>A port number identifies a program on a host. A <strong>socket</strong> is IP plus port. Well-known ports:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Port</th><th>Service</th><th>Port</th><th>Service</th></tr></thead><tbody><tr><td>22</td><td>SSH</td><td>443</td><td>HTTPS</td></tr><tr><td>53</td><td>DNS</td><td>3306</td><td>MySQL</td></tr><tr><td>80</td><td>HTTP</td><td>5432</td><td>PostgreSQL</td></tr><tr><td>25</td><td>SMTP</td><td>6379</td><td>Redis</td></tr></tbody></table></div>\n",
    "<p>TCP starts with a three-step handshake (SYN, SYN-ACK, ACK). UDP just sends.</p>\n",
    "<h3>DNS</h3>\n",
    "<p><strong>DNS</strong> translates names to addresses. Your resolver asks a recursive server, which asks root, then top-level (<code>.com</code>), then the authoritative server for the domain.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Record</th><th>Meaning</th></tr></thead><tbody><tr><td>A</td><td>name to IPv4 address</td></tr><tr><td>AAAA</td><td>name to IPv6 address</td></tr><tr><td>CNAME</td><td>alias to another name</td></tr><tr><td>MX</td><td>mail server</td></tr><tr><td>TXT</td><td>free text (verification, SPF)</td></tr><tr><td>NS</td><td>the domain's name servers</td></tr></tbody></table></div>\n",
    "<p>Each record has a <strong>TTL</strong> (seconds) saying how long caches may keep it. Lower the TTL before a migration.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>dig example.com A +short\ndig @<span class=\"n\">8.8</span>.<span class=\"n\">8.8</span> example.com MX\nnslookup example.com\n<span class=\"k\">cat</span> /etc/resolv.conf        <span class=\"c\"># which resolver this host uses</span></code></pre></figure>\n",
    "<h3>HTTP in a nutshell</h3>\n",
    "<p>HTTP is a request and response protocol. A request has a <strong>method</strong>, path, headers and optional body.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Method</th><th>Meaning</th></tr></thead><tbody><tr><td>GET</td><td>read</td></tr><tr><td>POST</td><td>create or submit</td></tr><tr><td>PUT / PATCH</td><td>replace / partially update</td></tr><tr><td>DELETE</td><td>remove</td></tr><tr><td>Status class</td><td>Meaning</td><td>Examples</td></tr><tr><td>2xx</td><td>success</td><td>200 OK, 201 Created, 204 No Content</td></tr><tr><td>3xx</td><td>redirect</td><td>301, 302</td></tr><tr><td>4xx</td><td>client error</td><td>400, 401 unauthorised, 403 forbidden, 404, 429 too many requests</td></tr><tr><td>5xx</td><td>server error</td><td>500, 502 bad gateway, 503 unavailable, 504 gateway timeout</td></tr></tbody></table></div>\n",
    "<p><strong>HTTPS</strong> is HTTP over TLS, which encrypts traffic and proves the server's identity with a certificate.</p>\n",
    "<h3>Worked example: what happens when you open https://shop.example.com</h3>\n",
    "<ol><li>The browser asks DNS for the address of <code>shop.example.com</code>.</li><li>It opens a TCP connection to that IP on port 443.</li><li>TLS negotiation checks the certificate and sets up encryption.</li><li>The browser sends <code>GET /</code> with a <code>Host: shop.example.com</code> header.</li><li>A load balancer forwards it to one of several web servers; the server replies <code>200 OK</code> with HTML.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Subnet maths trips people up. <code>/24</code> is 256 addresses, not 255 hosts; subtract the network and broadcast addresses (and cloud-reserved ones).</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Explain TCP versus UDP.\" TCP is connection-oriented, ordered and reliable, so used for web and SSH. UDP is connectionless and light, used for DNS lookups, streaming and metrics.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Use <code>dig</code> to find the A, MX and NS records of three domains. Work out how many hosts fit in <code>10.20.0.0/22</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D07 = [
  ["How many addresses are in a /26?", "64 (2 to the power 6)."],
  ["What does a 502 status mean?", "Bad gateway: a proxy or load balancer got an invalid response from the server behind it."],
  ["What is a CNAME record?", "An alias that points one name to another name."]
];
