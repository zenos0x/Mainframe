// T20: Data types and PICTURE
D.lessons.T20 = {
  "title": "Data types and PICTURE",
  "summary": "A PICTURE clause tells COBOL a field's type, size and layout, and the USAGE tells it how the value is physically stored.",
  "lead": "A PICTURE clause tells COBOL a field's type, size and layout, and the USAGE tells it how the value is physically stored.",
  "html": [
    "<h3>PICTURE symbols</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Symbol</th><th>Meaning</th></tr></thead><tbody><tr><td><code>9</code></td><td>One numeric digit</td></tr><tr><td><code>X</code></td><td>Any character</td></tr><tr><td><code>A</code></td><td>Alphabetic letter or space</td></tr><tr><td><code>S</code></td><td>Sign (not stored as a visible character)</td></tr><tr><td><code>V</code></td><td>Implied decimal point (takes no storage)</td></tr><tr><td><code>9(5)</code></td><td>Repetition: five digits</td></tr></tbody></table></div>\n",
    "<p>Examples: <code>PIC 9(5)</code> a five-digit number; <code>PIC S9(7)V99</code> a signed number with two decimals (nine digits stored); <code>PIC X(30)</code> a 30-character name.</p>\n",
    "<h3>USAGE: how a number is stored</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>USAGE</th><th>Storage</th><th>Notes</th></tr></thead><tbody><tr><td><code>DISPLAY</code> (default)</td><td>One byte per digit (zoned decimal)</td><td>Readable; slower arithmetic</td></tr><tr><td><code>COMP</code> / <code>BINARY</code></td><td>2 bytes for 1-4 digits, 4 bytes for 5-9, 8 bytes for 10-18</td><td>Fast arithmetic and subscripts</td></tr><tr><td><code>COMP-3</code> / <code>PACKED-DECIMAL</code></td><td>Two digits per byte plus a sign nibble</td><td>Common for money</td></tr><tr><td><code>COMP-1</code> / <code>COMP-2</code></td><td>Single and double floating point</td><td>Rarely used for business data</td></tr></tbody></table></div>\n",
    "<p>Packed size is (digits + 1) divided by 2, rounded up: <code>PIC S9(5) COMP-3</code> is 3 bytes and <code>PIC S9(7)V99 COMP-3</code> is 5 bytes.</p>\n",
    "<h3>Edited fields (for printing)</h3>\n",
    "<div class=\"tw\"><table><thead><tr><th>Picture</th><th>Value 1234.50 prints as</th></tr></thead><tbody><tr><td><code>ZZ,ZZ9.99</code></td><td><code> 1,234.50</code> (Z suppresses leading zeros)</td></tr><tr><td><code>$$,$$9.99</code></td><td><code>$1,234.50</code> (floating currency sign)</td></tr><tr><td><code>9(5).99</code></td><td><code>01234.50</code></td></tr><tr><td><code>-ZZ,ZZ9.99</code></td><td><code>  1,234.50</code> for positive; leading minus when negative</td></tr><tr><td><code>ZZ,ZZ9.99CR</code></td><td><code>CR</code> appears when negative</td></tr></tbody></table></div>\n",
    "<p>Edited fields are for display or reports only; you cannot use them in arithmetic.</p>\n",
    "<h3>MOVE rules</h3>\n",
    "<ul><li>Numeric to numeric aligns on the decimal point and truncates digits that do not fit.</li><li>Alphanumeric to alphanumeric copies left to right and pads with spaces (or truncates on the right).</li><li>A numeric field moved to an alphanumeric field loses its decimal alignment and sign handling; avoid it unless you intend it.</li></ul>\n",
    "<h3>Worked example: the same number in three formats</h3>\n",
    "<p>The value +12345 stored in a five-digit signed field:</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Definition</th><th>Bytes used</th><th>Hex contents</th><th>Explanation</th></tr></thead><tbody><tr><td><code>PIC S9(5)</code> (display)</td><td>5</td><td><code>F1 F2 F3 F4 C5</code></td><td>One byte per digit; the sign is combined into the last byte (C = positive)</td></tr><tr><td><code>PIC S9(5) COMP-3</code></td><td>3</td><td><code>12 34 5C</code></td><td>Two digits per byte; the final nibble C is the sign</td></tr><tr><td><code>PIC S9(5) COMP</code></td><td>4</td><td><code>00 00 30 39</code></td><td>Binary: 12345 is hex 3039</td></tr></tbody></table></div>\n",
    "<p>For -12345 the display field ends in <code>D5</code>, and the packed field ends in <code>5D</code>. If a packed field contains spaces (<code>40 40 40</code>), the nibbles are not valid digits or signs, and arithmetic on it gives an S0C7.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Moving data into a COMP-3 field that contains spaces or junk produces an S0C7 the next time you use it in arithmetic.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"COMP versus COMP-3?\" Give the storage sizes and say COMP-3 is typical for monetary fields.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Define the same value as DISPLAY, COMP and COMP-3, display each with the debugger or <code>HEX ON</code>, and compare the bytes.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T20 = [
  ["How many bytes does <code>PIC S9(5) COMP-3</code> use?", "Three bytes (digits plus sign nibble, two digits per byte)."],
  ["What does <code>V</code> mean in a PICTURE?", "An implied decimal point that takes no storage."],
  ["Which edited picture suppresses leading zeros?", "One using <code>Z</code>, such as <code>ZZ,ZZ9.99</code>."]
];
