D.cheats.push({
  "id": "cics",
  "title": "CICS",
  "short": "CICS",
  "lead": "The commands, conditions and transactions to keep at hand.",
  "html": [
    "<h3>Commands</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Task</th><th>Command</th></tr></thead><tbody><tr><td>Show a screen</td><td><code>EXEC CICS SEND MAP('m') MAPSET('s') FROM(mapO) ERASE END-EXEC</code></td></tr><tr><td>Read a screen</td><td><code>EXEC CICS RECEIVE MAP('m') MAPSET('s') INTO(mapI) END-EXEC</code></td></tr><tr><td>Call a program</td><td><code>EXEC CICS LINK PROGRAM('p') COMMAREA(a) END-EXEC</code></td></tr><tr><td>Transfer</td><td><code>EXEC CICS XCTL PROGRAM('p') END-EXEC</code></td></tr><tr><td>Finish, restart later</td><td><code>EXEC CICS RETURN TRANSID('t') COMMAREA(a) END-EXEC</code></td></tr><tr><td>End for good</td><td><code>EXEC CICS RETURN END-EXEC</code></td></tr><tr><td>Read a record</td><td><code>EXEC CICS READ FILE('f') INTO(rec) RIDFLD(key) RESP(r) END-EXEC</code></td></tr><tr><td>Update</td><td><code>READ ... UPDATE</code> then <code>REWRITE FILE('f') FROM(rec)</code></td></tr><tr><td>Commit</td><td><code>EXEC CICS SYNCPOINT END-EXEC</code></td></tr></tbody></table></div>\n",
    "<h3>Responses</h3>\n",
    "<p><code>DFHRESP(NORMAL)</code>, <code>NOTFND</code>, <code>DUPREC</code>, <code>ENDFILE</code>, <code>MAPFAIL</code>, <code>PGMIDERR</code>, <code>INVREQ</code>, <code>LENGERR</code>, <code>NOTOPEN</code>.</p>\n",
    "<h3>Transactions</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Transaction</th><th>Use</th></tr></thead><tbody><tr><td><code>CESN</code> / <code>CESF LOGOFF</code></td><td>Sign on / off</td></tr><tr><td><code>CEMT INQUIRE ...</code></td><td>Inspect resources</td></tr><tr><td><code>CEMT SET PROGRAM(p) NEWCOPY</code></td><td>Load a new version</td></tr><tr><td><code>CEDF</code></td><td>Step through a transaction</td></tr><tr><td><code>CECI</code></td><td>Run commands interactively</td></tr><tr><td><code>CEDA</code></td><td>Define resources</td></tr><tr><td><code>CEBR</code></td><td>Browse TS queues</td></tr></tbody></table></div>\n",
    "<h3>Abends</h3>\n",
    "<p><code>ASRA</code> program check, <code>ASRB</code> OS abend, <code>AICA</code> runaway, <code>AEI0</code> program not found, <code>AEI9</code> unhandled MAPFAIL.</p>"
  ].join("")
});
