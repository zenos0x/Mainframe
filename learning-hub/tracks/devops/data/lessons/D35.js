// D35: Cloud fundamentals and shared responsibility
D.lessons.D35 = {
  "title": "Cloud fundamentals and shared responsibility",
  "summary": "Cloud models, regions and zones, the shared responsibility model, identity basics and how the three major clouds compare.",
  "lead": "Cloud is renting computing, storage and services by usage instead of owning data centres. Understanding the shared ideas first makes AWS, Azure and Google Cloud far easier to learn together.",
  "html": [
    "<h3>Service models</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Model</th><th>You manage</th><th>Provider manages</th><th>Examples</th></tr></thead><tbody><tr><td>IaaS (infrastructure)</td><td>OS, runtime, app, data</td><td>hardware, virtualisation</td><td>EC2, Azure VMs, Compute Engine</td></tr><tr><td>PaaS (platform)</td><td>app and data</td><td>OS, runtime, scaling</td><td>Elastic Beanstalk, App Service, Cloud Run, App Engine</td></tr><tr><td>SaaS (software)</td><td>just use it</td><td>everything</td><td>Microsoft 365, Salesforce</td></tr><tr><td>FaaS (functions)</td><td>code only</td><td>everything else</td><td>Lambda, Azure Functions, Cloud Functions</td></tr></tbody></table></div>\n",
    "<p><strong>Deployment models</strong>: public cloud, private cloud, <strong>hybrid</strong> (on-premises plus cloud, as with mainframes plus cloud services) and multi-cloud.</p>\n",
    "<h3>Global structure</h3>\n",
    "<ul><li><strong>Region</strong>: a geographic area with several data centres (for example <code>eu-west-1</code> Ireland, <code>West Europe</code>, <code>europe-west1</code>).</li><li><strong>Availability Zone (AZ)</strong>: an isolated data centre (or group) inside a region. Deploy across at least two AZs for high availability.</li><li><strong>Edge locations and CDNs</strong> cache content close to users.</li></ul>\n",
    "<p>Choose a region by latency, price, <strong>data residency</strong> laws and service availability.</p>\n",
    "<h3>Shared responsibility model</h3>\n",
    "<p>The provider secures the cloud itself (buildings, hardware, hypervisor); you secure what you put in it (identities, data, configuration, network rules, patches on your VMs). Most cloud breaches come from <strong>customer misconfiguration</strong>: public storage buckets, over-broad permissions, leaked keys.</p>\n",
    "<h3>Identity first</h3>\n",
    "<p>Every action is authenticated and authorised. Core ideas shared by all clouds:</p>\n",
    "<ul><li><strong>Principals</strong>: users, groups, and <strong>workload identities</strong> (roles or service accounts) for programs.</li><li><strong>Least privilege</strong>: grant only what is needed.</li><li><strong>Temporary credentials</strong> over long-lived keys.</li><li><strong>MFA</strong> on every human account, especially the root or owner account (which you should not use daily).</li><li><strong>Policies</strong> are JSON documents that allow or deny actions on resources.</li></ul>\n",
    "<h3>The big comparison</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Concept</th><th>AWS</th><th>Azure</th><th>Google Cloud</th></tr></thead><tbody><tr><td>Virtual machines</td><td>EC2</td><td>Virtual Machines</td><td>Compute Engine</td></tr><tr><td>Object storage</td><td>S3</td><td>Blob Storage</td><td>Cloud Storage</td></tr><tr><td>Block disks</td><td>EBS</td><td>Managed Disks</td><td>Persistent Disk</td></tr><tr><td>Virtual network</td><td>VPC</td><td>Virtual Network (VNet)</td><td>VPC</td></tr><tr><td>Identity</td><td>IAM</td><td>Microsoft Entra ID plus Azure RBAC</td><td>Cloud IAM</td></tr><tr><td>Managed Kubernetes</td><td>EKS</td><td>AKS</td><td>GKE</td></tr><tr><td>Serverless functions</td><td>Lambda</td><td>Azure Functions</td><td>Cloud Functions, Cloud Run</td></tr><tr><td>Managed relational DB</td><td>RDS, Aurora</td><td>Azure SQL, Database for PostgreSQL</td><td>Cloud SQL, AlloyDB</td></tr><tr><td>Load balancer</td><td>ELB (ALB, NLB)</td><td>Load Balancer, Application Gateway</td><td>Cloud Load Balancing</td></tr><tr><td>Monitoring</td><td>CloudWatch</td><td>Azure Monitor</td><td>Cloud Monitoring</td></tr><tr><td>IaC native</td><td>CloudFormation, CDK</td><td>ARM, Bicep</td><td>Deployment Manager (legacy), Terraform</td></tr><tr><td>CI/CD native</td><td>CodePipeline, CodeBuild</td><td>Azure DevOps, GitHub Actions</td><td>Cloud Build, Cloud Deploy</td></tr><tr><td>Container registry</td><td>ECR</td><td>ACR</td><td>Artifact Registry</td></tr><tr><td>Secrets</td><td>Secrets Manager, SSM Parameter Store</td><td>Key Vault</td><td>Secret Manager</td></tr><tr><td>Resource grouping</td><td>Account, tags</td><td>Subscription, resource group</td><td>Project</td></tr></tbody></table></div>\n",
    "<p>Learn the concept once and map names.</p>\n",
    "<h3>Cost basics</h3>\n",
    "<p>You pay for compute time, storage, data transfer out of the cloud and requests. Models: on-demand, reserved or committed discounts, and spot or preemptible capacity (cheap but interruptible). Set <strong>budgets and alerts</strong> on day one, and delete unused resources after labs.</p>\n",
    "<h3>Getting started safely</h3>\n",
    "<ol><li>Create free-tier accounts (AWS Free Tier, Azure free account, Google Cloud free trial). Read each programme's current limits, which change.</li><li>Enable MFA, create an admin user instead of using root, set a <strong>budget alert</strong> of a few dollars.</li><li>Use the CLI: <code>aws configure sso</code> or <code>aws configure</code>, <code>az login</code>, <code>gcloud init</code>.</li><li>Tag everything and delete after practice.</li></ol>\n",
    "<h3>Worked example: design a basic highly available web app</h3>\n",
    "<p>Two AZs, a load balancer in front, two VMs (or containers) behind it in private subnets, a managed database with a standby in the second AZ, object storage for files and monitoring with alerts. This pattern is the same on all three clouds; only product names differ.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> A forgotten managed Kubernetes cluster, NAT gateway or load balancer can cost real money every day. Use budget alerts and tear down labs.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Explain the shared responsibility model.\" The provider secures the underlying infrastructure; the customer secures identities, data, configuration and workloads they deploy. The split shifts depending on IaaS, PaaS or SaaS.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create free accounts on all three clouds, enable MFA and budget alerts, and fill in your own equivalent-services table.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D35 = [
  ["What is an Availability Zone?", "An isolated data centre location within a region, used to build fault-tolerant systems."],
  ["Who is responsible for a publicly exposed storage bucket?", "The customer."],
  ["What does IaaS mean?", "The provider supplies virtual hardware; you manage the OS and everything above it."]
];
