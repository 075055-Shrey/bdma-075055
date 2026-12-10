db = db.getSiblingDB("Assignment");
db.Orders.updateOne({order_id:"O001",customer_id:"C015"},
 {$set:{order_id:"O002"}})
db.Customers.updateOne({customer_id:"C003",area:{$exists:false}},
 {$set:{area:"Unknown"}})
db.Orders.updateOne({order_id:"O004"},{$set:{total_inr:1390}})
db.Orders.updateOne({order_id:"O005"},{$set:{order_date:null}})
db.Orders.updateMany({order_date:{$type:"string"}},
 [{$set:{order_date:{$dateFromString:{dateString:"$order_date",
 format:"%Y-%m-%d",onError:null}}}}])
db.Orders.updateOne({order_id:"O006"},{$set:{status:"Delivered"}})
db.menu_items.updateOne({item_id:"M050"},{$set:{price_inr:220}})
db.Orders.updateOne({order_id:"O008"},{$set:{customer_id:null}})
