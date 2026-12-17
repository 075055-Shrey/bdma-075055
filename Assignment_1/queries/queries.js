// Run in mongosh after importing the four cleaned collections.
// Read-only queries apart from optional unique-index creation.
db = db.getSiblingDB("cafe_assignment1");

// 1. Counts: reconcile with the cleaning summary.
print("Q1: Collection counts");
for (const c of ["customers","products","orders","order_items"]) print(c + ": " + db.getCollection(c).countDocuments({}));

// 2. Filter: find beverages.
print("Q2: Beverages");
printjson(db.products.find({category:"Beverages"},{_id:0,product_name:1,category:1}).sort({product_name:1}).toArray());

// 3. Projection: show only product names and prices, highest first.
print("Q3: Five most expensive products");
printjson(db.products.find({},{_id:0,product_name:1,price_inr:1}).sort({price_inr:-1,product_id:1}).limit(5).toArray());

// 4. Count orders using embedded payment and channel information.
print("Q4: Number of UPI takeaway orders");
print(db.orders.countDocuments({channel:"Takeaway","payment.method":"UPI"}));

// 5. BSON date range query: first week of November.
print("Q5: First-week order count");
print(db.orders.countDocuments({order_date:{$gte:ISODate("2026-11-01T00:00:00Z"),$lt:ISODate("2026-11-08T00:00:00Z")}}));

// 6. Relationship-aware query: join orders with customers.
print("Q6: First five orders with customer details");
printjson(db.orders.aggregate([
  {$sort:{order_id:1}},{$limit:5},
  {$lookup:{from:"customers",localField:"customer_id",foreignField:"customer_id",as:"customer"}},
  {$unwind:"$customer"},
  {$project:{_id:0,order_id:1,customer_name:"$customer.name",channel:1}}
]).toArray());

// 7. Relationship-aware query: join order_items with products.
print("Q7: Five item lines with product names");
printjson(db.order_items.aggregate([
  {$sort:{item_id:1}},{$limit:5},
  {$lookup:{from:"products",localField:"product_id",foreignField:"product_id",as:"product"}},
  {$unwind:"$product"},
  {$project:{_id:0,item_id:1,order_id:1,product_name:"$product.product_name",quantity:1,line_total_inr:1}}
]).toArray());

// 8. Validate broken references (expect zero for each).
print("Q8: Broken references");
for(const [source,target,key] of [["orders","customers","customer_id"],["order_items","orders","order_id"],["order_items","products","product_id"]]){
  const result=db.getCollection(source).aggregate([
    {$lookup:{from:target,localField:key,foreignField:key,as:"matches"}},
    {$match:{"matches.0":{$exists:false}}},{$count:"broken"}
  ]).toArray();
  print(source+" -> "+target+": "+(result[0]?.broken || 0));
}
