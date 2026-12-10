## 3. Data dictionary — master collections

All fields below are required unless stated otherwise. Text identifiers are case-sensitive. “Unknown” is an explicit placeholder for an unavailable customer area, not a verified location.

| Collection / field | Meaning | Type / unit | Allowed values / missing |
| --- | --- | --- | --- |
| All / _id | MongoDB primary key | ObjectId | Unique; no |
| Customers / customer_id | Customer key | String | C001–C030; no |
| Customers / name | Customer name | String | Nonempty; no |
| Customers / area | Customer locality | String | Dwarka, Rohini, Saket, Janakpuri, Pitampura, Lajpat Nagar, Unknown; no |
| Customers / loyalty_tier | Loyalty level | String | Bronze, Silver, Gold; no |
| Restaurant / restaurant_id | Restaurant key | String | R01–R10; no |
| Restaurant / name | Restaurant name | String | Nonempty; no |
| Restaurant / area | Restaurant locality | String | Dwarka, Rohini, Saket, Janakpuri, Pitampura, Lajpat Nagar; no |
| Restaurant / cuisine | Cuisine category | String | North Indian, South Indian, Italian, Chinese, Fast Food, Healthy; no |
| menu_items / item_id | Menu key | String | M001–M050; no |
| menu_items / restaurant_id | Restaurant reference | String | Existing restaurant; no |
| menu_items / name | Food name | String | Nonempty; no |
| menu_items / price_inr | Current price | Number / INR | Positive; no |
| menu_items / available | Availability | Boolean | true or false; no |
| Delivery_partners / partner_id | Partner key | String | D01–D15; no |
| Delivery_partners / name | Partner name | String | Nonempty; no |
| Delivery_partners / vehicle | Vehicle category | String | Bike, Scooter, Electric scooter; no |

## 3. Data dictionary — Orders

| Field | Meaning | Type / unit | Allowed values / missing |
| --- | --- | --- | --- |
| order_id | Order key | String | O001–O100; unique; no |
| customer_id | Customer reference | String | Existing customer or null if unresolved; null only for documented exception |
| restaurant_id | Restaurant reference | String | Existing restaurant; no |
| partner_id | Delivery partner reference | String / null | Existing partner if delivered; null otherwise |
| order_date | Order date | BSON Date after cleaning | November 2026; null if invalid and unrecoverable |
| items | Purchased line items | Array of objects | 1–3 distinct items; no |
| items.item_id | Menu reference | String | Existing item from order restaurant; no |
| items.quantity | Units purchased | Integer / units | 1–3; no |
| items.unit_price_inr | Historical unit price | Number / INR | Positive; no |
| total_inr | Order value | Number / INR | Sum of line totals; no |
| status | Order state | String | Delivered, Pending, Cancelled; no |
| payment_method | Payment channel | String | Cash, Card, UPI; no |
| delivery_minutes | Delivery duration | Integer / minutes | 15–65 in generated data; null for non-delivered |

Date and customer reference exceptions are retained as null rather than inventing a date or customer identity. They remain documented quality exceptions and must be excluded from analyses that require those fields.
