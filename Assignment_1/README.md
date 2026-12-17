# Assignment 1 – MongoDB Basics & Data Preparation
## Indian Café Management System

**Submitted by:** Shrey Gulati (075055)

### Submission files
- [Data](data/) — raw and cleaned JSON, generation and cleaning script.
- [Documentation](documentation/) — final PDF report, dictionary and cleaning evidence.
- [Screenshots](screenshots/) — eight genuine query result screenshots.
- [Queries](queries/) — MongoDB creation, insertion and query scripts.

[Final Report (PDF)](documentation/Final_Report.pdf)

This is a fictional café dataset, not actual customer or business data. The synthetic records represent paid café orders in November 2026 in the NCR area. No real identities or contact details were collected.

### Generation rules
The reproducible Python script uses seed 75. It creates 50 fictional customer names with unique random business IDs, six localities and three loyalty tiers; 30 realistic menu items with predetermined categories and INR prices; 150 paid orders over 30 days with randomly selected payment methods and channels; and exactly two distinct menu lines per order (300 total), with quantities from 1 to 4 units. Each customer places at least one order. Prices are copied into the item record to preserve the price at sale. Line total equals quantity multiplied by unit price. Optional service notes are present on some orders. Selected errors were deliberately injected to demonstrate cleaning, not discovered in real business data.

### Document model
- customers: one fictional café customer.
- products: one menu item.
- orders: one paid café transaction. The payment subdocument embeds method and status because these details belong to the order and are read with it.
- order_items: one menu item line within an order. Products and customers are referenced to avoid repeatedly duplicating their attributes. Separate order item records allow easy line-level filtering and reporting.

| Parent collection / key | Child collection / key | Cardinality |
|---|---|---|
| customers.customer_id | orders.customer_id | 1 to many |
| orders.order_id | order_items.order_id | 1 to many |
| products.product_id | order_items.product_id | 1 to many |

MongoDB generates _id automatically; business IDs provide clear join keys. The sample documents are the first objects in the cleaned JSON files. The data dictionary lists all fields, allowed values, types and nullability.

### Quality and cleaning
| Collection | Raw | Removed | Corrected | Cleaned |
|---|---:|---:|---:|---:|
| customers | 52 | 2 | 1 | 50 |
| products | 32 | 2 | 2 | 30 |
| orders | 152 | 2 | 2 | 150 |
| order_items | 303 | 3 | 1 | 300 |
| Total | 539 | 9 | 6 | 530 |

Duplicates were removed by identifier. Records with missing required customer names, negative prices, zero quantities or nonexistent references were excluded instead of inventing values. Numeric strings were converted to integers; misspelled category and variant labels were standardized; a date string was converted to Extended JSON date format. 131 missing optional notes were valid and retained. Python validation independently checks IDs, required fields, allowed values, date ranges, item prices, line totals and foreign-key relationships. See documentation/evidence/ for the cleaning log, rejected records, validation summary and expected results.

### MongoDB setup (choose ONE import method)
A. MongoDB Compass: create database cafe_assignment1 and collection customers. Create products, orders and order_items too. In each collection choose Add Data > Import JSON (or Import File), select the matching file from data/cleaned/ and import. Never import the raw files into these four cleaned collections. Check the counts and check that order_date is a BSON Date. If not, use method B on a new database.

B. mongosh: from the extracted folder, run queries/create_and_insert.js with your own connection string (see script header). It creates collections and unique business-ID indexes, then inserts the cleaned records. Do not use this after method A in the same database.

### Demonstrate queries
Execute queries/queries.js via mongosh (or paste each query separately). The eight genuine output captures are in screenshots/. The expected results file in documentation/evidence/ was computed from JSON using Python; it is not proof of MongoDB execution.
- Q1 verifies imported collection counts against cleaned source.
- Q2 filters to beverages.
- Q3 projects only names and prices and sorts by highest price.
- Q4 counts takeaway orders paid with UPI via the embedded payment field.
- Q5 checks first-week order count with a BSON date range.
- Q6 joins orders and customers to show the name without duplicating it in orders.
- Q7 joins line items and products to give meaningful product names.
- Q8 checks all three external reference links for missing parents.

The screenshot images retain the relevant MongoDB output pane; unrelated connection details and the desktop taskbar are omitted. The final report contains selected original result excerpts. Do not publish connection strings, passwords or API credentials.
