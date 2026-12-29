// T42: Alternate indexes
D.lessons.T42 = {
  "title": "Alternate indexes",
  "summary": "An alternate index (AIX) gives a KSDS a second way to be searched, such as by customer name instead of customer number.",
  "lead": "An alternate index (AIX) gives a KSDS a second way to be searched, such as by customer name instead of customer number.",
  "html": [
    "<h3>The pieces</h3>\n",
    "<ul><li>The <strong>base cluster</strong> is your original KSDS.</li><li>The <strong>alternate index</strong> is a separate dataset holding the alternate key values and pointers to base records.</li><li>The <strong>path</strong> is the object you open, so VSAM can reach the base records through the alternate index.</li></ul>\n",
    "<h3>Building one (outline)</h3>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>  <span class=\"k\">DEFINE</span> <span class=\"k\">ALTERNATEINDEX</span> (NAME(MY.CUST.AIX)   -\n         RELATE(MY.CUST.KSDS)                -\n         KEYS(30 10) NONUNIQUEKEY UPGRADE    -\n         CYLINDERS(1 1))\n  <span class=\"k\">DEFINE</span> <span class=\"k\">PATH</span> (NAME(MY.CUST.<span class=\"k\">PATH</span>)            -\n         PATHENTRY(MY.CUST.AIX))\n  <span class=\"k\">BLDINDEX</span> INDATASET(MY.CUST.KSDS)           -\n           OUTDATASET(MY.CUST.AIX)</code></pre></figure>\n",
    "<ul><li><code>KEYS(30 10)</code> means the alternate key is 30 bytes long starting at offset 10.</li><li><code>NONUNIQUEKEY</code> allows many records per key value; <code>UNIQUEKEY</code> allows one.</li><li><code>UPGRADE</code> keeps the AIX updated automatically when the base file changes.</li><li><code>BLDINDEX</code> builds the alternate index from existing data.</li></ul>\n",
    "<h3>In COBOL</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">SELECT</span> CUST-FILE <span class=\"k\">ASSIGN</span> <span class=\"k\">TO</span> CUSTVSAM\n               <span class=\"k\">ORGANIZATION</span> <span class=\"k\">IS</span> <span class=\"k\">INDEXED</span>\n               <span class=\"k\">ACCESS</span> <span class=\"k\">MODE</span> <span class=\"k\">IS</span> <span class=\"k\">DYNAMIC</span>\n               <span class=\"k\">RECORD</span> <span class=\"k\">KEY</span> <span class=\"k\">IS</span> CUST-ID\n               <span class=\"k\">ALTERNATE</span> <span class=\"k\">RECORD</span> <span class=\"k\">KEY</span> <span class=\"k\">IS</span> CUST-NAME <span class=\"k\">WITH</span> <span class=\"k\">DUPLICATES</span>\n               <span class=\"k\">FILE</span> <span class=\"k\">STATUS</span> <span class=\"k\">IS</span> WS-FS.</code></pre></figure>\n",
    "<p>For the alternate path, the JCL needs an additional DD naming the <strong>path</strong> (for example <code>CUSTVSAM1</code>, using the base DD name plus a number), and you read with <code>READ ... KEY IS CUST-NAME</code>.</p>\n",
    "<h3>Costs</h3>\n",
    "<p>Every insert, update or delete on the base file must also maintain each upgraded AIX, so use them sparingly on heavily updated files.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Know the three parts (base, AIX, path) and the cost of maintaining alternate indexes. This is a concept-level topic.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Define an AIX on your practice KSDS, build it, and read a record by alternate key in a short COBOL program or with <code>PRINT</code> against the path.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T42 = [
  ["What are the three pieces of alternate-index access?", "The base cluster, the alternate index and the path."],
  ["What does <code>NONUNIQUEKEY</code> allow?", "Many base records with the same alternate key value."],
  ["What is the cost of an upgraded AIX?", "Every change to the base file must also update the AIX."]
];
