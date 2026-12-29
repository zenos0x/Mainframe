// T17: DFSORT and ICETOOL
D.lessons.T17 = {
  "title": "DFSORT and ICETOOL",
  "summary": "SORT is the workhorse of batch: it sorts, merges, filters, reformats and summarises files far faster and more simply than custom code.",
  "lead": "SORT is the workhorse of batch: it sorts, merges, filters, reformats and summarises files far faster and more simply than custom code.",
  "html": [
    "<p>DFSORT runs as <code>PGM=SORT</code> and reads control statements from <code>SYSIN</code>.</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">SORT1</span>    <span class=\"k\">EXEC</span> PGM=SORT\n//<span class=\"nm\">SYSOUT</span>   <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">SORTIN</span>   <span class=\"k\">DD</span> DSN=MY.CUST.IN,DISP=SHR\n//<span class=\"nm\">SORTOUT</span>  <span class=\"k\">DD</span> DSN=MY.CUST.OUT,DISP=(NEW,CATLG,DELETE),\n//<span class=\"nm\"></span>            SPACE=(CYL,(1,1),RLSE),\n//<span class=\"nm\"></span>            DCB=(RECFM=FB,LRECL=80,BLKSIZE=0)\n//<span class=\"nm\">SYSIN</span>    <span class=\"k\">DD</span> *\n  <span class=\"k\">SORT</span> <span class=\"k\">FIELDS</span>=(1,10,CH,A,25,8,ZD,D)\n  <span class=\"k\">INCLUDE</span> <span class=\"k\">COND</span>=(30,3,CH,EQ,C<span class=\"s\">'NYC'</span>)\n  <span class=\"k\">OUTREC</span> <span class=\"k\">FIELDS</span>=(1,10,25,8,2X,50,20)\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<h3>Control statements</h3>\n",
    "<ul><li><code>SORT FIELDS=(start,length,format,order)</code>: start is the byte position (1 is the first byte), then length, data format and <code>A</code> or <code>D</code> for ascending or descending.</li><li><code>INCLUDE COND=</code> keeps matching records; <code>OMIT COND=</code> drops them.</li><li><code>OUTREC FIELDS=</code> (or <code>BUILD=</code>) reformats the output record; <code>2X</code> inserts two blanks. <code>INREC</code> does the same before sorting.</li><li><code>SUM FIELDS=NONE</code> removes records with duplicate sort keys; <code>SUM FIELDS=(position,length,format)</code> adds numeric fields for duplicates.</li><li><code>MERGE FIELDS=</code> combines already sorted files (<code>SORTIN01</code>, <code>SORTIN02</code>, ...).</li><li><code>OPTION COPY</code> copies without sorting.</li></ul>\n",
    "<h3>Data formats</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Code</th><th>Meaning</th></tr></thead><tbody><tr><td><code>CH</code></td><td>Character</td></tr><tr><td><code>ZD</code></td><td>Zoned decimal (the usual numeric DISPLAY field)</td></tr><tr><td><code>PD</code></td><td>Packed decimal (COMP-3)</td></tr><tr><td><code>BI</code></td><td>Unsigned binary</td></tr><tr><td><code>FI</code></td><td>Signed fixed-point binary</td></tr></tbody></table></div>\n",
    "<h3>ICETOOL</h3>\n",
    "<p>ICETOOL runs several operations in one step. This removes duplicate keys and reports counts:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>//<span class=\"nm\">TOOL</span>     <span class=\"k\">EXEC</span> PGM=ICETOOL\n//<span class=\"nm\">TOOLMSG</span>  <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">DFSMSG</span>   <span class=\"k\">DD</span> SYSOUT=*\n//<span class=\"nm\">IN</span>       <span class=\"k\">DD</span> DSN=MY.CUST.IN,DISP=SHR\n//<span class=\"nm\">OUT</span>      <span class=\"k\">DD</span> DSN=MY.CUST.UNIQ,DISP=(NEW,CATLG,DELETE),\n//<span class=\"nm\"></span>            SPACE=(CYL,(1,1),RLSE),DCB=(RECFM=FB,LRECL=80,BLKSIZE=0)\n//<span class=\"nm\">TOOLIN</span>   <span class=\"k\">DD</span> *\n  <span class=\"k\">COUNT</span> FROM(IN)\n  <span class=\"k\">SELECT</span> FROM(IN) TO(OUT) ON(1,10,CH) FIRST\n<span class=\"c\">/*</span></code></pre></figure>\n",
    "<h3>Worked example: sort, filter and reformat</h3>\n",
    "<p>Each record is 22 bytes: columns 1-3 ID, 4-13 name (padded), 14-16 region, 17-22 amount.</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>C03ANIL      NTH000450\nC01BEENA     STH001200\nC02CHARU     NTH000975\nC05DEV       STH000300\nC04ELAN      NTH000150</code></pre></figure>\n",
    "<p>Control statements:</p>\n",
    "<figure class=\"code\"><figcaption><span>JCL</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>  <span class=\"k\">SORT</span> <span class=\"k\">FIELDS</span>=(17,6,ZD,D)\n  <span class=\"k\">INCLUDE</span> <span class=\"k\">COND</span>=(14,3,CH,EQ,C<span class=\"s\">'NTH'</span>)\n  <span class=\"k\">OUTREC</span> <span class=\"k\">FIELDS</span>=(1,13,17,6)</code></pre></figure>\n",
    "<ol><li><code>INCLUDE</code> keeps only the <code>NTH</code> records (C03, C02 and C04).</li><li><code>SORT</code> orders them by amount, largest first.</li><li><code>OUTREC</code> writes bytes 1-13 (ID and name) followed by bytes 17-22 (amount), dropping the region.</li></ol>\n",
    "<p>Output:</p>\n",
    "<figure class=\"code\"><figcaption><span>Text</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>C02CHARU     000975\nC03ANIL      000450\nC04ELAN      000150</code></pre></figure>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> A wrong position or format code is the commonest SORT error. Verify field positions against the record layout and use <code>CH</code> for text, <code>ZD</code> for display numbers and <code>PD</code> for COMP-3.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"How do you remove duplicates with SORT?\" (<code>SUM FIELDS=NONE</code> or ICETOOL <code>SELECT ... FIRST</code>) and \"How do you drop or keep records?\" (<code>OMIT</code> / <code>INCLUDE</code>).</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Build a 20-record test file and perform: sort ascending, sort descending on a second field, filter with INCLUDE, drop duplicates, and reformat with OUTREC.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T17 = [
  ["What does <code>SORT FIELDS=(1,10,CH,A)</code> mean?", "Sort on a 10-byte character field starting at byte 1, ascending."],
  ["How do you drop duplicate records?", "<code>SUM FIELDS=NONE</code> on the sort key, or ICETOOL <code>SELECT ... FIRST</code>."],
  ["What format code is used for packed decimal?", "<code>PD</code>."]
];
