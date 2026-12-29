// T39: Control intervals and control areas
D.lessons.T39 = {
  "title": "Control intervals and control areas",
  "summary": "VSAM stores data in control intervals grouped into control areas; free space and splits explain most of its performance behaviour.",
  "lead": "VSAM stores data in control intervals grouped into control areas; free space and splits explain most of its performance behaviour.",
  "html": [
    "<h3>Layout</h3>\n",
    "<ul><li>A <strong>control interval (CI)</strong> is the unit VSAM reads and writes: sizes from 512 bytes up to 32 KB, with 4 KB common. A CI contains records, free space, record descriptors and a control-interval descriptor.</li><li>A <strong>control area (CA)</strong> is a group of CIs, and the unit of space allocation.</li></ul>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>CONTROL AREA\n+---------+---------+---------+---------+\n|  CI 1   |  CI 2   |  CI 3   |  CI 4   |\n+---------+---------+---------+---------+\nCI = [records ...][free space][descriptors]</code></pre></figure>\n",
    "<h3>Free space</h3>\n",
    "<p><code>FREESPACE(ci-percent ca-percent)</code> leaves room for inserts: for example <code>FREESPACE(10 10)</code> reserves 10 percent of each CI and 10 percent of the CIs in each CA.</p>\n",
    "<h3>Splits</h3>\n",
    "<ul><li><strong>CI split:</strong> an insert finds no room in the target CI, so VSAM moves about half its records into a free CI in the same area.</li><li><strong>CA split:</strong> no free CI is left in the area, so VSAM allocates a new CA and moves about half the area's CIs.</li></ul>\n",
    "<p>Splits are normal but slow, and they degrade sequential performance and leave data physically out of order.</p>\n",
    "<h3>Keeping files healthy</h3>\n",
    "<p>Allocate enough free space for the expected insert pattern, watch the number of extents and splits with <code>LISTCAT</code>, and reorganise heavily updated files periodically by unloading with <code>REPRO</code> and reloading into a new cluster.</p>\n",
    "<h3>Index levels</h3>\n",
    "<p>A KSDS index has a <strong>sequence set</strong> (lowest level, pointing to CIs) and optionally higher-level <strong>index sets</strong>. Fewer levels mean fewer I/Os per read.</p>\n",
    "<h3>Worked example: a CI split</h3>\n",
    "<p>A control interval is full and holds keys 10, 20, 30 and 40. Key 25 is inserted.</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>Before:   CI 1: [10] [20] [30] [40]            (no free space)\n\nAfter:    CI 1: [10] [20] [25] ......          (free space again)\n          CI 2: [30] [40] ..........           (new CI in the same area)</code></pre></figure>\n",
    "<p>VSAM moves about half the records to a free CI in the same control area and updates the index. The data is now physically out of order (CI 2 may sit after CI 5), which slows sequential reads, but logically the key order is kept by the index. If no free CI exists in the area, a control-area split happens instead, which is more expensive.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is a CI split and a CA split?\" Give the trigger and effect.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Define a KSDS with <code>FREESPACE(0 0)</code>, load it, insert many records randomly, and compare the split counts in <code>LISTCAT</code> with a version defined using <code>FREESPACE(20 20)</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T39 = [
  ["What is a CI split?", "Inserting into a full control interval moves about half its records into a free CI in the same area."],
  ["What does <code>FREESPACE(10 10)</code> mean?", "Leave 10 percent of each CI and 10 percent of the CIs in each CA free."],
  ["How do you reorganise a KSDS?", "Unload with <code>REPRO</code>, delete and redefine, then reload."]
];
