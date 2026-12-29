// D38: Azure core services and Azure DevOps
D.lessons.D38 = {
  "title": "Azure core services and Azure DevOps",
  "summary": "Microsoft Entra ID, subscriptions, VMs, VNets, storage, App Service, AKS and Azure DevOps.",
  "lead": "Azure dominates enterprises that already run Microsoft software, including many banks and insurers that also run mainframes. Its concepts map closely to AWS.",
  "html": [
    "<h3>Organisation and identity</h3>\n",
    "<p>Hierarchy: <strong>Management group</strong>, <strong>Subscription</strong> (billing and access boundary), <strong>Resource group</strong> (a logical folder of related resources with a shared lifecycle), then resources. <strong>Microsoft Entra ID</strong> (formerly Azure Active Directory) is the identity service. Access is controlled by <strong>Azure RBAC</strong>: a role (Reader, Contributor, Owner or custom) assigned to a principal at a scope.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>az login\naz account show\naz group create -n rg-demo -l westeurope\naz role assignment create --assignee user@acme.com --role <span class=\"s\">\"Reader\"</span> --scope /subscriptions/&lt;id&gt;/resourceGroups/rg-demo</code></pre></figure>\n",
    "<p>Apps and pipelines use a <strong>service principal</strong> or, better, a <strong>managed identity</strong> (an identity attached to a resource, with no secret to manage). Use <strong>workload identity federation</strong> (OIDC) from GitHub Actions.</p>\n",
    "<h3>Networking</h3>\n",
    "<p>A <strong>Virtual Network (VNet)</strong> has address space and subnets. <strong>Network Security Groups (NSG)</strong> filter traffic with prioritised rules. <strong>Azure Load Balancer</strong> is layer 4; <strong>Application Gateway</strong> is layer 7 with WAF; <strong>Front Door</strong> is global. <strong>Private Endpoint</strong> places a PaaS service on a private IP. <strong>VNet peering</strong> and <strong>Virtual WAN</strong> connect networks; <strong>VPN Gateway</strong> and <strong>ExpressRoute</strong> link on-premises.</p>\n",
    "<h3>Compute</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Service</th><th>Use</th></tr></thead><tbody><tr><td>Virtual Machines, VM Scale Sets</td><td>IaaS, autoscaling groups</td></tr><tr><td>App Service</td><td>PaaS web hosting for code or containers</td></tr><tr><td>Azure Container Apps</td><td>serverless containers</td></tr><tr><td>AKS</td><td>managed Kubernetes</td></tr><tr><td>Azure Functions</td><td>serverless</td></tr><tr><td>Azure Container Registry (ACR)</td><td>image registry</td></tr></tbody></table></div>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>az vm create -g rg-demo -n vm1 --image Ubuntu2204 --size Standard_B2s \\\n  --admin-username azureuser --generate-ssh-keys\naz aks create -g rg-demo -n aks-lab --node-count <span class=\"n\">2</span> --enable-managed-identity --generate-ssh-keys\naz aks get-credentials -g rg-demo -n aks-lab\naz acr create -g rg-demo -n acmedemoacr --sku Basic\naz acr build -r acmedemoacr -t orders:<span class=\"n\">1.0</span> .</code></pre></figure>\n",
    "<h3>Storage and data</h3>\n",
    "<p><strong>Storage account</strong>: Blob (objects), Files (SMB or NFS shares), Queue, Table. Redundancy options: LRS, ZRS, GRS. <strong>Azure SQL Database</strong>, <strong>Azure Database for PostgreSQL and MySQL</strong> and <strong>Cosmos DB</strong> are the main managed data services. <strong>Key Vault</strong> stores secrets, keys and certificates, accessed through managed identities.</p>\n",
    "<h3>Monitoring</h3>\n",
    "<p><strong>Azure Monitor</strong> gathers metrics and logs; <strong>Log Analytics</strong> workspaces answer questions with <strong>KQL</strong> (Kusto Query Language); <strong>Application Insights</strong> traces applications; alerts trigger <strong>Action Groups</strong> (email, webhook, SMS).</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>AzureDiagnostics\n| where TimeGenerated &gt; ago(1h) and ResultType == \"Failed\"\n| summarize count() by bin(TimeGenerated, 5m)\n| render timechart</code></pre></figure>\n",
    "<p><strong>Defender for Cloud</strong> and <strong>Azure Policy</strong> audit and enforce rules such as \"storage must not be public\".</p>\n",
    "<h3>Infrastructure as Code: Bicep</h3>\n",
    "<p>Bicep is Azure's native language and compiles to ARM templates.</p>\n",
    "<figure class=\"code\"><figcaption><span>BICEP</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>param location string = resourceGroup().location\nparam storageName string = <span class=\"s\">'acmedemo${uniqueString(resourceGroup().id)}'</span>\n\nresource sa <span class=\"s\">'Microsoft.Storage/storageAccounts@2023-05-01'</span> = {\n  name: storageName\n  location: location\n  sku: { name: <span class=\"s\">'Standard_LRS'</span> }\n  kind: <span class=\"s\">'StorageV2'</span>\n  properties: {\n    minimumTlsVersion: <span class=\"s\">'TLS1_2'</span>\n    allowBlobPublicAccess: false\n  }\n}\noutput id string = sa.id</code></pre></figure>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>az deployment group what-if -g rg-demo -f main.bicep\naz deployment group create -g rg-demo -f main.bicep</code></pre></figure>\n",
    "<p>Terraform's <code>azurerm</code> provider is also widely used.</p>\n",
    "<h3>Azure DevOps</h3>\n",
    "<p>A suite: <strong>Boards</strong> (work items), <strong>Repos</strong> (Git), <strong>Pipelines</strong> (CI/CD, YAML from the earlier lesson), <strong>Test Plans</strong> and <strong>Artifacts</strong> (package feeds). Pipelines use <strong>service connections</strong> to deploy, <strong>environments</strong> with approvals, <strong>variable groups</strong> linked to Key Vault, and <strong>self-hosted agents</strong> for private networks, including mainframe-adjacent systems.</p>\n",
    "<h3>Worked example: deploy a container to App Service from a pipeline</h3>\n",
    "<ol><li>Push code; the pipeline runs tests and <code>docker build</code>, then pushes to ACR.</li><li>A deployment job targets the <code>production</code> environment, which requires one approval.</li><li>The task updates the App Service to the new image tag using a managed identity or federated service connection.</li><li>Application Insights shows the new version's error rate; a deployment slot swap provides near-instant rollback.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Resource groups are deletion boundaries: deleting one removes everything inside. Great for labs, dangerous in production without resource locks.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Service principal versus managed identity?\" A service principal needs a managed secret or certificate; a managed identity is created and rotated by Azure for a specific resource, so there are no credentials to store.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a resource group, deploy a storage account with Bicep, deploy an AKS cluster, and delete the resource group when done.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D38 = [
  ["What is a subscription?", "A billing and access-control boundary that holds resource groups and resources."],
  ["Which language queries Azure Monitor logs?", "KQL (Kusto Query Language)."],
  ["What does a Private Endpoint do?", "Gives a PaaS service a private IP address inside your VNet."]
];
