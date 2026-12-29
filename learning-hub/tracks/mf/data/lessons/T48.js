// T48: Temporary storage and transient data queues
D.lessons.T48 = {
  "title": "Temporary storage and transient data queues",
  "summary": "Queues let CICS programs and tasks store and share data; temporary storage is flexible and rereadable, transient data is read once.",
  "lead": "Queues let CICS programs and tasks store and share data; temporary storage is flexible and rereadable, transient data is read once.",
  "html": [
    "<h3>Temporary storage (TS)</h3>\n",
    "<p>A <strong>TS queue</strong> holds numbered items that you can read in any order, read again and update.</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> WRITEQ TS QUEUE(<span class=\"s\">'CUSTPAGE'</span>)\n                     <span class=\"k\">FROM</span>(WS-PAGE) LENGTH(LENGTH OF WS-PAGE)\n                     ITEM(WS-ITEM) RESP(WS-RESP)\n           <span class=\"k\">END-EXEC</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> READQ TS QUEUE(<span class=\"s\">'CUSTPAGE'</span>)\n                     <span class=\"k\">INTO</span>(WS-PAGE) ITEM(<span class=\"n\">2</span>) RESP(WS-RESP)\n           <span class=\"k\">END-EXEC</span>\n           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> DELETEQ TS QUEUE(<span class=\"s\">'CUSTPAGE'</span>) <span class=\"k\">END-EXEC</span></code></pre></figure>\n",
    "<p>Uses: paging results across screens, holding state between pseudo-conversational runs, passing data between tasks. Queues live in main or auxiliary storage, names are up to 16 characters, and a name often includes the terminal ID (<code>'PG' + EIBTRMID</code>) so users do not share queues. Delete queues you no longer need.</p>\n",
    "<h3>Transient data (TD)</h3>\n",
    "<p>A <strong>TD queue</strong> is read in order, and a record read is <strong>removed</strong> (destructive read).</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><strong>Intrapartition</strong></td><td>Held inside CICS; can <strong>trigger</strong> a transaction to start when enough data arrives</td></tr><tr><td><strong>Extrapartition</strong></td><td>A sequential dataset outside CICS (for example, a log or report file)</td></tr></tbody></table></div>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">EXEC</span> <span class=\"k\">CICS</span> WRITEQ TD QUEUE(<span class=\"s\">'ERRL'</span>) <span class=\"k\">FROM</span>(WS-ERR-MSG)\n                     LENGTH(LENGTH OF WS-ERR-MSG)\n           <span class=\"k\">END-EXEC</span></code></pre></figure>\n",
    "<h3>Comparison</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th></th><th>TS</th><th>TD</th></tr></thead><tbody><tr><td>Access</td><td>By item number, repeatedly</td><td>Strictly in order, once</td></tr><tr><td>Updating items</td><td>Yes (<code>REWRITE</code>)</td><td>No</td></tr><tr><td>Typical use</td><td>Scratch data, paging</td><td>Logging, work queues</td></tr></tbody></table></div>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Leaving TS queues behind fills storage; always delete them when the user ends the session.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"TS versus TD queues?\" Use the comparison table.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Build a paged list using a TS queue so PF7 and PF8 move between pages without re-reading the file.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T48 = [
  ["Which queue type can be read repeatedly by item number?", "Temporary storage (TS)."],
  ["Which queue type is read once, destructively?", "Transient data (TD)."],
  ["Why include the terminal ID in a TS queue name?", "So different users do not share the same queue."]
];
