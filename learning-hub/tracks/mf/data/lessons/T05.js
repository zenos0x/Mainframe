// T05: Why mainframes exist
D.lessons.T05 = {
  "title": "Why mainframes exist",
  "summary": "Mainframes handle enormous volumes of critical transactions with extreme reliability, which is why banks, insurers and airlines still depend on them.",
  "lead": "Mainframes handle enormous volumes of critical transactions with extreme reliability, which is why banks, insurers and airlines still depend on them.",
  "html": [
    "<p>A <strong>mainframe</strong> is a large, highly reliable server designed to process very high volumes of transactions and data at once. IBM Z is the main family in use today, running the <strong>z/OS</strong> operating system.</p>\n",
    "<h3>What makes them different</h3>\n",
    "<ul><li><strong>Reliability, availability and serviceability (RAS):</strong> components are redundant, and parts can often be repaired or upgraded without stopping work.</li><li><strong>Throughput:</strong> designed for massive I/O and thousands of simultaneous transactions.</li><li><strong>Security:</strong> strong built-in access control (RACF and similar), encryption support and auditing.</li><li><strong>Backward compatibility:</strong> programs written decades ago still run, which protects huge investments in business logic.</li><li><strong>Scalability:</strong> capacity grows within one machine and across machines in a cluster.</li></ul>\n",
    "<h3>Typical workloads</h3>\n",
    "<p>Core banking, card and payment processing, insurance policy and claims systems, airline reservations, retail inventory, tax and government records.</p>\n",
    "<h3>Batch versus online</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th></th><th>Batch</th><th>Online (transaction)</th></tr></thead><tbody><tr><td>Interaction</td><td>None; runs unattended</td><td>Interactive; a user waits</td></tr><tr><td>Volume</td><td>Millions of records at once</td><td>One transaction at a time, many in parallel</td></tr><tr><td>Typical tools</td><td>JCL, COBOL, SORT, DB2</td><td>CICS, IMS, MQ</td></tr><tr><td>Example</td><td>End-of-day interest calculation</td><td>Checking a balance at an ATM</td></tr></tbody></table></div>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Why are mainframes still used?\" Answer with reliability, security, throughput and the cost and risk of rewriting decades of working business logic.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> In your own words, write one paragraph explaining batch versus online processing using a bank as the example.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T05 = [
  ["Name three reasons mainframes are still used.", "Reliability, very high transaction throughput, strong security, backward compatibility and the cost and risk of rewriting working business logic."],
  ["Give one example each of batch and online work.", "Batch: end-of-day interest calculation. Online: checking a balance at an ATM."],
  ["What does RAS stand for?", "Reliability, availability, serviceability."]
];
