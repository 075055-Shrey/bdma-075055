# Blinkit Inventory Analysis | Assignment 2

This academic project uses the supplied Blinkit-labelled inventory and product datasets to examine recorded stock damage, inventory planning and product-level risk using MongoDB Atlas. The dataset provenance and currency are not independently verified; findings describe the supplied data, not audited company performance.

## Data and validation

The main inventory CSV contains 75,172 daily records; the supplementary CSV contains 18,105 records with month-year dates. Products contains 268 unique product IDs across 11 categories. Inventory_Clean matches the main CSV totals, so the supplementary file is retained separately and not added to the analysis. Daily dates were standardized to BSON Date; the observed range is 17 March 2023 to 5 November 2024. All main inventory product IDs match the product master; no missing values occur in the four main inventory columns. There are 29,255 records where damage exceeds receipts. These are flagged rather than deleted because opening stock and damage timing are unknown.

## Running the queries

Import the three CSV files into Blinkit_db as Inventory_1, Inventory_2 and Products. Create Inventory_Clean from Inventory_1 with dates converted from DD-MM-YYYY to BSON Date (preserve existing dates). In Atlas Data Explorer, open the collection indicated below, select Aggregations > Text, paste the JSON array and Run.

| Query | Collection | Evidence |
|---|---|---|
| [Category-wise inventory](queries/01_Category_Wise_Inventory_Analysis.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2834%29.png) |
| [Top damaged products](queries/02_top_damaged_products.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2839%29.png) |
| [Monthly inventory trend](queries/03_Monthly_Inventory_trend.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2842%29.png) |
| [Financial impact](queries/04_financial_impact.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2843%29.png) |
| [Shelf-life analysis](queries/05_shelf_life_analysis.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2844%29.png) |
| [Brand-wise damage](queries/06_brand_wise_damage.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2845%29.png) |
| [Stock-level analysis](queries/07_stock_level_analysis.json) | Products | [Output](Screenshots/Screenshot%20%2846%29.png) |
| [Profit margin analysis](queries/08_profit_margin_analysis.json) | Products | [Output](Screenshots/Screenshot%20%2847%29.png) |
| [High-risk products](queries/09_high_risk_products.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2849%29.png) |
| [Inventory KPI summary](queries/10_inventory_kpi_summary.json) | Inventory_Clean | [Output](Screenshots/Screenshot%20%2850%29.png) |

## Key findings

- Category-wise inventory: Groups joined inventory by category and ranks damaged units. Dairy & Breakfast leads with 8,890 damaged units and 14,873 received.
- Top damaged products: Ranks product IDs by damaged units. Baby Wipes (927651) leads with 356 units; Dog Food (186168) follows with 354.
- Monthly inventory trend: Groups dates by year and month. March 2023 has 3,569 received and 2,052 damaged units; April has 7,705 and 3,900. March is a partial month.
- Financial impact: Multiplies damaged units by listed product price. Dairy & Breakfast leads at 5,034,131.88; Pharmacy follows at 4,489,527.44. These are price-based exposure estimates, not realized losses.
- Shelf-life analysis: Groups by shelf-life days. The 7-day group has a damage-to-receipts ratio of 59.77%; the 3-day group has 59.40%. This does not establish expiry as the cause.
- Brand-wise damage: Ranks brands by damaged units. Jha Group leads with 622 damaged units and 1,073 received.
- Stock-level analysis: Compares summed minimum and maximum stock thresholds. Dairy & Breakfast has a gap of 1,730 units. This is a planning range, not actual available inventory.
- Profit margin analysis: Computes unweighted average listed margins. Instant & Frozen Food leads at 40%, followed by Personal Care and Snacks & Munchies at 35%.
- High-risk products: Flags products with damage-to-receipts ratios of at least 60% and positive receipts. Highest displayed ratio is 109.83%; investigate data definitions and prior stock before attributing loss.
- Inventory KPI summary: Summarizes 75,172 records, 268 products, 147,526 received and 80,268 damaged units; ratio 54.41%.

## Recommendations and limitations

Prioritize Dairy & Breakfast for handling and cold-chain review; investigate high-ratio products and Jha Group records; reconcile opening stock, receipts, damage and closing stock; review shelf-life handling using FEFO where appropriate; use listed stock thresholds for replenishment planning and validate price-based exposure against actual acquisition costs. Do not interpret the damage-to-receipts ratio as a confirmed batch defect rate.

[Project report](Documentation/Project_Report.docx)
