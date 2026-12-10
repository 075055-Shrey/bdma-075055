# Raw synthetic dataset

## 1. Dataset creation

The database models a fictional food delivery platform in Delhi. It supports order tracking, customer analysis, restaurant menus and delivery performance. All records are synthetic, not actual customer or company data. The supplied dataset was generated using random seed 42.

| Collection | Document represents | Raw count |
| --- | --- | --- |
| Customers | One customer | 30 |
| Restaurant | One restaurant | 10 |
| menu_items | One menu item | 50 |
| Delivery_partners | One delivery partner | 15 |
| Orders | One order | 100 |

Total: 205 raw documents. Each restaurant has five menu items. Orders are dated in November 2026, with 1–3 distinct items from one restaurant and quantities of 1–3. Total equals quantity × historical unit price summed across items; no taxes or fees. Delivered orders have a partner and duration; pending/cancelled orders have null for both. Seven intentional defects support the cleaning exercise.

Database name in Compass: Assignment. JSON files were imported individually. Four counts (30, 10, 50, 15) are visible in the supplied Compass screenshot; the Orders count is obscured. Remaining results in this report are calculated from the supplied files or projected after proposed cleaning, not live execution evidence.

The generator supplied here reproduces the exact frozen dataset from an embedded snapshot; it is not the original random generation program. The raw files deliberately retain the seven defects.
