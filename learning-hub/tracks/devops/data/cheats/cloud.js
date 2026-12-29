D.cheats.push({
  "id": "cloud",
  "title": "Cloud CLI and service map",
  "short": "Cloud",
  "lead": "Equivalent services and the CLI commands you will use first.",
  "html": [
    "<h3>Service map</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Concept</th><th>AWS</th><th>Azure</th><th>Google Cloud</th></tr></thead><tbody><tr><td>VM</td><td>EC2</td><td>Virtual Machines</td><td>Compute Engine</td></tr><tr><td>Object storage</td><td>S3</td><td>Blob Storage</td><td>Cloud Storage</td></tr><tr><td>Network</td><td>VPC</td><td>VNet</td><td>VPC (global)</td></tr><tr><td>Identity</td><td>IAM</td><td>Entra ID and RBAC</td><td>Cloud IAM</td></tr><tr><td>Kubernetes</td><td>EKS</td><td>AKS</td><td>GKE</td></tr><tr><td>Containers (serverless)</td><td>Fargate</td><td>Container Apps</td><td>Cloud Run</td></tr><tr><td>Functions</td><td>Lambda</td><td>Functions</td><td>Cloud Functions</td></tr><tr><td>Database</td><td>RDS, Aurora</td><td>Azure SQL, PostgreSQL</td><td>Cloud SQL, AlloyDB</td></tr><tr><td>Registry</td><td>ECR</td><td>ACR</td><td>Artifact Registry</td></tr><tr><td>Secrets</td><td>Secrets Manager</td><td>Key Vault</td><td>Secret Manager</td></tr><tr><td>Monitoring</td><td>CloudWatch</td><td>Azure Monitor</td><td>Cloud Monitoring</td></tr></tbody></table></div>\n",
    "<h3>First commands</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\"># AWS</span>\naws sts get-caller-identity; aws s3 <span class=\"k\">ls</span>; aws ec2 describe-instances --output table\naws eks update-kubeconfig --name lab\n<span class=\"c\"># Azure</span>\naz login; az account show; az group create -n rg -l westeurope; az aks get-credentials -g rg -n aks\n<span class=\"c\"># Google Cloud</span>\ngcloud auth login; gcloud config <span class=\"k\">set</span> project ID; gcloud compute instances list\ngcloud container clusters get-credentials lab --region europe-west1</code></pre></figure>\n",
    "<h3>Day-one safety</h3>\n",
    "<p>Enable MFA, create budgets and alerts, use SSO or roles instead of root or owner, tag everything, delete labs after use.</p>"
  ].join("")
});
