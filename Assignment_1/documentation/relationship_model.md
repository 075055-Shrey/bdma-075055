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

## Relationship diagram

```mermaid
erDiagram
 Customers ||--o{ Orders : places
 Restaurant ||--o{ Orders : receives
 Restaurant ||--o{ menu_items : offers
 Delivery_partners o|--o{ Orders : delivers
 Orders }o--o{ menu_items : contains
```
