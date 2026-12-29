// T38: VSAM organizations
D.lessons.T38 = {
  "title": "VSAM organizations",
  "summary": "VSAM offers four dataset organisations; knowing when to use each is a favourite interview topic.",
  "lead": "VSAM offers four dataset organisations; knowing when to use each is a favourite interview topic.",
  "html": [
    "<p><strong>VSAM</strong> (Virtual Storage Access Method) stores records with built-in indexing or addressing, and is used by applications, CICS and the system catalogs.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Type</th><th>Full name</th><th>Access</th><th>Typical use</th></tr></thead><tbody><tr><td><strong>KSDS</strong></td><td>Key-sequenced</td><td>By unique key, sequentially or randomly</td><td>Master files such as customers or accounts</td></tr><tr><td><strong>ESDS</strong></td><td>Entry-sequenced</td><td>In the order written, or by RBA</td><td>Logs and journals</td></tr><tr><td><strong>RRDS</strong></td><td>Relative-record</td><td>By relative record number</td><td>Fixed slots, simple lookups</td></tr><tr><td><strong>LDS</strong></td><td>Linear</td><td>As a byte-stream</td><td>Db2 and system use</td></tr></tbody></table></div>\n",
    "<h3>Structure</h3>\n",
    "<p>A <strong>KSDS cluster</strong> has a <strong>data component</strong> (the records) and an <strong>index component</strong> (the keys and pointers). The key is unique and a fixed length at a fixed position, and <strong>you cannot change the key</strong> when updating a record.</p>\n",
    "<h3>Addressing terms</h3>\n",
    "<ul><li><strong>RBA</strong> (relative byte address) is the offset from the start of an ESDS or KSDS data component.</li><li><strong>RRN</strong> (relative record number) is the slot number in an RRDS.</li></ul>\n",
    "<h3>Choosing</h3>\n",
    "<ul><li>Need quick lookups by key? <strong>KSDS</strong>.</li><li>Appending records in time order and reading them in the same order? <strong>ESDS</strong>.</li><li>Records addressed by a small integer? <strong>RRDS</strong>.</li></ul>\n",
    "<p>VSAM is also the home of the catalogs and many CICS files. Alternate indexes (see that topic) add other search keys to a KSDS.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> You cannot load a KSDS with records that are not in ascending key order when using standard load methods, and the key cannot be changed with <code>REWRITE</code>.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"KSDS versus ESDS versus RRDS?\" Give one example use for each.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Draw a small KSDS with five records and trace how a random read by key finds a record.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T38 = [
  ["Which VSAM type is accessed by a unique key?", "KSDS."],
  ["Can you change the key of a record when you rewrite it in a KSDS?", "No."],
  ["What is an RBA?", "Relative byte address: the offset from the start of the data."]
];
