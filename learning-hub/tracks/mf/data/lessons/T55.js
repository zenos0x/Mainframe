// T55: IBM MQ basics
D.lessons.T55 = {
  "title": "IBM MQ basics",
  "summary": "MQ passes messages between applications reliably and asynchronously, so systems can talk even when one is busy or down.",
  "lead": "MQ passes messages between applications reliably and asynchronously, so systems can talk even when one is busy or down.",
  "html": [
    "<p><strong>IBM MQ</strong> is messaging middleware. One program <strong>puts</strong> a message on a <strong>queue</strong>; another <strong>gets</strong> it later. The sender does not wait for the receiver.</p>\n",
    "<h3>Key concepts</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td><strong>Queue manager</strong></td><td>The MQ server that owns queues</td></tr><tr><td><strong>Local queue</strong></td><td>A queue that stores messages on this queue manager</td></tr><tr><td><strong>Remote / alias / model queue</strong></td><td>A pointer to a queue elsewhere, another name for a queue, or a template for dynamic queues</td></tr><tr><td><strong>Channel</strong></td><td>The connection between queue managers</td></tr><tr><td><strong>Message</strong></td><td>A descriptor (MQMD) with properties, plus the data</td></tr><tr><td><strong>Persistent message</strong></td><td>Written to disk so it survives a restart</td></tr><tr><td><strong>Dead-letter queue</strong></td><td>Where undeliverable messages go</td></tr></tbody></table></div>\n",
    "<h3>The programming calls (MQI)</h3>\n",
    "<p><code>MQCONN</code> connect to the queue manager, <code>MQOPEN</code> open a queue, <code>MQPUT</code> send a message, <code>MQGET</code> receive one, <code>MQCLOSE</code> close the queue and <code>MQDISC</code> disconnect. In COBOL, each is a <code>CALL</code>, with a completion code and reason code returned.</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">CALL</span> <span class=\"s\">'MQOPEN'</span> <span class=\"k\">USING</span> HCONN OBJECT-DESC OPEN-OPTIONS\n                               HOBJ COMPCODE REASON\n           <span class=\"k\">IF</span> COMPCODE <span class=\"k\">NOT</span> = MQCC-OK\n              <span class=\"k\">DISPLAY</span> <span class=\"s\">'MQOPEN FAILED, REASON='</span> REASON\n           <span class=\"k\">END-IF</span></code></pre></figure>\n",
    "<h3>Completion and reason codes</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Value</th><th>Meaning</th></tr></thead><tbody><tr><td>Completion code 0, 1, 2</td><td>OK, warning, failed</td></tr><tr><td>Reason 2033</td><td><code>MQRC_NO_MSG_AVAILABLE</code>: nothing on the queue</td></tr><tr><td>Reason 2035</td><td><code>MQRC_NOT_AUTHORIZED</code>: not allowed</td></tr><tr><td>Reason 2059</td><td><code>MQRC_Q_MGR_NOT_AVAILABLE</code>: queue manager unavailable</td></tr><tr><td>Reason 2085</td><td><code>MQRC_UNKNOWN_OBJECT_NAME</code>: queue not defined</td></tr></tbody></table></div>\n",
    "<h3>Units of work</h3>\n",
    "<p>MQ operations can be part of a unit of work with Db2 and files. In CICS the syncpoint covers all of them; in batch use a commit call such as <code>MQCMIT</code> (or the batch syncpoint) as your environment requires.</p>\n",
    "<h3>Why it is used</h3>\n",
    "<p>Decoupling, guaranteed delivery and buffering peaks: orders, payments and events travel between mainframe and distributed systems through MQ.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Why use MQ instead of calling an API?\" Mention asynchronous, reliable, and decoupled delivery.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Read the MQ documentation's sample programs, put three messages on a queue and get them back, handling <code>2033</code> as the loop end.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T55 = [
  ["What is the difference between MQPUT and MQGET?", "MQPUT puts a message on a queue; MQGET reads one."],
  ["What does reason code 2033 mean?", "No message is available on the queue."],
  ["Why use persistent messages?", "They are written to disk and survive a queue manager restart."]
];
