db = db.getSiblingDB("Assignment");
for (const c of ["Customers","Restaurant","menu_items","Delivery_partners","Orders"]) print(c + ": " + db.getCollection(c).countDocuments());
printjson({
 duplicateIds: db.Orders.aggregate([{$group:{_id:"$order_id",n:{$sum:1}}},{$match:{n:{$gt:1}}}]).toArray(),
 missingArea: db.Customers.countDocuments({area:{$exists:false}}),
 stringTotals: db.Orders.countDocuments({total_inr:{$type:"string"}}),
 invalidDate: db.Orders.countDocuments({order_date:"2026-11-31"}),
 stringDates: db.Orders.countDocuments({order_date:{$type:"string"}}),
 unknownDate: db.Orders.countDocuments({order_date:null}),
 invalidStatus: db.Orders.countDocuments({status:{$nin:["Delivered","Pending","Cancelled"]}}),
 nonpositivePrice: db.menu_items.countDocuments({price_inr:{$lte:0}}),
 brokenCustomer: db.Orders.countDocuments({customer_id:{$nin:[null,...db.Customers.distinct("customer_id")]}}),
 unknownCustomer: db.Orders.countDocuments({customer_id:null}),
 brokenRestaurant: db.Orders.countDocuments({restaurant_id:{$nin:db.Restaurant.distinct("restaurant_id")}}),
 brokenPartner: db.Orders.countDocuments({partner_id:{$nin:[null,...db.Delivery_partners.distinct("partner_id")]}}),
 brokenMenuRestaurant: db.menu_items.countDocuments({restaurant_id:{$nin:db.Restaurant.distinct("restaurant_id")}}),
 brokenItem: db.Orders.countDocuments({items:{$elemMatch:{item_id:{$nin:db.menu_items.distinct("item_id")}}}})
});
