// D57: Certifications roadmap
D.lessons.D57 = {
  "title": "Certifications roadmap",
  "summary": "Which certificates are worth the time and money for DevOps, cloud, Kubernetes and mainframe roles, in what order.",
  "lead": "Certificates do not replace projects, but they pass résumé filters, structure your learning and signal commitment. Pick a few that match your target roles. Exam names and codes change, so confirm details on the vendor site before booking.",
  "html": [
    "<h3>Recommended order for your plan</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>When</th><th>Certificate</th><th>Why</th></tr></thead><tbody><tr><td>Weeks 4 to 8</td><td><strong>Linux foundation level</strong> (for example LFCS or CompTIA Linux+, optional)</td><td>proves hands-on Linux</td></tr><tr><td>Weeks 17 to 20</td><td><strong>One cloud associate</strong>: AWS Certified Solutions Architect Associate (most requested), or Microsoft AZ-104 (Azure Administrator), or Google Associate Cloud Engineer</td><td>cloud credibility</td></tr><tr><td>Weeks 15 to 16</td><td><strong>HashiCorp Terraform Associate</strong></td><td>quick win, widely recognised</td></tr><tr><td>Weeks 14 to 19</td><td><strong>CKA (Certified Kubernetes Administrator)</strong>; <strong>CKAD</strong> if developer-leaning</td><td>hands-on, performance-based, highly respected</td></tr><tr><td>After placement or before, if time</td><td>AWS DevOps Engineer Professional, Microsoft AZ-400 (DevOps Engineer Expert), CKS (security), Google Professional Cloud DevOps Engineer</td><td>senior signals</td></tr><tr><td>Optional</td><td>Foundational exams: AWS Cloud Practitioner, Azure AZ-900, Google Cloud Digital Leader</td><td>confidence builders, cheap, fast</td></tr><tr><td>Mainframe differentiator</td><td>IBM Z skills badges (Z Xplore), Open Mainframe Project and IBM training on DBB and Zowe, Broadcom or other vendor tool certificates relevant to your employer</td><td>proves the niche</td></tr></tbody></table></div>\n",
    "<p>Target <strong>three</strong> meaningful certificates in six months, not ten. A realistic set: a cloud associate, Terraform Associate and CKA, plus mainframe badges.</p>\n",
    "<h3>How exams work</h3>\n",
    "<ul><li><strong>Multiple choice</strong> (AWS, Azure, Terraform): study guide, official practice questions and a reputable practice-exam provider; read the exam objectives document and tick off each line.</li><li><strong>Performance based</strong> (CKA, CKAD, CKS): you solve tasks in a live terminal against the clock. Practise speed: aliases, <code>kubectl explain</code>, generating YAML with <code>--dry-run=client -o yaml</code>, and the allowed documentation navigation. Use Killer.sh simulators (included with the exam) and Killercoda labs.</li></ul>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>alias k=<span class=\"k\">kubectl</span>\n<span class=\"k\">export</span> <span class=\"k\">do</span>=<span class=\"s\">\"--dry-run=client -o yaml\"</span>\nk run web --image=nginx $<span class=\"k\">do</span> &gt; pod.yaml\nk create deployment api --image=nginx --replicas=<span class=\"n\">3</span> $<span class=\"k\">do</span> &gt; dep.yaml</code></pre></figure>\n",
    "<h3>Study technique</h3>\n",
    "<ol><li>Read objectives and score yourself red, amber or green.</li><li>Learn by doing: every objective should have a lab you ran yourself.</li><li>Use spaced repetition (flashcards) for service names and limits.</li><li>Take timed practice tests; review every wrong answer until you can explain it.</li><li>Book the exam date early (3 to 4 weeks ahead) to create a deadline.</li><li>Rest the day before.</li></ol>\n",
    "<h3>Costs and employer support</h3>\n",
    "<p>Fees range from about a hundred to a few hundred dollars per exam, with free retake offers or discounts occasionally available. Ask your employer about certification reimbursement and vouchers; cloud and Kubernetes vendors often run training programmes and discounts.</p>\n",
    "<h3>Worked example: a 24-week schedule</h3>\n",
    "<p>Weeks 1 to 14 learn core skills; weeks 15 and 16 take Terraform Associate (about 25 hours of focused study); weeks 17 to 20 prepare for the cloud associate with labs from the cloud lessons; CKA preparation overlaps weeks 14 to 21 with daily short practice; book exams for weeks 16, 20 and 22.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Brain-dump sites that sell real exam questions violate exam agreements and can get you banned. Learn the material properly.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Which certification matters most to you and why?\" Name one with your reasoning: for example CKA because it proves hands-on Kubernetes under time pressure, tied to the project you built.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Pick your three certificates, their exam objective documents, booking dates and weekly study blocks, and put them in your weekly plan.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D57 = [
  ["Which exams are performance based?", "The Kubernetes CKA, CKAD and CKS, where tasks are solved in a live terminal."],
  ["Why book the exam date early?", "A fixed date creates a deadline and prevents endless preparation."],
  ["What matters more to hiring managers, certificates or projects?", "Projects show applied skill; certificates help pass screening. Use both."]
];
