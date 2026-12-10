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
