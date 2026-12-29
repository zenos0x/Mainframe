// T04: Programming logic
D.lessons.T04 = {
  "title": "Programming logic",
  "summary": "COBOL is a different syntax for the same ideas: variables, decisions, loops, subroutines and file reading.",
  "lead": "COBOL is a different syntax for the same ideas: variables, decisions, loops, subroutines and file reading.",
  "html": [
    "<p>Programming logic is the skill of turning a task into precise steps. You do not need to master a language before COBOL, but you must be comfortable with the building blocks.</p>\n",
    "<h3>Building blocks and their COBOL equivalents</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Concept</th><th>Python example</th><th>COBOL equivalent</th></tr></thead><tbody><tr><td>Variable</td><td><code>total = 0</code></td><td><code>WORKING-STORAGE</code> item</td></tr><tr><td>Decision</td><td><code>if x &gt; 5:</code></td><td><code>IF</code> / <code>EVALUATE</code></td></tr><tr><td>Loop</td><td><code>for</code> / <code>while</code></td><td><code>PERFORM</code></td></tr><tr><td>Function</td><td><code>def calc():</code></td><td>paragraph or subprogram</td></tr><tr><td>Read a file</td><td><code>for line in f:</code></td><td><code>READ ... AT END</code></td></tr></tbody></table></div>\n",
    "<h3>A first program</h3>\n",
    "<p>This reads a file, filters records and prints a report, the same shape as most batch programs:</p>\n",
    "<figure class=\"code\"><figcaption><span>Python</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">import</span> csv\n\ntotal = 0\ncount = 0\n<span class=\"k\">with</span> open(<span class=\"s\">\"customers.csv\"</span>) <span class=\"k\">as</span> f:\n    <span class=\"k\">for</span> row <span class=\"k\">in</span> csv.DictReader(f):\n        <span class=\"k\">if</span> row[<span class=\"s\">\"city\"</span>] == <span class=\"s\">\"Pune\"</span>:\n            count += 1\n            total += float(row[<span class=\"s\">\"balance\"</span>])\n            <span class=\"k\">print</span>(<span class=\"s\">f'{row[\"name\"]:&lt;20} {float(row[\"balance\"]):&gt;10.2f}'</span>)\n\n<span class=\"k\">print</span>(<span class=\"s\">f\"Customers: {count}  Total: {total:.2f}\"</span>)</code></pre></figure>\n",
    "<h3>Thinking in batch</h3>\n",
    "<p>Batch programs follow one pattern: <strong>initialise, read a record, process it, read the next, finish with totals</strong>. Learn to write it as plain English steps before you write code (this is called pseudocode). It helps you avoid the classic bug of processing the last record twice.</p>\n",
    "<p class=\"co co-tip\"><b>Tip.</b> Python is a gentle way to practise logic. Keep programs small and finish each one.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> Interviewers often ask for the logic of a task (for example, \"total the amounts by region\") rather than syntax. Practise explaining steps aloud.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Finish the file-filter program above, then add a second loop that totals balances per city.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T04 = [
  ["What are the usual steps of a batch program?", "Initialise, read a record, process it, read the next, repeat until end of file, then print totals and finish."],
  ["Which COBOL construct plays the role of a loop?", "<code>PERFORM</code> (for example <code>PERFORM UNTIL</code>)."],
  ["Why write pseudocode first?", "It lets you check the logic and the edge cases, such as an empty file, before worrying about syntax."]
];
