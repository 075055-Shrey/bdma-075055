# MongoDB Basics & Data Preparation — Food Delivery Management System

MongoDB Basics & Data Preparation

Online Food Ordering & Delivery Management System

Assignment 1 | Individual | 15 marks

Submitted by: Shray Gulati
Roll number: __________________
Course / section: __________________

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

## 2. Data model and relationships

| Parent / identifier | Child / reference | Cardinality |
| --- | --- | --- |
| Customers.customer_id | Orders.customer_id | 1:N |
| Restaurant.restaurant_id | Orders.restaurant_id | 1:N |
| Restaurant.restaurant_id | menu_items.restaurant_id | 1:N |
| Delivery_partners.partner_id | Orders.partner_id | 1:N (optional) |
| menu_items.item_id | Orders.items.item_id | M:N via items array |

MongoDB generates an ObjectId (_id) on import. Business identifiers are intended to be unique; the raw Orders collection contains a duplicate identifier. References are strings rather than ObjectIds. MongoDB does not enforce foreign keys automatically.

Embedding: Orders.items contains item identifiers, quantities and historical unit prices. These are read together with an order and preserve the transaction price even if the menu changes. Referencing: customer, restaurant, partner and menu master data remain separate to avoid repeating mutable information. A $lookup can retrieve related records.

Sample master documents (raw JSON)

Customers

```javascript
{"customer_id": "C001", "name": "Aarav Sharma", "area": "Lajpat Nagar", "loyalty_tier": "Silver"}
```

Restaurant

```javascript
{"restaurant_id": "R01", "name": "Spice Junction", "area": "Rohini", "cuisine": "North Indian"}
```

menu_items

```javascript
{"item_id": "M001", "restaurant_id": "R01", "name": "Dal Makhani", "price_inr": 260, "available": true}
```

Delivery_partners

```javascript
{"partner_id": "D01", "name": "Amit", "vehicle": "Bike"}
```

Sample order (raw JSON)

{

"order_id": "O001",

"customer_id": "C022",

"restaurant_id": "R10",

"partner_id": "D15",

"order_date": "2026-11-18",

"items": [

{ "item_id": "M050", "quantity": 3, "unit_price_inr": 220

},

{ "item_id": "M048", "quantity": 1, "unit_price_inr": 330

}

],

"total_inr": 990,

"status": "Delivered",

"payment_method": "Card",

"delivery_minutes": 64

}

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

## 4. Cleaning and validation log

The following defects were confirmed by inspecting the original JSON arrays. Corrections are proposed and the after counts are expected, pending execution in Compass.

| Issue / record | Before | Correction | After (expected) |
| --- | --- | --- | --- |
| Duplicate order ID | O001 twice | Rename second distinct order (C015) to unused O002 | 0 duplicate IDs |
| Missing area / C003 | 1 missing | Set Unknown; no invented locality | 0 missing; 1 unknown |
| Wrong type / O004 | 1 string total | Convert 1390 to number | 0 string totals |
| Invalid date / O005 | 2026-11-31 | Set null; convert valid dates to BSON Date | 0 invalid strings; 1 unknown date |
| Status / O006 | delivered | Normalize to Delivered | 0 invalid statuses |
| Negative price / M050 | -100 | Use 220, supported by all historical M050 line prices | 0 negative prices |
| Broken customer / O008 | C999 | Set null; retain order and log unresolved link | 0 dangling non-null links; 1 unknown customer |

The duplicate identifier is not a duplicate transaction: the two records have different customers and line items. O002 is absent in the raw file, so re-keying preserves both transactions. All five collection counts remain unchanged (205 total). Null partner/duration values for pending and cancelled orders are valid, not defects.

Pre-cleaning checks

```javascript
db.Orders.aggregate([{$group:{_id:"$order_id",n:{$sum:1}}},
```

{$match:{n:{$gt:1}}}]).toArray()

```javascript
db.Customers.countDocuments({area:{$exists:false}})
```

```javascript
db.Orders.countDocuments({total_inr:{$type:"string"}})
```

```javascript
db.Orders.countDocuments({order_date:"2026-11-31"})
```

```javascript
db.Orders.countDocuments({status:{$nin:["Delivered","Pending","Cancelled"]}})
```

```javascript
db.menu_items.countDocuments({price_inr:{$lte:0}})
```

```javascript
db.Orders.countDocuments({customer_id:{$nin:db.Customers.distinct("customer_id")}})
```

## 4. Cleaning commands and post-checks

Run in mongosh after selecting Assignment. Back up the raw JSON first. Run the cleaning block once, then verify the outputs.

```javascript
db.Orders.updateOne({order_id:"O001",customer_id:"C015"},
```

{$set:{order_id:"O002"}})

```javascript
db.Customers.updateOne({customer_id:"C003",area:{$exists:false}},
```

{$set:{area:"Unknown"}})

```javascript
db.Orders.updateOne({order_id:"O004"},{$set:{total_inr:1390}})
```

```javascript
db.Orders.updateOne({order_id:"O005"},{$set:{order_date:null}})
```

```javascript
db.Orders.updateMany({order_date:{$type:"string"}},
```

[{$set:{order_date:{$dateFromString:{dateString:"$order_date",

format:"%Y-%m-%d",onError:null}}}}])

```javascript
db.Orders.updateOne({order_id:"O006"},{$set:{status:"Delivered"}})
```

```javascript
db.menu_items.updateOne({item_id:"M050"},{$set:{price_inr:220}})
```

```javascript
db.Orders.updateOne({order_id:"O008"},{$set:{customer_id:null}})
```

Validation after cleaning

```javascript
db.Orders.countDocuments({order_date:{$type:"string"}})
```

```javascript
db.Orders.countDocuments({order_date:null})
```

```javascript
db.Orders.countDocuments({customer_id:null})
```

```javascript
db.Orders.countDocuments({customer_id:{$nin:[null,...db.Customers.distinct("customer_id")]}})
```

```javascript
db.Orders.countDocuments({restaurant_id:{$nin:db.Restaurant.distinct("restaurant_id")}})
```

```javascript
db.Orders.countDocuments({partner_id:{$nin:[null,...db.Delivery_partners.distinct("partner_id")]}})
```

```javascript
db.menu_items.countDocuments({restaurant_id:{$nin:db.Restaurant.distinct("restaurant_id")}})
```

```javascript
db.Orders.countDocuments({"items.item_id":{$nin:db.menu_items.distinct("item_id")}})
```

Expected results in order: 0, 1, 1, 0, 0, 0, 0, 0. Repeat the pre-cleaning checks (exclude null from the customer reference check).

## 5. MongoDB creation and basic queries

The full creation/insertion script supplied with this report targets Assignment and uses the exact Compass collection names. Run only on an empty database; do not reinsert into the already imported database. Example syntax:

```javascript
use Assignment
```

```javascript
db.createCollection("Customers")
```

```javascript
db.Customers.insertOne({customer_id:"C001",name:"Aarav Sharma",
```

area:"Lajpat Nagar",loyalty_tier:"Silver"})

The example illustrates creation and insertion only; the full script inserts all 205 raw documents.

Filter delivered orders

```javascript
db.Orders.find({status:"Delivered"})
```

Expected output: 88 documents after normalization.

Projection

```javascript
db.Customers.find({}, {_id:0,customer_id:1,name:1})
```

Expected output: 30 customer IDs and names, excluding other fields.

Sort menu prices

```javascript
db.menu_items.find({}, {_id:0,name:1,price_inr:1}).sort({price_inr:-1}).limit(5)
```

Expected output: Five highest-priced menu items.

Count high-value orders

```javascript
db.Orders.countDocuments({total_inr:{$gt:500}})
```

Expected output: 76 orders, across all statuses.

Count all orders

```javascript
db.Orders.countDocuments()
```

Expected output: 100 orders; re-keying preserves both distinct transactions.

## 5. Relationship-aware queries

```javascript
db.Orders.aggregate([
```

{$match:{order_id:"O001"}},

{$lookup:{from:"Customers",localField:"customer_id",

foreignField:"customer_id",as:"customer"}},

{$project:{_id:0,order_id:1,total_inr:1,"customer.name":1}}

]).toArray()

Joins an order to its customer using the referenced ID. Expected: O001, total INR 990, customer Sara Sharma.

```javascript
db.Orders.aggregate([
```

{$match:{status:"Delivered"}},

{$unwind:"$items"},

{$group:{_id:"$items.item_id",units:{$sum:"$items.quantity"}}},

{$lookup:{from:"menu_items",localField:"_id",

foreignField:"item_id",as:"menu"}},

{$project:{units:1,"menu.name":1}},

{$sort:{units:-1,_id:1}},{$limit:5}

]).toArray()

Unwinds embedded line items, totals delivered units by item and joins menu names. Expected: five top-selling items by units.

```javascript
db.Orders.aggregate([
```

{$match:{status:"Delivered"}},

{$group:{_id:null,revenue:{$sum:"$total_inr"},orders:{$sum:1}}}

]).toArray()

Expected: 88 delivered orders and INR 80,260 delivered order value. This is gross order value, not profit.

## 6. Conclusion

The model combines embedding and referencing to represent a food delivery operation. Cleaning preserves distinct orders and explicitly records unknown values. Queries demonstrate basic retrieval and cross-collection analysis. Live cleaning and query outputs must be verified before final submission.

## Appendix — practical evidence

Compass screenshot supplied by the student: Assignment database and four visible collection counts. Orders count is obscured by the notification.

Add screenshots of post-cleaning checks and query outputs after executing the accompanying commands.

[Compass evidence](../output/compass_import.png)
