// Practice DB tab
/* ---------- practice database ---------- */
function viewDb(){
  const cards=D.db.tables.map(t=>`<div class="dbt"><div class="dbh"><b>${esc(t.name)}</b><span>${t.rows} rows</span></div><ul>${t.columns.map(c=>`<li><code>${esc(c[0])}</code> <span>${esc(c[1])}${c[2]?' · key':''}</span></li>`).join('')}</ul></div>`).join('');
  return `<section class="pagehead"><div><h1>Practice database</h1><p>All lessons and problems use this one small online-shop database: ${D.db.tables.length} tables and ${D.db.tables.reduce((a,t)=>a+t.rows,0)} rows. It has deliberate quirks: customers who never ordered, NULL phone numbers, cancelled and returned orders, a product that never sold, a department with no staff and a messy import table.</p></div></section>
  <div class="panel">
    <h2>Set it up in three steps</h2>
    <ol class="steps"><li>Create an empty database in SQLite, PostgreSQL or MySQL (SQLite is the quickest; examples were verified on SQLite).</li><li>Copy or download the script below and run it as one batch.</li><li>Run <code>SELECT COUNT(*) FROM customers;</code> and expect <b>24</b>.</li></ol>
    <p style="margin-top:12px"><button class="btn" type="button" data-click="copySeed">Copy script</button> <button class="tbtn" type="button" data-click="dlSeed">Download .sql file</button></p>
    <p class="sub" style="margin-top:10px">The script uses plain portable SQL (CREATE TABLE, INSERT). It was run on SQLite; on other databases a small adjustment can be needed, for example identity columns or date types.</p>
  </div>
  <div class="panel"><h2>How the tables connect</h2>
    <pre class="er">customers 1 ─── * orders 1 ─── * order_items * ─── 1 products
customers 1 ─── * accounts 1 ─── * transactions
customers 1 ─── * events
departments 1 ─── * employees   (employees.manager_id → employees.employee_id)
staging_contacts  (stand-alone messy import table)</pre></div>
  <div class="dbgrid">${cards}</div>
  <details class="qa" style="margin-top:18px"><summary>Preview the full script</summary><pre class="seedpre">${esc(D.db.seed)}</pre></details>`;
}
