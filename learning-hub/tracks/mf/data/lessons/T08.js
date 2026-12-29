// T08: Datasets and catalogs
D.lessons.T08 = {
  "title": "Datasets and catalogs",
  "summary": "On z/OS a \"file\" is a dataset; knowing the types, names and record formats is essential for JCL, COBOL and utilities.",
  "lead": "On z/OS a \"file\" is a dataset; knowing the types, names and record formats is essential for JCL, COBOL and utilities.",
  "html": [
    "<h3>Naming rules</h3>\n",
    "<p>A dataset name is made of <strong>qualifiers</strong> separated by periods. Each qualifier is 1 to 8 characters, starting with a letter or a national character (<code>@ # $</code>); the whole name can be up to 44 characters. By convention the first qualifier is the <strong>high-level qualifier (HLQ)</strong>, often your user ID: <code>USER01.COBOL.SOURCE</code>.</p>\n",
    "<h3>Organisations</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Type</th><th>Also called</th><th>Description</th></tr></thead><tbody><tr><td><strong>PS</strong></td><td>Sequential</td><td>Records read and written in order</td></tr><tr><td><strong>PDS / PDSE</strong></td><td>Library, partitioned</td><td>A directory plus named <strong>members</strong> (such as source or JCL); PDSE improves on PDS by removing the need to compress</td></tr><tr><td><strong>VSAM</strong></td><td>KSDS/ESDS/RRDS</td><td>Indexed or direct-access files</td></tr><tr><td><strong>zFS/HFS</strong></td><td>USS file</td><td>Unix-style files, not datasets</td></tr></tbody></table></div>\n",
    "<p>Members are addressed as <code>USER01.COBOL.SOURCE(HELLO)</code>.</p>\n",
    "<h3>Record format and size</h3>\n",
    "<ul><li><strong>RECFM</strong>: <code>F</code> fixed, <code>FB</code> fixed blocked, <code>V</code> variable, <code>VB</code> variable blocked, <code>U</code> undefined.</li><li><strong>LRECL</strong>: logical record length (80 for card-image source).</li><li><strong>BLKSIZE</strong>: physical block size; blocking packs many records into one block to cut I/O. Modern practice is <code>BLKSIZE=0</code> so the system picks an efficient size (for example 27920 for LRECL 80).</li></ul>\n",
    "<h3>Catalogs and VTOC</h3>\n",
    "<p>The <strong>catalog</strong> maps a dataset name to the volume where it lives, so you refer to datasets by name only. The <strong>VTOC</strong> on each volume lists what is physically on that volume. A <strong>master catalog</strong> and <strong>user catalogs</strong> hold the entries; <code>LISTCAT</code> (an IDCAMS command) reads them.</p>\n",
    "<h3>Worked example: how much space does a file need?</h3>\n",
    "<p>A file holds 1,000,000 records with <code>RECFM=FB,LRECL=80,BLKSIZE=27920</code>.</p>\n",
    "<ol><li>Records per block: 27920 / 80 = <strong>349</strong>.</li><li>Blocks needed: 1,000,000 / 349 = 2865.3, so <strong>2866</strong> blocks.</li><li>On a 3390-type disk, two blocks of this size fit on a track, so about <strong>1433 tracks</strong>.</li><li>A cylinder is 15 tracks, so about <strong>96 cylinders</strong> (1433 / 15 = 95.5).</li></ol>\n",
    "<p>That gives <code>SPACE=(CYL,(96,10),RLSE)</code> as a reasonable first allocation, with a secondary amount for growth. The figures are approximate and assume a 3390-type device, but the method (records per block, blocks, tracks, cylinders) is the one used everywhere.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Mixing up LRECL and RECFM when reading a file is a classic cause of garbled data and S0C7 abends. Always confirm them with ISPF option 3.2 or 3.4.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Be ready to explain PS versus PDS versus VSAM, and what <code>RECFM=FB,LRECL=80</code> means.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Allocate a PS dataset and a PDS with three members, then view their attributes in ISPF 3.4.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T08 = [
  ["What is the maximum length of one qualifier in a dataset name?", "Eight characters (the whole name can be 44)."],
  ["What does <code>RECFM=FB,LRECL=80</code> mean?", "Fixed-length blocked records, each 80 bytes long."],
  ["What does the catalog do that the VTOC does not?", "The catalog maps a dataset name to its volume so you can refer to it by name; the VTOC only lists what is on one volume."]
];
