// T30: DB2 architecture
D.lessons.T30 = {
  "title": "DB2 architecture",
  "summary": "Db2 for z/OS is the relational database most mainframe applications use; you need the vocabulary of its objects and address spaces.",
  "lead": "Db2 for z/OS is the relational database most mainframe applications use; you need the vocabulary of its objects and address spaces.",
  "html": [
    "<h3>Subsystem and address spaces</h3>\n",
    "<p>A Db2 <strong>subsystem</strong> (named, for example, <code>DB2P</code>) is a set of address spaces working together:</p>\n",
    "<ul><li><strong>DBM1:</strong> database services, buffer pools and data access.</li><li><strong>MSTR (system services):</strong> logging, recovery and startup/shutdown.</li><li><strong>DIST:</strong> distributed access from other systems.</li><li><strong>IRLM:</strong> the lock manager.</li></ul>\n",
    "<p>Many shops run Db2 <strong>data sharing</strong>, where several subsystems on a sysplex share the same data for availability and scale.</p>\n",
    "<h3>Objects</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Object</th><th>Purpose</th></tr></thead><tbody><tr><td><strong>Storage group</strong></td><td>Disk volumes where data is stored</td></tr><tr><td><strong>Database</strong></td><td>A logical grouping of table spaces and indexes</td></tr><tr><td><strong>Table space</strong></td><td>The physical container for one or more tables</td></tr><tr><td><strong>Table</strong></td><td>The data, in rows and columns</td></tr><tr><td><strong>Index</strong></td><td>Ordered pointers that speed up access and can enforce uniqueness</td></tr><tr><td><strong>View</strong></td><td>A stored query shown as a table</td></tr></tbody></table></div>\n",
    "<p>Data is stored in <strong>pages</strong> (4 KB, 8 KB, 16 KB or 32 KB) cached in <strong>buffer pools</strong> (BP0, BP1, ...). Changes are written first to the <strong>log</strong>, which allows recovery.</p>\n",
    "<h3>Catalog and directory</h3>\n",
    "<p>The <strong>catalog</strong> (<code>SYSIBM</code> tables such as <code>SYSIBM.SYSTABLES</code> and <code>SYSIBM.SYSCOLUMNS</code>) describes every object and is itself queryable with SQL. The <strong>directory</strong> holds internal information used by Db2.</p>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> NAME, CREATOR, COLCOUNT\n  <span class=\"k\">FROM</span> SYSIBM.SYSTABLES\n <span class=\"k\">WHERE</span> CREATOR = <span class=\"s\">'MYUSER'</span>;</code></pre></figure>\n",
    "<h3>How a program uses Db2</h3>\n",
    "<p>Application programs issue SQL; a <strong>plan</strong> or <strong>package</strong> (created by the bind process) holds the prepared access path; Db2 checks authority, then reads or changes data through the buffer pool and logs the change.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is the Db2 catalog?\" and \"What does the lock manager do?\" Short, accurate definitions are enough for entry-level roles.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> On your practice system, query <code>SYSIBM.SYSTABLES</code> for your own tables and <code>SYSIBM.SYSINDEXES</code> for their indexes.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T30 = [
  ["What is stored in the Db2 catalog?", "Descriptions of all Db2 objects, in <code>SYSIBM</code> tables."],
  ["What is a table space?", "The physical container for one or more tables."],
  ["What does IRLM do?", "It is the lock manager."]
];
