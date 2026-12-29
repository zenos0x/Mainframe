// D34: Ansible roles, Vault, collections and automation at scale
D.lessons.D34 = {
  "title": "Ansible roles, Vault, collections and automation at scale",
  "summary": "Organise playbooks into roles, encrypt secrets, use collections, test with Molecule and run from CI or AWX.",
  "lead": "Real automation is hundreds of tasks across many teams. Roles, Vault and testing keep it maintainable.",
  "html": [
    "<h3>Roles</h3>\n",
    "<p>A <strong>role</strong> is a standard folder layout bundling tasks, defaults, templates and handlers.</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>roles/nginx/\n  tasks/main.yml\n  handlers/main.yml\n  templates/site.conf.j2\n  defaults/main.yml        # lowest-precedence default variables\n  vars/main.yml\n  meta/main.yml</code></pre></figure>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\"># site.yml</span>\n- <span class=\"k\">hosts</span>: web\n  <span class=\"k\">become</span>: <span class=\"k\">true</span>\n  <span class=\"k\">roles</span>:\n    - <span class=\"k\">role</span>: nginx\n      <span class=\"k\">vars</span>:\n        <span class=\"k\">app_port</span>: <span class=\"n\">8080</span>\n    - <span class=\"k\">role</span>: monitoring_agent</code></pre></figure>\n",
    "<p>Create the skeleton with <code>ansible-galaxy init roles/nginx</code>. Keep roles small and single-purpose; document variables in <code>defaults/main.yml</code>.</p>\n",
    "<h3>Collections and Galaxy</h3>\n",
    "<p>A <strong>collection</strong> packages modules, roles and plugins (for example <code>community.general</code>, <code>amazon.aws</code>, <code>kubernetes.core</code>, <code>ibm.ibm_zos_core</code>).</p>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\"># requirements.yml</span>\n<span class=\"k\">collections</span>:\n  - <span class=\"k\">name</span>: amazon.aws\n  - <span class=\"k\">name</span>: kubernetes.core\n<span class=\"k\">roles</span>:\n  - <span class=\"k\">name</span>: geerlingguy.docker</code></pre></figure>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>ansible-galaxy install -r requirements.yml</code></pre></figure>\n",
    "<p>Use the fully qualified name in tasks, for example <code>ansible.builtin.copy</code>.</p>\n",
    "<h3>Ansible Vault</h3>\n",
    "<p>Vault encrypts secrets so they can live in Git.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>ansible-vault create group_vars/prod/vault.yml      <span class=\"c\"># opens editor, saves encrypted</span>\nansible-vault edit group_vars/prod/vault.yml\nansible-vault encrypt_string <span class=\"s\">'S3cret!'</span> --name <span class=\"s\">'db_password'</span>\nansible-playbook site.yml --ask-vault-pass\nansible-playbook site.yml --vault-password-file ~/.vault_pass   <span class=\"c\"># file must not be in Git</span></code></pre></figure>\n",
    "<p>In CI, supply the password from the platform's secret store. A common convention: <code>vars.yml</code> references <code>db_password: \"{{ vault_db_password }}\"</code> so variable names stay greppable.</p>\n",
    "<h3>Error handling and control</h3>\n",
    "<figure class=\"code\"><figcaption><span>YAML</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>    - <span class=\"k\">name</span>: Try an optional step\n      <span class=\"k\">ansible.builtin.command</span>: /opt/tool --check\n      <span class=\"k\">register</span>: res\n      <span class=\"k\">failed_when</span>: res.rc not in [<span class=\"n\">0</span>, <span class=\"n\">2</span>]\n      <span class=\"k\">changed_when</span>: <span class=\"k\">false</span>\n      <span class=\"k\">ignore_errors</span>: <span class=\"k\">true</span>\n\n    - <span class=\"k\">block</span>:\n        - <span class=\"k\">name</span>: Upgrade app\n          <span class=\"k\">ansible.builtin.command</span>: /opt/upgrade.sh\n      <span class=\"k\">rescue</span>:\n        - <span class=\"k\">name</span>: Roll back\n          <span class=\"k\">ansible.builtin.command</span>: /opt/rollback.sh\n      <span class=\"k\">always</span>:\n        - <span class=\"k\">name</span>: Notify\n          <span class=\"k\">ansible.builtin.debug</span>: msg=<span class=\"s\">\"upgrade finished\"</span></code></pre></figure>\n",
    "<p><code>block</code>, <code>rescue</code> and <code>always</code> work like try, catch and finally.</p>\n",
    "<h3>Testing and linting</h3>\n",
    "<p><code>ansible-lint</code> flags bad practice; <strong>Molecule</strong> tests roles in throw-away containers or VMs: create, converge, verify (idempotence check: a second run must report zero changes), destroy.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>ansible-lint site.yml\nmolecule <span class=\"k\">test</span></code></pre></figure>\n",
    "<h3>Running at scale</h3>\n",
    "<p><strong>AWX</strong> (open source) and <strong>Red Hat Ansible Automation Platform</strong> provide a web UI, role-based access, credentials, scheduling, logs and a REST API. In CI, run playbooks from a pipeline step with a vault password injected. For cloud provisioning, use Terraform; for configuring what runs inside, use Ansible. Many teams call Ansible from Terraform, or use cloud-init and golden images to minimise runtime configuration.</p>\n",
    "<h3>Terraform versus Ansible</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th></th><th>Terraform</th><th>Ansible</th></tr></thead><tbody><tr><td>Strength</td><td>creating and tracking cloud resources</td><td>configuring OS, apps and devices</td></tr><tr><td>State</td><td>keeps a state file</td><td>stateless, checks live system</td></tr><tr><td>Style</td><td>declarative</td><td>declarative modules in ordered tasks</td></tr><tr><td>Typical use</td><td>VPC, VMs, databases, DNS</td><td>install packages, deploy config, orchestrate steps</td></tr></tbody></table></div>\n",
    "<h3>Worked example: a reusable hardening role</h3>\n",
    "<p>Create a <code>hardening</code> role that disables SSH password login, installs unattended security updates and sets file permissions. Apply it to every server group. When the security team updates the standard, you change one role, test with Molecule and run the same playbook everywhere.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Never commit the vault password or an unencrypted secrets file. Add them to <code>.gitignore</code> and use a scan like gitleaks in CI.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> Ansible has an official IBM z/OS core collection that can run JCL, copy datasets and manage jobs, which you will use in the Mainframe DevOps phase.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Role versus collection?\" A role is a reusable set of tasks for one purpose; a collection is a distribution package that can contain many roles, modules and plugins.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Convert your nginx playbook into a role, encrypt a secret with Vault and add a Molecule test that verifies nginx answers on port 80.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D34 = [
  ["What does Vault protect?", "Sensitive variables and files, encrypted so they can be stored in version control."],
  ["What is Molecule used for?", "Testing Ansible roles, including idempotence, in disposable environments."],
  ["How do you keep dry runs safe?", "Use <code>--check --diff</code> before real runs."]
];
