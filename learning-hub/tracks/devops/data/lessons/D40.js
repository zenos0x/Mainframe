// D40: Cloud networking, cost control (FinOps) and multi-cloud strategy
D.lessons.D40 = {
  "title": "Cloud networking, cost control (FinOps) and multi-cloud strategy",
  "summary": "Connect environments, control spend, choose between clouds and avoid lock-in, with a hybrid view for mainframe estates.",
  "lead": "Technical skill gets you hired; cost awareness and architecture judgement get you trusted. This lesson covers connecting clouds to your data centre, controlling spend and deciding how many clouds to use.",
  "html": [
    "<h3>Hybrid connectivity</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Need</th><th>AWS</th><th>Azure</th><th>Google Cloud</th></tr></thead><tbody><tr><td>Encrypted tunnel over the internet</td><td>Site-to-Site VPN</td><td>VPN Gateway</td><td>Cloud VPN</td></tr><tr><td>Private dedicated line</td><td>Direct Connect</td><td>ExpressRoute</td><td>Cloud Interconnect</td></tr><tr><td>Hub for many networks</td><td>Transit Gateway</td><td>Virtual WAN</td><td>Network Connectivity Center</td></tr><tr><td>Private DNS</td><td>Route 53</td><td>Azure DNS</td><td>Cloud DNS</td></tr></tbody></table></div>\n",
    "<p>Plan CIDR ranges carefully: overlapping ranges between cloud and on-premises networks cannot be routed without NAT. Keep a central IP address plan (IPAM).</p>\n",
    "<h3>Zero trust and edge</h3>\n",
    "<p>Do not trust a network just because you are inside it. Authenticate and authorise every request; use private endpoints, mutual TLS between services, WAFs (AWS WAF, Azure WAF, Cloud Armor), DDoS protection and a CDN (CloudFront, Azure Front Door and CDN, Cloud CDN).</p>\n",
    "<h3>Cost control</h3>\n",
    "<p><strong>FinOps</strong> is the practice of making cloud spend visible and owned by engineering teams. Cycle: <strong>inform</strong> (show costs), <strong>optimise</strong>, <strong>operate</strong>.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Lever</th><th>Example</th></tr></thead><tbody><tr><td>Right-size</td><td>move an 8-core VM using 5% CPU to a 2-core size</td></tr><tr><td>Turn off</td><td>stop dev and test environments evenings and weekends</td></tr><tr><td>Commit</td><td>Savings Plans or Reserved Instances (AWS), Reservations (Azure), Committed Use Discounts (GCP) for steady workloads</td></tr><tr><td>Spot capacity</td><td>up to large discounts for interruptible batch and CI workers</td></tr><tr><td>Storage tiering</td><td>lifecycle rules to cheaper classes</td></tr><tr><td>Data transfer</td><td>keep traffic inside a region and AZ where possible; egress is expensive</td></tr><tr><td>Delete orphans</td><td>unattached disks, old snapshots, idle load balancers</td></tr></tbody></table></div>\n",
    "<p>Tools: AWS Cost Explorer and Budgets, Azure Cost Management, Google Cloud Billing reports, and third-party Infracost (shows cost in a pull request for Terraform changes), Kubecost for Kubernetes. Mandatory habits: <strong>tag</strong> every resource (<code>owner</code>, <code>team</code>, <code>environment</code>, <code>cost-centre</code>), set <strong>budgets with alerts</strong>, review a weekly cost report, and use <strong>quotas</strong> and policies to block oversized resources.</p>\n",
    "<h3>Well-Architected pillars</h3>\n",
    "<p>All three clouds publish similar guidance: operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability. Use them as an architecture review checklist.</p>\n",
    "<h3>Multi-cloud, hybrid and lock-in</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Strategy</th><th>Why</th><th>Cost</th></tr></thead><tbody><tr><td>Single cloud</td><td>simplest, deepest use of managed services</td><td>lock-in risk</td></tr><tr><td>Multi-cloud</td><td>regulation, resilience, best-of-breed, acquisitions</td><td>more complexity, skills and tooling</td></tr><tr><td>Hybrid</td><td>keep systems of record on-premises (such as mainframes) and extend with cloud</td><td>integration effort, latency</td></tr></tbody></table></div>\n",
    "<p>Reduce lock-in where it is cheap: containers and Kubernetes, Terraform, open standards (OpenTelemetry, Postgres), but accept lock-in for high-value managed services. Truly portable everything is usually more expensive than the lock-in it avoids.</p>\n",
    "<h3>Mainframe in the hybrid picture</h3>\n",
    "<p>Many enterprises keep core transaction processing on IBM Z and build cloud applications around it. Integration patterns include APIs (z/OS Connect), messaging (IBM MQ, Kafka), data replication to cloud databases, and cloud-based CI/CD for mainframe code. Your dual knowledge of cloud and mainframe is a rare, valuable combination.</p>\n",
    "<h3>Worked example: a monthly cost review</h3>\n",
    "<ol><li>The bill rose 30%. Cost Explorer grouped by service shows data transfer and NAT Gateway doubled.</li><li>Grouping by tag shows the <code>analytics</code> team's job copies data across regions.</li><li>Fix: process data in the same region, add an S3 gateway endpoint, set a budget alert at 80%.</li><li>Savings: about 18% of the monthly bill, with an owner tag to hold the team accountable.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Tags only help if they are enforced. Use policy (AWS Config or SCP, Azure Policy, Organisation Policy) to require them on creation.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How would you reduce a cloud bill?\" Measure first with cost allocation tags, then right-size, schedule non-production shutdowns, commit to steady workloads, use spot for fault-tolerant work, clean orphans and cut data transfer.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Install Infracost (or use the cloud calculators) to estimate your capstone architecture on two clouds and compare.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D40 = [
  ["What is FinOps?", "A practice that makes cloud costs visible and shared between engineering, finance and business to optimise value."],
  ["Why are overlapping CIDR blocks a problem?", "Networks with the same ranges cannot be routed together without translation."],
  ["Which discount type suits interruptible workloads?", "Spot or preemptible capacity."]
];
