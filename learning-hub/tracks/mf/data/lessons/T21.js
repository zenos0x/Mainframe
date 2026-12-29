// T21: Data structures: levels, REDEFINES, OCCURS, 88
D.lessons.T21 = {
  "title": "Data structures: levels, REDEFINES, OCCURS, 88",
  "summary": "Level numbers build records out of fields; REDEFINES, OCCURS and condition names let one record layout serve many purposes.",
  "lead": "Level numbers build records out of fields; REDEFINES, OCCURS and condition names let one record layout serve many purposes.",
  "html": [
    "<h3>Level numbers</h3>\n",
    "<p><code>01</code> is a record (or independent group); <code>02</code> to <code>49</code> are subordinate items; <code>77</code> is an independent elementary item; <code>66</code> is RENAMES; <code>88</code> defines a condition name.</p>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"n\">01</span>  WS-CUSTOMER.\n           <span class=\"n\">05</span>  WS-CUST-ID        <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">6</span>).\n           <span class=\"n\">05</span>  WS-CUST-NAME      <span class=\"k\">PIC</span> X(<span class=\"n\">30</span>).\n           <span class=\"n\">05</span>  WS-BIRTH-DATE.\n               <span class=\"n\">10</span>  WS-BIRTH-YYYY <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">4</span>).\n               <span class=\"n\">10</span>  WS-BIRTH-MM   <span class=\"k\">PIC</span> <span class=\"n\">99</span>.\n               <span class=\"n\">10</span>  WS-BIRTH-DD   <span class=\"k\">PIC</span> <span class=\"n\">99</span>.</code></pre></figure>\n",
    "<p>A <strong>group item</strong> has no PICTURE and is treated as alphanumeric. An <strong>elementary item</strong> has one.</p>\n",
    "<h3>REDEFINES: one storage area, two descriptions</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"n\">01</span>  WS-DATE-X.\n           <span class=\"n\">05</span>  WS-YEAR    <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">4</span>).\n           <span class=\"n\">05</span>  WS-MONTH   <span class=\"k\">PIC</span> <span class=\"n\">99</span>.\n           <span class=\"n\">05</span>  WS-DAY     <span class=\"k\">PIC</span> <span class=\"n\">99</span>.\n       <span class=\"n\">01</span>  WS-DATE-NUM <span class=\"k\">REDEFINES</span> WS-DATE-X <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">8</span>).</code></pre></figure>\n",
    "<p>The redefining item must immediately follow the item it redefines and have the same level number. Sizes should match.</p>\n",
    "<h3>OCCURS: tables</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"n\">01</span>  WS-MONTH-TABLE.\n           <span class=\"n\">05</span>  WS-MONTH-AMT <span class=\"k\">PIC</span> S9(<span class=\"n\">7</span>)V99 <span class=\"k\">COMP-3</span> <span class=\"k\">OCCURS</span> <span class=\"n\">12</span> <span class=\"k\">TIMES</span>.</code></pre></figure>\n",
    "<p>Refer to an entry as <code>WS-MONTH-AMT (3)</code>.</p>\n",
    "<h3>Level 88: readable conditions</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"n\">01</span>  WS-STATUS          <span class=\"k\">PIC</span> X.\n           <span class=\"n\">88</span>  ACCOUNT-ACTIVE <span class=\"k\">VALUE</span> <span class=\"s\">'A'</span>.\n           <span class=\"n\">88</span>  ACCOUNT-CLOSED <span class=\"k\">VALUE</span> <span class=\"s\">'C'</span> <span class=\"s\">'X'</span>.\n<span class=\"c\">      ...</span>\n           <span class=\"k\">IF</span> ACCOUNT-ACTIVE\n              <span class=\"k\">PERFORM</span> 2000-PROCESS\n           <span class=\"k\">END-IF</span>\n           <span class=\"k\">SET</span> ACCOUNT-CLOSED <span class=\"k\">TO</span> <span class=\"k\">TRUE</span></code></pre></figure>\n",
    "<h3>Initialising</h3>\n",
    "<p><code>VALUE</code> sets a starting value in WORKING-STORAGE only (not in the LINKAGE SECTION). <code>INITIALIZE group-item</code> sets numeric fields to zero and alphanumeric fields to spaces. <code>MOVE SPACES</code> or <code>MOVE ZEROS</code> can clear a field, but a <code>MOVE SPACES</code> to a group containing numeric fields corrupts them.</p>\n",
    "<h3>Worked example: REDEFINES in action</h3>\n",
    "<figure class=\"code\"><figcaption><span>COBOL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>       <span class=\"n\">01</span>  WS-DATE-X.\n           <span class=\"n\">05</span>  WS-YEAR    <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">4</span>).\n           <span class=\"n\">05</span>  WS-MONTH   <span class=\"k\">PIC</span> <span class=\"n\">99</span>.\n           <span class=\"n\">05</span>  WS-DAY     <span class=\"k\">PIC</span> <span class=\"n\">99</span>.\n       <span class=\"n\">01</span>  WS-DATE-NUM <span class=\"k\">REDEFINES</span> WS-DATE-X <span class=\"k\">PIC</span> <span class=\"n\">9</span>(<span class=\"n\">8</span>).</code></pre></figure>\n",
    "<p>After <code>MOVE 20261008 TO WS-DATE-NUM</code>:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Field</th><th>Value</th></tr></thead><tbody><tr><td><code>WS-DATE-X</code></td><td><code>20261008</code></td></tr><tr><td><code>WS-YEAR</code></td><td><code>2026</code></td></tr><tr><td><code>WS-MONTH</code></td><td><code>10</code></td></tr><tr><td><code>WS-DAY</code></td><td><code>08</code></td></tr></tbody></table></div>\n",
    "<p>Both names point at the same eight bytes, so changing one changes the other. This is a clean way to split a date without any arithmetic, and a compare such as <code>IF WS-DATE-NUM &gt; 20261231</code> becomes a single numeric test.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Clearing a group with <code>MOVE SPACES</code> leaves spaces in numeric fields, which later cause an S0C7. Use <code>INITIALIZE</code>.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is REDEFINES?\" and \"What is a level 88?\" Use examples.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a record with a date group, redefine it as one number, and test an 88-level status with <code>SET ... TO TRUE</code>.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T21 = [
  ["What does REDEFINES do?", "It gives a different description to the same storage."],
  ["What does <code>SET ACCOUNT-CLOSED TO TRUE</code> do?", "It moves the 88-level's value to the controlling field."],
  ["Why use INITIALIZE instead of <code>MOVE SPACES</code> on a group?", "MOVE SPACES puts spaces into numeric fields too, which later cause S0C7; INITIALIZE sets numerics to zero."]
];
