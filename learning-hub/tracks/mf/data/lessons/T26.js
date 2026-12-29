// T26: SORT and MERGE verbs
D.lessons.T26 = {
  "title": "SORT and MERGE verbs",
  "summary": "COBOL can call the sort engine itself, with input and output procedures to filter or reshape records on the way in and out.",
  "lead": "COBOL can call the sort engine itself, with input and output procedures to filter or reshape records on the way in and out.",
  "html": [
    "<h3>Basic form</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"k\">FILE</span> <span class=\"k\">SECTION</span>.\n       <span class=\"k\">SD</span>  SORT-FILE.\n       <span class=\"n\">01</span>  SORT-REC.\n           <span class=\"n\">05</span>  SORT-CUST-ID   <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">6</span>).\n           <span class=\"n\">05</span>  SORT-DATA      <span class=\"k\">PIC</span> X(<span class=\"n\">74</span>).\n<span class=\"c\">      ...</span>\n           <span class=\"k\">SORT</span> SORT-FILE\n              <span class=\"k\">ON</span> <span class=\"k\">ASCENDING</span> <span class=\"k\">KEY</span> SORT-CUST-ID\n              <span class=\"k\">USING</span>  CUST-IN\n              <span class=\"k\">GIVING</span> CUST-SORTED</code></pre></figure>\n",
    "<p><code>SD</code> (sort description) describes the work file. <code>USING</code>/<code>GIVING</code> name ordinary files that the sort reads and writes for you.</p>\n",
    "<h3>Input and output procedures</h3>\n",
    "<p>Use procedures to filter on the way in or process on the way out:</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>           <span class=\"k\">SORT</span> SORT-FILE\n              <span class=\"k\">ON</span> <span class=\"k\">ASCENDING</span> <span class=\"k\">KEY</span> SORT-CUST-ID\n              <span class=\"k\">INPUT</span> <span class=\"k\">PROCEDURE</span>  <span class=\"k\">IS</span> 2000-SELECT\n              <span class=\"k\">OUTPUT</span> <span class=\"k\">PROCEDURE</span> <span class=\"k\">IS</span> 3000-REPORT.\n<span class=\"c\">      ...</span>\n       2000-SELECT <span class=\"k\">SECTION</span>.\n           <span class=\"k\">PERFORM</span> <span class=\"k\">UNTIL</span> WS-EOF\n              <span class=\"k\">READ</span> CUST-IN\n                 <span class=\"k\">AT</span> <span class=\"k\">END</span> <span class=\"k\">SET</span> WS-EOF <span class=\"k\">TO</span> <span class=\"k\">TRUE</span>\n                 <span class=\"k\">NOT</span> <span class=\"k\">AT</span> <span class=\"k\">END</span>\n                    <span class=\"k\">IF</span> CUST-STATUS = <span class=\"s\">'A'</span>\n                       <span class=\"k\">MOVE</span> CUST-REC <span class=\"k\">TO</span> SORT-REC\n                       <span class=\"k\">RELEASE</span> SORT-REC\n                    <span class=\"k\">END-IF</span>\n              <span class=\"k\">END-READ</span>\n           <span class=\"k\">END-PERFORM</span>.</code></pre></figure>\n",
    "<ul><li><code>RELEASE</code> passes a record <strong>into</strong> the sort (input procedure).</li><li><code>RETURN</code> gets the next sorted record <strong>out</strong> of the sort (output procedure), with <code>AT END</code>.</li><li>Procedures are named as sections, and once a program uses sections, every paragraph must belong to a section.</li></ul>\n",
    "<h3>MERGE</h3>\n",
    "<p><code>MERGE</code> combines two or more files already sorted on the same keys: <code>MERGE MRG-FILE ON ASCENDING KEY K USING FILE-A FILE-B GIVING FILE-OUT</code>.</p>\n",
    "<h3>Status and JCL</h3>\n",
    "<p>The <code>SORT-RETURN</code> special register holds 0 on success. The step needs sort work space, either through <code>SORTWKnn</code> DD statements or dynamic allocation if your site enables it.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Files named in <code>USING</code> or <code>GIVING</code> must not already be open; the SORT statement opens and closes them itself. In an input procedure you open and read your own file.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"When do you use an INPUT PROCEDURE?\" and \"What do RELEASE and RETURN do?\"</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Sort a customer file with an input procedure that removes closed accounts and an output procedure that prints a count per region.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T26 = [
  ["Which statements pass records into and out of a sort procedure?", "<code>RELEASE</code> into the sort; <code>RETURN</code> out of it."],
  ["When do you need an INPUT PROCEDURE?", "To filter or change records before sorting."],
  ["What is the special register for the result of a SORT?", "<code>SORT-RETURN</code> (0 means success)."]
];
