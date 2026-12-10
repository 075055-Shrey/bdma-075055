db = db.getSiblingDB("Assignment");
printjson(db.Orders.find({status:"Delivered"}).toArray());
printjson(db.Customers.find({}, {_id:0,customer_id:1,name:1}).toArray());
printjson(db.menu_items.find({}, {_id:0,name:1,price_inr:1}).sort({price_inr:-1}).limit(5).toArray());
printjson(db.Orders.countDocuments({total_inr:{$gt:500}}));
printjson(db.Orders.countDocuments());
printjson(db.Orders.aggregate([
 {$match:{order_id:"O001"}},
 {$lookup:{from:"Customers",localField:"customer_id",
 foreignField:"customer_id",as:"customer"}},
 {$project:{_id:0,order_id:1,total_inr:1,"customer.name":1}}
]).toArray());
printjson(db.Orders.aggregate([
 {$match:{status:"Delivered"}},
 {$unwind:"$items"},
 {$group:{_id:"$items.item_id",units:{$sum:"$items.quantity"}}},
 {$lookup:{from:"menu_items",localField:"_id",
 foreignField:"item_id",as:"menu"}},
 {$project:{units:1,"menu.name":1}},
 {$sort:{units:-1,_id:1}},{$limit:5}
]).toArray());
printjson(db.Orders.aggregate([
 {$match:{status:"Delivered"}},
 {$group:{_id:null,revenue:{$sum:"$total_inr"},orders:{$sum:1}}}
]).toArray());
