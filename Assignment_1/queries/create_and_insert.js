// Optional alternative to Compass import. Run from extracted project folder:
// mongosh "<your MongoDB connection string>" --file queries/create_and_insert.js
// Never publish your connection string. This script refuses to overwrite collections.
const fs = require("fs");
db = db.getSiblingDB("cafe_assignment1");
const collections = [["customers","customer_id"],["products","product_id"],["orders","order_id"],["order_items","item_id"]];
if (collections.some(([name])=>db.getCollectionNames().includes(name))) {
  throw Error("One or more collections already exist. Use a fresh database or import manually; no existing data was deleted.");
}
for (const [name,key] of collections) {
  const rows=EJSON.parse(fs.readFileSync("data/cleaned/"+name+".json","utf8"),{relaxed:true});
  db.createCollection(name);
  db.getCollection(name).createIndex({[key]:1},{unique:true});
  printjson(db.getCollection(name).insertMany(rows));
  print(name+": "+db.getCollection(name).countDocuments({}));
}
