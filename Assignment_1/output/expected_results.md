# Expected results (not live execution)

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

See [cleaning log](../documentation/cleaning_log.md) for expected validation counts.
