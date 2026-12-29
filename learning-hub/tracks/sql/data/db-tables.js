D.db.tables = [
  {"name": "customers", "rows": 24, "columns": [["customer_id", "integer", true], ["first_name", "varchar(40)", false], ["last_name", "varchar(40)", false], ["email", "varchar(120)", false], ["city", "varchar(60)", false], ["country", "varchar(40)", false], ["signup_date", "date", false], ["phone", "varchar(30)", false]]},
  {"name": "products", "rows": 16, "columns": [["product_id", "integer", true], ["product_name", "varchar(80)", false], ["category", "varchar(40)", false], ["price", "decimal(10,2)", false], ["cost", "decimal(10,2)", false], ["stock", "integer", false]]},
  {"name": "orders", "rows": 78, "columns": [["order_id", "integer", true], ["customer_id", "integer", false], ["order_date", "date", false], ["status", "varchar(20)", false], ["channel", "varchar(20)", false]]},
  {"name": "order_items", "rows": 169, "columns": [["order_item_id", "integer", true], ["order_id", "integer", false], ["product_id", "integer", false], ["quantity", "integer", false], ["unit_price", "decimal(10,2)", false], ["discount_pct", "integer", false]]},
  {"name": "departments", "rows": 7, "columns": [["department_id", "integer", true], ["department_name", "varchar(40)", false], ["location", "varchar(40)", false]]},
  {"name": "employees", "rows": 20, "columns": [["employee_id", "integer", true], ["first_name", "varchar(40)", false], ["last_name", "varchar(40)", false], ["department_id", "integer", false], ["manager_id", "integer", false], ["job_title", "varchar(60)", false], ["salary", "decimal(10,2)", false], ["hire_date", "date", false]]},
  {"name": "accounts", "rows": 12, "columns": [["account_id", "integer", true], ["customer_id", "integer", false], ["account_type", "varchar(20)", false], ["opened_on", "date", false]]},
  {"name": "transactions", "rows": 86, "columns": [["txn_id", "integer", true], ["account_id", "integer", false], ["txn_date", "date", false], ["txn_type", "varchar(20)", false], ["amount", "decimal(12,2)", false]]},
  {"name": "events", "rows": 286, "columns": [["event_id", "integer", true], ["customer_id", "integer", false], ["event_type", "varchar(20)", false], ["event_date", "date", false]]},
  {"name": "staging_contacts", "rows": 12, "columns": [["contact_id", "integer", true], ["full_name", "varchar(80)", false], ["email", "varchar(120)", false], ["phone", "varchar(40)", false], ["country", "varchar(40)", false]]}
];
