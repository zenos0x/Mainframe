// D39: Google Cloud core services
D.lessons.D39 = {
  "title": "Google Cloud core services",
  "summary": "Projects and IAM, Compute Engine, VPC, Cloud Storage, GKE, Cloud Run, Cloud Build and operations.",
  "lead": "Google Cloud is strongest in Kubernetes, data and analytics. If you know AWS or Azure you will find the same building blocks with different names and a cleaner project model.",
  "html": [
    "<h3>Resource hierarchy and IAM</h3>\n",
    "<p>Organisation, <strong>folders</strong>, <strong>projects</strong> and resources. A <strong>project</strong> is the main unit: it holds resources, billing and permissions. IAM binds a <strong>member</strong> (user, group, service account) to a <strong>role</strong> on a resource; permissions inherit downward.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>gcloud init\ngcloud config <span class=\"k\">set</span> project my-project-123\ngcloud projects list\ngcloud services enable compute.googleapis.com container.googleapis.com run.googleapis.com\ngcloud projects add-iam-policy-binding my-project-123 \\\n  --member=<span class=\"s\">\"user:jane@acme.com\"</span> --role=<span class=\"s\">\"roles/viewer\"</span></code></pre></figure>\n",
    "<p>Roles: basic (Owner, Editor, Viewer; too broad), <strong>predefined</strong> (for example <code>roles/storage.objectViewer</code>) and custom. Programs use <strong>service accounts</strong>; avoid downloading key files and use <strong>Workload Identity Federation</strong> (from GitHub Actions or other clouds) and <strong>Workload Identity</strong> on GKE.</p>\n",
    "<h3>Networking</h3>\n",
    "<p>A Google Cloud <strong>VPC is global</strong>; <strong>subnets are regional</strong>. Firewall rules apply to the VPC with tags or service accounts as targets. Cloud NAT gives private instances outbound access; <strong>Cloud Load Balancing</strong> offers global anycast HTTP(S) balancing; Cloud Router and Cloud VPN or Interconnect link on-premises.</p>\n",
    "<h3>Compute</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>gcloud compute instances create vm1 --zone=europe-west1-b --machine-type=e2-medium \\\n  --image-family=debian-12 --image-project=debian-cloud\ngcloud compute <span class=\"k\">ssh</span> vm1 --zone=europe-west1-b\ngcloud compute instances delete vm1 --zone=europe-west1-b</code></pre></figure>\n",
    "<p><strong>Managed instance groups</strong> autoscale VMs. <strong>Cloud Run</strong> runs any container serverlessly with scale to zero and a one-line deploy:</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>gcloud run deploy orders --image=europe-west1-docker.pkg.dev/my-project-123/apps/orders:<span class=\"n\">1.0</span> \\\n  --region=europe-west1 --allow-unauthenticated --min-instances=<span class=\"n\">0</span> --max-instances=<span class=\"n\">10</span></code></pre></figure>\n",
    "<p><strong>GKE</strong> is managed Kubernetes in <strong>Standard</strong> (you manage nodes) or <strong>Autopilot</strong> (Google manages nodes and bills per Pod) mode.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>gcloud container clusters create-auto lab --region=europe-west1\ngcloud container clusters get-credentials lab --region=europe-west1</code></pre></figure>\n",
    "<h3>Storage and data</h3>\n",
    "<p><strong>Cloud Storage</strong> buckets (Standard, Nearline, Coldline, Archive); <strong>Cloud SQL</strong> (managed MySQL, PostgreSQL, SQL Server); <strong>AlloyDB</strong> (PostgreSQL compatible); <strong>Spanner</strong> (global relational); <strong>Firestore</strong>, <strong>Bigtable</strong>; <strong>BigQuery</strong> (serverless data warehouse you query with SQL, a good use of your SQL skills).</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>gcloud storage buckets create gs://acme-demo-12345 --location=europe-west1\ngcloud storage <span class=\"k\">cp</span> report.pdf gs://acme-demo-12345/\nbq query --use_legacy_sql=false <span class=\"s\">'SELECT COUNT(*) FROM `bigquery-public-data.samples.shakespeare`'</span></code></pre></figure>\n",
    "<h3>CI/CD and registry</h3>\n",
    "<p><strong>Artifact Registry</strong> stores images and packages. <strong>Cloud Build</strong> runs builds from a <code>cloudbuild.yaml</code>; <strong>Cloud Deploy</strong> manages promotion to GKE and Cloud Run. GitHub Actions or GitLab CI with federation work equally well.</p>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\"># cloudbuild.yaml</span>\n<span class=\"k\">steps</span>:\n  - <span class=\"k\">name</span>: gcr.io/cloud-builders/docker\n    <span class=\"k\">args</span>: [<span class=\"s\">\"build\"</span>, <span class=\"s\">\"-t\"</span>, <span class=\"s\">\"europe-west1-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA\"</span>, <span class=\"s\">\".\"</span>]\n<span class=\"k\">images</span>:\n  - europe-west1-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA</code></pre></figure>\n",
    "<h3>Operations suite</h3>\n",
    "<p><strong>Cloud Monitoring</strong> (metrics, dashboards, alerting), <strong>Cloud Logging</strong> (queries with the Logging query language), <strong>Error Reporting</strong>, <strong>Cloud Trace</strong>, and <strong>Managed Service for Prometheus</strong>. <strong>Cloud Audit Logs</strong> record admin activity. Google literally defined SRE, and the platform reflects it with built-in SLO monitoring.</p>\n",
    "<h3>Worked example: serverless API with a database</h3>\n",
    "<p>Deploy an API to Cloud Run, connect to Cloud SQL through the Cloud SQL connector using the Cloud Run service account (no password in code via IAM database authentication or Secret Manager), expose it with a load balancer and a managed certificate, and view latency and errors in Cloud Monitoring with an SLO of 99.5% availability.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Enabling APIs is per project; a \"service not enabled\" error is usually fixed with <code>gcloud services enable</code>. Delete projects after labs to stop all billing.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How is Google Cloud's VPC different?\" It is global, with regional subnets, so one network spans regions without peering, unlike AWS and Azure where VPCs and VNets are regional.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Deploy the same container image to Cloud Run, and then to GKE Autopilot, and compare effort and cost.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D39 = [
  ["What is the main resource boundary in Google Cloud?", "The project."],
  ["Cloud Run in one sentence?", "A serverless platform that runs containers and scales to zero."],
  ["Which service lets you query data with SQL at scale?", "BigQuery."]
];
