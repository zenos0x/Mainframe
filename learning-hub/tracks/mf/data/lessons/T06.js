// T06: IBM Z hardware overview
D.lessons.T06 = {
  "title": "IBM Z hardware overview",
  "summary": "You do not need to be a hardware expert, but you should know the vocabulary: processors, LPARs, channels, DASD and Parallel Sysplex.",
  "lead": "You do not need to be a hardware expert, but you should know the vocabulary: processors, LPARs, channels, DASD and Parallel Sysplex.",
  "html": [
    "<h3>Processors</h3>\n",
    "<ul><li><strong>CP (central processor):</strong> runs general workloads and is what most software licences are based on.</li><li><strong>Specialty engines:</strong> <strong>zIIP</strong> offloads eligible work (for example parts of Db2 and Java workloads), and <strong>IFL</strong> runs Linux. Offloading reduces cost on the general processors.</li></ul>\n",
    "<h3>LPAR</h3>\n",
    "<p>An <strong>LPAR (logical partition)</strong> is a slice of the machine that runs its own operating system image. The firmware hypervisor (PR/SM) shares processors and memory among LPARs. One physical machine commonly hosts several LPARs, such as production, test and development.</p>\n",
    "<h3>Storage and I/O</h3>\n",
    "<ul><li><strong>DASD</strong> (direct access storage device) is the mainframe term for disk. Disks are attached through <strong>channels</strong>, the high-speed paths between the processor and storage.</li><li>Volumes are identified by a <strong>volume serial</strong> (VOLSER) and hold a <strong>VTOC</strong> (volume table of contents) listing the datasets on them.</li><li><strong>Tape</strong> (physical or virtual) is still used for backups and archives.</li></ul>\n",
    "<h3>Clustering</h3>\n",
    "<p>A <strong>Parallel Sysplex</strong> links several z/OS systems so they behave like one: workloads are shared, and if one system fails the others carry on. A <strong>Coupling Facility</strong> provides shared memory for locking and caching between systems.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is an LPAR?\" and \"What is a sysplex?\" are common concept questions. A short, correct definition is enough.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Draw a simple diagram showing one machine with three LPARs, DASD attached by channels and a second machine joined in a sysplex.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T06 = [
  ["What is an LPAR?", "A logical partition of a machine that runs its own operating system image."],
  ["What does a zIIP do?", "It is a specialty processor that takes over eligible work (such as parts of Db2 and Java workloads) so the general processors, and licence costs, are relieved."],
  ["What is a Parallel Sysplex?", "A cluster of z/OS systems that share work and data and keep running if one member fails."]
];
