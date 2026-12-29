D.cheats.push({
  "id": "vsam",
  "title": "VSAM and IDCAMS",
  "short": "VSAM and IDCAMS",
  "lead": "The types, parameters and commands for VSAM work.",
  "html": [
    "<h3>Types</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Type</th><th>Access</th><th>Use</th></tr></thead><tbody><tr><td>KSDS</td><td>By unique key</td><td>Master files</td></tr><tr><td>ESDS</td><td>In arrival order</td><td>Logs</td></tr><tr><td>RRDS</td><td>By record number</td><td>Fixed slots</td></tr><tr><td>LDS</td><td>Byte stream</td><td>System and Db2</td></tr></tbody></table></div>\n",
    "<h3>IDCAMS commands</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Command</th><th>Example</th></tr></thead><tbody><tr><td>Define</td><td><code>DEFINE CLUSTER (NAME(x) INDEXED KEYS(10 0) RECORDSIZE(80 80) CYL(1 1) FREESPACE(10 10))</code></td></tr><tr><td>Load or copy</td><td><code>REPRO INDATASET(a) OUTDATASET(b)</code></td></tr><tr><td>List</td><td><code>LISTCAT ENTRIES(x) ALL</code></td></tr><tr><td>Print</td><td><code>PRINT INDATASET(x) CHARACTER COUNT(10)</code></td></tr><tr><td>Delete</td><td><code>DELETE x CLUSTER PURGE</code> then <code>SET MAXCC=0</code></td></tr><tr><td>Repair</td><td><code>VERIFY DATASET(x)</code></td></tr><tr><td>GDG</td><td><code>DEFINE GDG (NAME(x) LIMIT(7) SCRATCH NOEMPTY)</code></td></tr></tbody></table></div>\n",
    "<h3>COBOL clauses</h3>\n",
    "<p><code>ORGANIZATION IS INDEXED</code>, <code>ACCESS MODE IS SEQUENTIAL | RANDOM | DYNAMIC</code>, <code>RECORD KEY IS key</code>, <code>ALTERNATE RECORD KEY IS key WITH DUPLICATES</code>, <code>FILE STATUS IS ws-fs</code>.</p>\n",
    "<h3>Statuses</h3>\n",
    "<p><code>00</code> OK, <code>10</code> end, <code>21</code> key out of sequence, <code>22</code> duplicate key, <code>23</code> not found.</p>"
  ].join("")
});
