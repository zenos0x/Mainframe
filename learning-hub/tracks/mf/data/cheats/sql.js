D.cheats.push({
  "id": "sql",
  "title": "SQL and Db2",
  "short": "SQL and Db2",
  "lead": "The statements and error codes you will meet most often.",
  "html": [
    "<h3>Statements</h3>\n",
    "<figure class=\"code\"><figcaption><span>SQL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">SELECT</span> cols <span class=\"k\">FROM</span> t <span class=\"k\">WHERE</span> cond <span class=\"k\">ORDER</span> <span class=\"k\">BY</span> col <span class=\"k\">FETCH</span> <span class=\"k\">FIRST</span> <span class=\"n\">10</span> <span class=\"k\">ROWS</span> <span class=\"k\">ONLY</span>;\n<span class=\"k\">INSERT</span> <span class=\"k\">INTO</span> t (c1, c2) <span class=\"k\">VALUES</span> (<span class=\"n\">1</span>, <span class=\"s\">'x'</span>);\n<span class=\"k\">UPDATE</span> t <span class=\"k\">SET</span> c1 = <span class=\"n\">2</span> <span class=\"k\">WHERE</span> <span class=\"k\">key</span> = <span class=\"n\">1</span>;\n<span class=\"k\">DELETE</span> <span class=\"k\">FROM</span> t <span class=\"k\">WHERE</span> <span class=\"k\">key</span> = <span class=\"n\">1</span>;</code></pre></figure>\n",
    "<h3>Embedded SQL checklist</h3>\n",
    "<ol><li><code>EXEC SQL INCLUDE SQLCA END-EXEC.</code></li><li>Host variables with a colon prefix (<code>:HV-ID</code>), plus indicator variables for nullable columns.</li><li>Test <code>SQLCODE</code> after <strong>every</strong> statement.</li><li>Cursors: DECLARE, OPEN, FETCH until <code>+100</code>, CLOSE.</li><li>Precompile, compile, link, then bind; run with <code>DSN</code> / <code>RUN PROGRAM</code>.</li></ol>\n",
    "<h3>SQLCODE quick list</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>SQLCODE</th><th>Meaning</th></tr></thead><tbody><tr><td><code>0</code></td><td>Success</td></tr><tr><td><code>+100</code></td><td>No row found / end of cursor</td></tr><tr><td><code>-104</code></td><td>Syntax error</td></tr><tr><td><code>-204</code></td><td>Object not defined</td></tr><tr><td><code>-305</code></td><td>NULL returned and no indicator variable</td></tr><tr><td><code>-530</code></td><td>Foreign key violation</td></tr><tr><td><code>-803</code></td><td>Duplicate key</td></tr><tr><td><code>-811</code></td><td>Singleton SELECT returned more than one row</td></tr><tr><td><code>-818</code></td><td>Program and bound package timestamp mismatch</td></tr><tr><td><code>-904</code></td><td>Resource unavailable</td></tr><tr><td><code>-911</code></td><td>Deadlock or timeout, unit of work rolled back</td></tr><tr><td><code>-913</code></td><td>Deadlock or timeout, no rollback</td></tr></tbody></table></div>\n",
    "<h3>Isolation</h3>\n",
    "<p>UR uncommitted read, CS cursor stability, RS read stability, RR repeatable read (increasing protection).</p>"
  ].join("")
});
