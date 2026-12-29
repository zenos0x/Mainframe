// T36: Commit, locking and isolation
D.lessons.T36 = {
  "title": "Commit, locking and isolation",
  "summary": "Db2 groups changes into units of work and locks the data they touch; knowing the trade-offs keeps batch jobs correct and fast.",
  "lead": "Db2 groups changes into units of work and locks the data they touch; knowing the trade-offs keeps batch jobs correct and fast.",
  "html": [
    "<h3>Unit of work</h3>\n",
    "<p>A <strong>unit of work</strong> is a set of changes that succeed or fail together. <code>COMMIT</code> makes them permanent and releases locks; <code>ROLLBACK</code> undoes everything since the last commit.</p>\n",
    "<h3>Locks</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Lock</th><th>Purpose</th></tr></thead><tbody><tr><td><strong>Share (S)</strong></td><td>Reading; others may read too</td></tr><tr><td><strong>Update (U)</strong></td><td>Reading with intent to update</td></tr><tr><td><strong>Exclusive (X)</strong></td><td>Changing; no one else may read or change (apart from uncommitted read)</td></tr></tbody></table></div>\n",
    "<p>Locks can be taken on rows, pages or whole table spaces. If a program holds too many, Db2 may escalate to a larger lock.</p>\n",
    "<h3>Isolation levels</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Level</th><th>Name</th><th>Behaviour</th></tr></thead><tbody><tr><td><strong>UR</strong></td><td>Uncommitted read</td><td>Reads without locks and may see uncommitted data</td></tr><tr><td><strong>CS</strong></td><td>Cursor stability</td><td>Holds a lock only while on the current row or page</td></tr><tr><td><strong>RS</strong></td><td>Read stability</td><td>Locks rows that qualified until commit</td></tr><tr><td><strong>RR</strong></td><td>Repeatable read</td><td>Locks everything it reads until commit</td></tr></tbody></table></div>\n",
    "<p>Higher isolation gives more consistency but fewer users working at once.</p>\n",
    "<h3>Deadlocks and timeouts</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>SQLCODE</th><th>Meaning</th></tr></thead><tbody><tr><td><code>-911</code></td><td>Deadlock or timeout; the unit of work was <strong>rolled back</strong></td></tr><tr><td><code>-913</code></td><td>Deadlock or timeout; <strong>no</strong> rollback was done</td></tr></tbody></table></div>\n",
    "<h3>Commit strategy in batch</h3>\n",
    "<p>Commit every few hundred or thousand updates so locks are released and the log does not grow without bound. Use <code>WITH HOLD</code> cursors and keep track of the last processed key, so a restart can continue where the job stopped instead of from the beginning.</p>\n",
    "<h3>Worked example: what another user sees</h3>\n",
    "<p>Job A updates a balance from 1000 to 1500 but has <strong>not</strong> committed yet. Job B reads the same row.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Job B isolation</th><th>What B experiences</th></tr></thead><tbody><tr><td>UR (uncommitted read)</td><td>Reads 1500 straight away, even though A may still roll back</td></tr><tr><td>CS (cursor stability)</td><td>Waits for A to commit or roll back, then reads the final value</td></tr><tr><td>RS or RR</td><td>Also waits, and keeps its own locks until it commits</td></tr></tbody></table></div>\n",
    "<p>If A rolls back, a UR reader has used a value (1500) that never officially existed. If A takes too long, B's wait ends in a timeout with <code>-911</code> or <code>-913</code>. This is the trade-off between consistency and concurrency.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> One long unit of work updating millions of rows holds locks for the whole run and can block online users or fill the log.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What are the isolation levels?\" and \"How would you design a batch update so it can restart?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Write an update program that commits every 500 rows and writes the last key processed to a checkpoint file.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T36 = [
  ["What is the difference between <code>-911</code> and <code>-913</code>?", "<code>-911</code> rolled back the unit of work; <code>-913</code> did not."],
  ["What is the least strict isolation level?", "UR (uncommitted read)."],
  ["Why commit every few hundred rows in batch?", "To release locks and avoid an enormous unit of work that blocks users or fills the log."]
];
