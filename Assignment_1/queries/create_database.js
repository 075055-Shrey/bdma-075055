const target = db.getSiblingDB("Assignment");
if (target.getCollectionNames().length) throw new Error("Use an empty Assignment database only");
target.createCollection("Customers");
target.getCollection("Customers").insertMany([
  {
    "customer_id": "C001",
    "name": "Aarav Sharma",
    "area": "Lajpat Nagar",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C002",
    "name": "Aarav Gupta",
    "area": "Rohini",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C003",
    "name": "Aarav Verma",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C004",
    "name": "Riya Sharma",
    "area": "Dwarka",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C005",
    "name": "Riya Gupta",
    "area": "Lajpat Nagar",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C006",
    "name": "Riya Verma",
    "area": "Lajpat Nagar",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C007",
    "name": "Kabir Sharma",
    "area": "Pitampura",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C008",
    "name": "Kabir Gupta",
    "area": "Pitampura",
    "loyalty_tier": "Gold"
  },
  {
    "customer_id": "C009",
    "name": "Kabir Verma",
    "area": "Rohini",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C010",
    "name": "Meera Sharma",
    "area": "Rohini",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C011",
    "name": "Meera Gupta",
    "area": "Dwarka",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C012",
    "name": "Meera Verma",
    "area": "Pitampura",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C013",
    "name": "Ishaan Sharma",
    "area": "Pitampura",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C014",
    "name": "Ishaan Gupta",
    "area": "Lajpat Nagar",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C015",
    "name": "Ishaan Verma",
    "area": "Lajpat Nagar",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C016",
    "name": "Ananya Sharma",
    "area": "Janakpuri",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C017",
    "name": "Ananya Gupta",
    "area": "Janakpuri",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C018",
    "name": "Ananya Verma",
    "area": "Saket",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C019",
    "name": "Dev Sharma",
    "area": "Dwarka",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C020",
    "name": "Dev Gupta",
    "area": "Janakpuri",
    "loyalty_tier": "Gold"
  },
  {
    "customer_id": "C021",
    "name": "Dev Verma",
    "area": "Saket",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C022",
    "name": "Sara Sharma",
    "area": "Dwarka",
    "loyalty_tier": "Gold"
  },
  {
    "customer_id": "C023",
    "name": "Sara Gupta",
    "area": "Rohini",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C024",
    "name": "Sara Verma",
    "area": "Janakpuri",
    "loyalty_tier": "Silver"
  },
  {
    "customer_id": "C025",
    "name": "Arjun Sharma",
    "area": "Saket",
    "loyalty_tier": "Gold"
  },
  {
    "customer_id": "C026",
    "name": "Arjun Gupta",
    "area": "Pitampura",
    "loyalty_tier": "Gold"
  },
  {
    "customer_id": "C027",
    "name": "Arjun Verma",
    "area": "Rohini",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C028",
    "name": "Diya Sharma",
    "area": "Janakpuri",
    "loyalty_tier": "Bronze"
  },
  {
    "customer_id": "C029",
    "name": "Diya Gupta",
    "area": "Rohini",
    "loyalty_tier": "Gold"
  },
  {
    "customer_id": "C030",
    "name": "Diya Verma",
    "area": "Rohini",
    "loyalty_tier": "Bronze"
  }
]);
target.createCollection("Restaurant");
target.getCollection("Restaurant").insertMany([
  {
    "restaurant_id": "R01",
    "name": "Spice Junction",
    "area": "Rohini",
    "cuisine": "North Indian"
  },
  {
    "restaurant_id": "R02",
    "name": "Pizza Grove",
    "area": "Dwarka",
    "cuisine": "Italian"
  },
  {
    "restaurant_id": "R03",
    "name": "Wok Street",
    "area": "Saket",
    "cuisine": "Chinese"
  },
  {
    "restaurant_id": "R04",
    "name": "South Plate",
    "area": "Janakpuri",
    "cuisine": "South Indian"
  },
  {
    "restaurant_id": "R05",
    "name": "Burger Yard",
    "area": "Pitampura",
    "cuisine": "Fast Food"
  },
  {
    "restaurant_id": "R06",
    "name": "Curry Corner",
    "area": "Lajpat Nagar",
    "cuisine": "North Indian"
  },
  {
    "restaurant_id": "R07",
    "name": "Roll House",
    "area": "Rohini",
    "cuisine": "Fast Food"
  },
  {
    "restaurant_id": "R08",
    "name": "Pasta Studio",
    "area": "Dwarka",
    "cuisine": "Italian"
  },
  {
    "restaurant_id": "R09",
    "name": "Dosa Hub",
    "area": "Saket",
    "cuisine": "South Indian"
  },
  {
    "restaurant_id": "R10",
    "name": "Bowl Kitchen",
    "area": "Janakpuri",
    "cuisine": "Healthy"
  }
]);
target.createCollection("menu_items");
target.getCollection("menu_items").insertMany([
  {
    "item_id": "M001",
    "restaurant_id": "R01",
    "name": "Dal Makhani",
    "price_inr": 260,
    "available": true
  },
  {
    "item_id": "M002",
    "restaurant_id": "R01",
    "name": "Paneer Tikka",
    "price_inr": 310,
    "available": true
  },
  {
    "item_id": "M003",
    "restaurant_id": "R01",
    "name": "Butter Naan",
    "price_inr": 200,
    "available": true
  },
  {
    "item_id": "M004",
    "restaurant_id": "R01",
    "name": "Rajma Rice",
    "price_inr": 120,
    "available": true
  },
  {
    "item_id": "M005",
    "restaurant_id": "R01",
    "name": "Chole Bhature",
    "price_inr": 100,
    "available": true
  },
  {
    "item_id": "M006",
    "restaurant_id": "R02",
    "name": "Margherita",
    "price_inr": 220,
    "available": true
  },
  {
    "item_id": "M007",
    "restaurant_id": "R02",
    "name": "Farmhouse Pizza",
    "price_inr": 260,
    "available": true
  },
  {
    "item_id": "M008",
    "restaurant_id": "R02",
    "name": "Garlic Bread",
    "price_inr": 130,
    "available": true
  },
  {
    "item_id": "M009",
    "restaurant_id": "R02",
    "name": "Veg Supreme",
    "price_inr": 220,
    "available": true
  },
  {
    "item_id": "M010",
    "restaurant_id": "R02",
    "name": "Cheese Pizza",
    "price_inr": 140,
    "available": true
  },
  {
    "item_id": "M011",
    "restaurant_id": "R03",
    "name": "Hakka Noodles",
    "price_inr": 320,
    "available": true
  },
  {
    "item_id": "M012",
    "restaurant_id": "R03",
    "name": "Fried Rice",
    "price_inr": 250,
    "available": true
  },
  {
    "item_id": "M013",
    "restaurant_id": "R03",
    "name": "Manchurian",
    "price_inr": 370,
    "available": true
  },
  {
    "item_id": "M014",
    "restaurant_id": "R03",
    "name": "Spring Rolls",
    "price_inr": 310,
    "available": true
  },
  {
    "item_id": "M015",
    "restaurant_id": "R03",
    "name": "Chilli Paneer",
    "price_inr": 180,
    "available": true
  },
  {
    "item_id": "M016",
    "restaurant_id": "R04",
    "name": "Idli",
    "price_inr": 310,
    "available": true
  },
  {
    "item_id": "M017",
    "restaurant_id": "R04",
    "name": "Vada",
    "price_inr": 300,
    "available": true
  },
  {
    "item_id": "M018",
    "restaurant_id": "R04",
    "name": "Masala Dosa",
    "price_inr": 210,
    "available": true
  },
  {
    "item_id": "M019",
    "restaurant_id": "R04",
    "name": "Uttapam",
    "price_inr": 250,
    "available": true
  },
  {
    "item_id": "M020",
    "restaurant_id": "R04",
    "name": "Filter Coffee",
    "price_inr": 120,
    "available": true
  },
  {
    "item_id": "M021",
    "restaurant_id": "R05",
    "name": "Veg Burger",
    "price_inr": 180,
    "available": true
  },
  {
    "item_id": "M022",
    "restaurant_id": "R05",
    "name": "Chicken Burger",
    "price_inr": 230,
    "available": true
  },
  {
    "item_id": "M023",
    "restaurant_id": "R05",
    "name": "Fries",
    "price_inr": 180,
    "available": true
  },
  {
    "item_id": "M024",
    "restaurant_id": "R05",
    "name": "Wrap",
    "price_inr": 370,
    "available": true
  },
  {
    "item_id": "M025",
    "restaurant_id": "R05",
    "name": "Shake",
    "price_inr": 320,
    "available": true
  },
  {
    "item_id": "M026",
    "restaurant_id": "R06",
    "name": "Butter Chicken",
    "price_inr": 250,
    "available": true
  },
  {
    "item_id": "M027",
    "restaurant_id": "R06",
    "name": "Shahi Paneer",
    "price_inr": 220,
    "available": true
  },
  {
    "item_id": "M028",
    "restaurant_id": "R06",
    "name": "Jeera Rice",
    "price_inr": 280,
    "available": true
  },
  {
    "item_id": "M029",
    "restaurant_id": "R06",
    "name": "Tandoori Roti",
    "price_inr": 110,
    "available": true
  },
  {
    "item_id": "M030",
    "restaurant_id": "R06",
    "name": "Dal Tadka",
    "price_inr": 220,
    "available": true
  },
  {
    "item_id": "M031",
    "restaurant_id": "R07",
    "name": "Paneer Roll",
    "price_inr": 100,
    "available": true
  },
  {
    "item_id": "M032",
    "restaurant_id": "R07",
    "name": "Chicken Roll",
    "price_inr": 280,
    "available": true
  },
  {
    "item_id": "M033",
    "restaurant_id": "R07",
    "name": "Egg Roll",
    "price_inr": 330,
    "available": true
  },
  {
    "item_id": "M034",
    "restaurant_id": "R07",
    "name": "Veg Roll",
    "price_inr": 250,
    "available": true
  },
  {
    "item_id": "M035",
    "restaurant_id": "R07",
    "name": "Fries",
    "price_inr": 120,
    "available": true
  },
  {
    "item_id": "M036",
    "restaurant_id": "R08",
    "name": "Alfredo Pasta",
    "price_inr": 210,
    "available": true
  },
  {
    "item_id": "M037",
    "restaurant_id": "R08",
    "name": "Arrabbiata",
    "price_inr": 280,
    "available": true
  },
  {
    "item_id": "M038",
    "restaurant_id": "R08",
    "name": "Lasagna",
    "price_inr": 210,
    "available": true
  },
  {
    "item_id": "M039",
    "restaurant_id": "R08",
    "name": "Bruschetta",
    "price_inr": 390,
    "available": true
  },
  {
    "item_id": "M040",
    "restaurant_id": "R08",
    "name": "Pesto Pasta",
    "price_inr": 330,
    "available": true
  },
  {
    "item_id": "M041",
    "restaurant_id": "R09",
    "name": "Plain Dosa",
    "price_inr": 370,
    "available": true
  },
  {
    "item_id": "M042",
    "restaurant_id": "R09",
    "name": "Rava Dosa",
    "price_inr": 170,
    "available": true
  },
  {
    "item_id": "M043",
    "restaurant_id": "R09",
    "name": "Idli",
    "price_inr": 240,
    "available": true
  },
  {
    "item_id": "M044",
    "restaurant_id": "R09",
    "name": "Vada",
    "price_inr": 160,
    "available": true
  },
  {
    "item_id": "M045",
    "restaurant_id": "R09",
    "name": "Upma",
    "price_inr": 230,
    "available": true
  },
  {
    "item_id": "M046",
    "restaurant_id": "R10",
    "name": "Quinoa Bowl",
    "price_inr": 240,
    "available": true
  },
  {
    "item_id": "M047",
    "restaurant_id": "R10",
    "name": "Salad",
    "price_inr": 350,
    "available": true
  },
  {
    "item_id": "M048",
    "restaurant_id": "R10",
    "name": "Fruit Bowl",
    "price_inr": 330,
    "available": true
  },
  {
    "item_id": "M049",
    "restaurant_id": "R10",
    "name": "Protein Bowl",
    "price_inr": 310,
    "available": true
  },
  {
    "item_id": "M050",
    "restaurant_id": "R10",
    "name": "Smoothie",
    "price_inr": -100,
    "available": true
  }
]);
target.createCollection("Delivery_partners");
target.getCollection("Delivery_partners").insertMany([
  {
    "partner_id": "D01",
    "name": "Amit",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D02",
    "name": "Rohit",
    "vehicle": "Electric scooter"
  },
  {
    "partner_id": "D03",
    "name": "Vikas",
    "vehicle": "Scooter"
  },
  {
    "partner_id": "D04",
    "name": "Manish",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D05",
    "name": "Neeraj",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D06",
    "name": "Deepak",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D07",
    "name": "Sahil",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D08",
    "name": "Karan",
    "vehicle": "Electric scooter"
  },
  {
    "partner_id": "D09",
    "name": "Mohit",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D10",
    "name": "Ravi",
    "vehicle": "Electric scooter"
  },
  {
    "partner_id": "D11",
    "name": "Nitin",
    "vehicle": "Scooter"
  },
  {
    "partner_id": "D12",
    "name": "Ajay",
    "vehicle": "Electric scooter"
  },
  {
    "partner_id": "D13",
    "name": "Varun",
    "vehicle": "Bike"
  },
  {
    "partner_id": "D14",
    "name": "Akash",
    "vehicle": "Scooter"
  },
  {
    "partner_id": "D15",
    "name": "Sumit",
    "vehicle": "Scooter"
  }
]);
target.createCollection("Orders");
target.getCollection("Orders").insertMany([
  {
    "order_id": "O001",
    "customer_id": "C022",
    "restaurant_id": "R10",
    "partner_id": "D15",
    "order_date": "2026-11-18",
    "items": [
      {
        "item_id": "M050",
        "quantity": 3,
        "unit_price_inr": 220
      },
      {
        "item_id": "M048",
        "quantity": 1,
        "unit_price_inr": 330
      }
    ],
    "total_inr": 990,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 64
  },
  {
    "order_id": "O001",
    "customer_id": "C015",
    "restaurant_id": "R06",
    "partner_id": "D01",
    "order_date": "2026-11-24",
    "items": [
      {
        "item_id": "M028",
        "quantity": 2,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 560,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 31
  },
  {
    "order_id": "O003",
    "customer_id": "C027",
    "restaurant_id": "R09",
    "partner_id": "D11",
    "order_date": "2026-11-17",
    "items": [
      {
        "item_id": "M045",
        "quantity": 1,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 230,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 27
  },
  {
    "order_id": "O004",
    "customer_id": "C001",
    "restaurant_id": "R03",
    "partner_id": "D02",
    "order_date": "2026-11-30",
    "items": [
      {
        "item_id": "M012",
        "quantity": 3,
        "unit_price_inr": 250
      },
      {
        "item_id": "M011",
        "quantity": 2,
        "unit_price_inr": 320
      }
    ],
    "total_inr": "1390",
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 34
  },
  {
    "order_id": "O005",
    "customer_id": "C003",
    "restaurant_id": "R04",
    "partner_id": "D12",
    "order_date": "2026-11-31",
    "items": [
      {
        "item_id": "M017",
        "quantity": 3,
        "unit_price_inr": 300
      }
    ],
    "total_inr": 900,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 63
  },
  {
    "order_id": "O006",
    "customer_id": "C018",
    "restaurant_id": "R09",
    "partner_id": "D03",
    "order_date": "2026-11-09",
    "items": [
      {
        "item_id": "M042",
        "quantity": 3,
        "unit_price_inr": 170
      }
    ],
    "total_inr": 510,
    "status": "delivered",
    "payment_method": "Cash",
    "delivery_minutes": 53
  },
  {
    "order_id": "O007",
    "customer_id": "C023",
    "restaurant_id": "R07",
    "partner_id": "D05",
    "order_date": "2026-11-13",
    "items": [
      {
        "item_id": "M035",
        "quantity": 3,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 360,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 56
  },
  {
    "order_id": "O008",
    "customer_id": "C999",
    "restaurant_id": "R06",
    "partner_id": "D06",
    "order_date": "2026-11-01",
    "items": [
      {
        "item_id": "M030",
        "quantity": 1,
        "unit_price_inr": 220
      },
      {
        "item_id": "M029",
        "quantity": 1,
        "unit_price_inr": 110
      }
    ],
    "total_inr": 330,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 50
  },
  {
    "order_id": "O009",
    "customer_id": "C003",
    "restaurant_id": "R04",
    "partner_id": "D15",
    "order_date": "2026-11-02",
    "items": [
      {
        "item_id": "M017",
        "quantity": 3,
        "unit_price_inr": 300
      },
      {
        "item_id": "M016",
        "quantity": 3,
        "unit_price_inr": 310
      },
      {
        "item_id": "M019",
        "quantity": 1,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 2080,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 19
  },
  {
    "order_id": "O010",
    "customer_id": "C007",
    "restaurant_id": "R09",
    "partner_id": "D09",
    "order_date": "2026-11-05",
    "items": [
      {
        "item_id": "M043",
        "quantity": 3,
        "unit_price_inr": 240
      }
    ],
    "total_inr": 720,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 51
  },
  {
    "order_id": "O011",
    "customer_id": "C004",
    "restaurant_id": "R10",
    "partner_id": "D11",
    "order_date": "2026-11-14",
    "items": [
      {
        "item_id": "M047",
        "quantity": 2,
        "unit_price_inr": 350
      },
      {
        "item_id": "M049",
        "quantity": 1,
        "unit_price_inr": 310
      }
    ],
    "total_inr": 1010,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 42
  },
  {
    "order_id": "O012",
    "customer_id": "C026",
    "restaurant_id": "R07",
    "partner_id": "D14",
    "order_date": "2026-11-04",
    "items": [
      {
        "item_id": "M031",
        "quantity": 1,
        "unit_price_inr": 100
      },
      {
        "item_id": "M035",
        "quantity": 2,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 340,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 27
  },
  {
    "order_id": "O013",
    "customer_id": "C028",
    "restaurant_id": "R04",
    "partner_id": "D15",
    "order_date": "2026-11-03",
    "items": [
      {
        "item_id": "M019",
        "quantity": 1,
        "unit_price_inr": 250
      },
      {
        "item_id": "M017",
        "quantity": 2,
        "unit_price_inr": 300
      },
      {
        "item_id": "M020",
        "quantity": 2,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 1090,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 50
  },
  {
    "order_id": "O014",
    "customer_id": "C030",
    "restaurant_id": "R02",
    "partner_id": "D13",
    "order_date": "2026-11-28",
    "items": [
      {
        "item_id": "M010",
        "quantity": 1,
        "unit_price_inr": 140
      }
    ],
    "total_inr": 140,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 25
  },
  {
    "order_id": "O015",
    "customer_id": "C013",
    "restaurant_id": "R07",
    "partner_id": "D01",
    "order_date": "2026-11-13",
    "items": [
      {
        "item_id": "M034",
        "quantity": 2,
        "unit_price_inr": 250
      },
      {
        "item_id": "M032",
        "quantity": 1,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 780,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 65
  },
  {
    "order_id": "O016",
    "customer_id": "C007",
    "restaurant_id": "R08",
    "partner_id": "D01",
    "order_date": "2026-11-19",
    "items": [
      {
        "item_id": "M039",
        "quantity": 1,
        "unit_price_inr": 390
      },
      {
        "item_id": "M040",
        "quantity": 1,
        "unit_price_inr": 330
      }
    ],
    "total_inr": 720,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 49
  },
  {
    "order_id": "O017",
    "customer_id": "C006",
    "restaurant_id": "R01",
    "partner_id": null,
    "order_date": "2026-11-02",
    "items": [
      {
        "item_id": "M003",
        "quantity": 3,
        "unit_price_inr": 200
      },
      {
        "item_id": "M001",
        "quantity": 2,
        "unit_price_inr": 260
      },
      {
        "item_id": "M004",
        "quantity": 3,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 1480,
    "status": "Cancelled",
    "payment_method": "Cash",
    "delivery_minutes": null
  },
  {
    "order_id": "O018",
    "customer_id": "C022",
    "restaurant_id": "R02",
    "partner_id": "D14",
    "order_date": "2026-11-08",
    "items": [
      {
        "item_id": "M006",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 660,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 22
  },
  {
    "order_id": "O019",
    "customer_id": "C020",
    "restaurant_id": "R10",
    "partner_id": "D02",
    "order_date": "2026-11-14",
    "items": [
      {
        "item_id": "M050",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 660,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 52
  },
  {
    "order_id": "O020",
    "customer_id": "C009",
    "restaurant_id": "R10",
    "partner_id": "D07",
    "order_date": "2026-11-05",
    "items": [
      {
        "item_id": "M048",
        "quantity": 3,
        "unit_price_inr": 330
      },
      {
        "item_id": "M050",
        "quantity": 3,
        "unit_price_inr": 220
      },
      {
        "item_id": "M046",
        "quantity": 2,
        "unit_price_inr": 240
      }
    ],
    "total_inr": 2130,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 56
  },
  {
    "order_id": "O021",
    "customer_id": "C019",
    "restaurant_id": "R05",
    "partner_id": null,
    "order_date": "2026-11-04",
    "items": [
      {
        "item_id": "M023",
        "quantity": 1,
        "unit_price_inr": 180
      },
      {
        "item_id": "M021",
        "quantity": 2,
        "unit_price_inr": 180
      }
    ],
    "total_inr": 540,
    "status": "Pending",
    "payment_method": "UPI",
    "delivery_minutes": null
  },
  {
    "order_id": "O022",
    "customer_id": "C030",
    "restaurant_id": "R09",
    "partner_id": "D06",
    "order_date": "2026-11-29",
    "items": [
      {
        "item_id": "M045",
        "quantity": 2,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 460,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 30
  },
  {
    "order_id": "O023",
    "customer_id": "C020",
    "restaurant_id": "R06",
    "partner_id": "D13",
    "order_date": "2026-11-21",
    "items": [
      {
        "item_id": "M027",
        "quantity": 3,
        "unit_price_inr": 220
      },
      {
        "item_id": "M029",
        "quantity": 3,
        "unit_price_inr": 110
      }
    ],
    "total_inr": 990,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 15
  },
  {
    "order_id": "O024",
    "customer_id": "C024",
    "restaurant_id": "R09",
    "partner_id": "D09",
    "order_date": "2026-11-05",
    "items": [
      {
        "item_id": "M041",
        "quantity": 2,
        "unit_price_inr": 370
      },
      {
        "item_id": "M042",
        "quantity": 1,
        "unit_price_inr": 170
      }
    ],
    "total_inr": 910,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 33
  },
  {
    "order_id": "O025",
    "customer_id": "C017",
    "restaurant_id": "R10",
    "partner_id": "D08",
    "order_date": "2026-11-09",
    "items": [
      {
        "item_id": "M048",
        "quantity": 1,
        "unit_price_inr": 330
      }
    ],
    "total_inr": 330,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 20
  },
  {
    "order_id": "O026",
    "customer_id": "C006",
    "restaurant_id": "R07",
    "partner_id": "D12",
    "order_date": "2026-11-15",
    "items": [
      {
        "item_id": "M031",
        "quantity": 2,
        "unit_price_inr": 100
      },
      {
        "item_id": "M035",
        "quantity": 1,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 320,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 60
  },
  {
    "order_id": "O027",
    "customer_id": "C027",
    "restaurant_id": "R07",
    "partner_id": "D06",
    "order_date": "2026-11-19",
    "items": [
      {
        "item_id": "M031",
        "quantity": 3,
        "unit_price_inr": 100
      },
      {
        "item_id": "M035",
        "quantity": 1,
        "unit_price_inr": 120
      },
      {
        "item_id": "M034",
        "quantity": 3,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 1170,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 24
  },
  {
    "order_id": "O028",
    "customer_id": "C029",
    "restaurant_id": "R07",
    "partner_id": "D15",
    "order_date": "2026-11-26",
    "items": [
      {
        "item_id": "M031",
        "quantity": 2,
        "unit_price_inr": 100
      }
    ],
    "total_inr": 200,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 37
  },
  {
    "order_id": "O029",
    "customer_id": "C030",
    "restaurant_id": "R04",
    "partner_id": "D15",
    "order_date": "2026-11-08",
    "items": [
      {
        "item_id": "M017",
        "quantity": 3,
        "unit_price_inr": 300
      },
      {
        "item_id": "M016",
        "quantity": 2,
        "unit_price_inr": 310
      },
      {
        "item_id": "M020",
        "quantity": 3,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 1880,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 26
  },
  {
    "order_id": "O030",
    "customer_id": "C026",
    "restaurant_id": "R07",
    "partner_id": "D15",
    "order_date": "2026-11-14",
    "items": [
      {
        "item_id": "M032",
        "quantity": 3,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 840,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 62
  },
  {
    "order_id": "O031",
    "customer_id": "C008",
    "restaurant_id": "R04",
    "partner_id": "D04",
    "order_date": "2026-11-27",
    "items": [
      {
        "item_id": "M017",
        "quantity": 2,
        "unit_price_inr": 300
      },
      {
        "item_id": "M016",
        "quantity": 1,
        "unit_price_inr": 310
      }
    ],
    "total_inr": 910,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 37
  },
  {
    "order_id": "O032",
    "customer_id": "C013",
    "restaurant_id": "R05",
    "partner_id": "D06",
    "order_date": "2026-11-09",
    "items": [
      {
        "item_id": "M022",
        "quantity": 1,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 230,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 64
  },
  {
    "order_id": "O033",
    "customer_id": "C001",
    "restaurant_id": "R05",
    "partner_id": "D02",
    "order_date": "2026-11-29",
    "items": [
      {
        "item_id": "M025",
        "quantity": 3,
        "unit_price_inr": 320
      },
      {
        "item_id": "M024",
        "quantity": 3,
        "unit_price_inr": 370
      }
    ],
    "total_inr": 2070,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 26
  },
  {
    "order_id": "O034",
    "customer_id": "C024",
    "restaurant_id": "R10",
    "partner_id": "D13",
    "order_date": "2026-11-11",
    "items": [
      {
        "item_id": "M046",
        "quantity": 3,
        "unit_price_inr": 240
      },
      {
        "item_id": "M050",
        "quantity": 2,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 1160,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 53
  },
  {
    "order_id": "O035",
    "customer_id": "C009",
    "restaurant_id": "R09",
    "partner_id": "D01",
    "order_date": "2026-11-23",
    "items": [
      {
        "item_id": "M044",
        "quantity": 3,
        "unit_price_inr": 160
      }
    ],
    "total_inr": 480,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 15
  },
  {
    "order_id": "O036",
    "customer_id": "C011",
    "restaurant_id": "R09",
    "partner_id": null,
    "order_date": "2026-11-22",
    "items": [
      {
        "item_id": "M042",
        "quantity": 1,
        "unit_price_inr": 170
      },
      {
        "item_id": "M043",
        "quantity": 3,
        "unit_price_inr": 240
      },
      {
        "item_id": "M045",
        "quantity": 2,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 1350,
    "status": "Pending",
    "payment_method": "UPI",
    "delivery_minutes": null
  },
  {
    "order_id": "O037",
    "customer_id": "C005",
    "restaurant_id": "R05",
    "partner_id": null,
    "order_date": "2026-11-07",
    "items": [
      {
        "item_id": "M023",
        "quantity": 2,
        "unit_price_inr": 180
      },
      {
        "item_id": "M024",
        "quantity": 3,
        "unit_price_inr": 370
      },
      {
        "item_id": "M022",
        "quantity": 2,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 1930,
    "status": "Cancelled",
    "payment_method": "Card",
    "delivery_minutes": null
  },
  {
    "order_id": "O038",
    "customer_id": "C007",
    "restaurant_id": "R07",
    "partner_id": "D07",
    "order_date": "2026-11-26",
    "items": [
      {
        "item_id": "M032",
        "quantity": 3,
        "unit_price_inr": 280
      },
      {
        "item_id": "M033",
        "quantity": 1,
        "unit_price_inr": 330
      },
      {
        "item_id": "M035",
        "quantity": 2,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 1410,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 53
  },
  {
    "order_id": "O039",
    "customer_id": "C016",
    "restaurant_id": "R06",
    "partner_id": null,
    "order_date": "2026-11-26",
    "items": [
      {
        "item_id": "M029",
        "quantity": 3,
        "unit_price_inr": 110
      },
      {
        "item_id": "M030",
        "quantity": 1,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 550,
    "status": "Cancelled",
    "payment_method": "Cash",
    "delivery_minutes": null
  },
  {
    "order_id": "O040",
    "customer_id": "C003",
    "restaurant_id": "R03",
    "partner_id": "D14",
    "order_date": "2026-11-25",
    "items": [
      {
        "item_id": "M011",
        "quantity": 3,
        "unit_price_inr": 320
      },
      {
        "item_id": "M013",
        "quantity": 3,
        "unit_price_inr": 370
      },
      {
        "item_id": "M014",
        "quantity": 3,
        "unit_price_inr": 310
      }
    ],
    "total_inr": 3000,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 58
  },
  {
    "order_id": "O041",
    "customer_id": "C002",
    "restaurant_id": "R05",
    "partner_id": "D04",
    "order_date": "2026-11-16",
    "items": [
      {
        "item_id": "M022",
        "quantity": 1,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 230,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 64
  },
  {
    "order_id": "O042",
    "customer_id": "C016",
    "restaurant_id": "R02",
    "partner_id": "D07",
    "order_date": "2026-11-08",
    "items": [
      {
        "item_id": "M009",
        "quantity": 3,
        "unit_price_inr": 220
      },
      {
        "item_id": "M007",
        "quantity": 3,
        "unit_price_inr": 260
      }
    ],
    "total_inr": 1440,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 56
  },
  {
    "order_id": "O043",
    "customer_id": "C026",
    "restaurant_id": "R01",
    "partner_id": "D12",
    "order_date": "2026-11-17",
    "items": [
      {
        "item_id": "M004",
        "quantity": 1,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 120,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 18
  },
  {
    "order_id": "O044",
    "customer_id": "C026",
    "restaurant_id": "R09",
    "partner_id": "D08",
    "order_date": "2026-11-22",
    "items": [
      {
        "item_id": "M041",
        "quantity": 2,
        "unit_price_inr": 370
      }
    ],
    "total_inr": 740,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 50
  },
  {
    "order_id": "O045",
    "customer_id": "C024",
    "restaurant_id": "R10",
    "partner_id": "D14",
    "order_date": "2026-11-16",
    "items": [
      {
        "item_id": "M049",
        "quantity": 3,
        "unit_price_inr": 310
      },
      {
        "item_id": "M050",
        "quantity": 2,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 1370,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 31
  },
  {
    "order_id": "O046",
    "customer_id": "C023",
    "restaurant_id": "R04",
    "partner_id": "D05",
    "order_date": "2026-11-08",
    "items": [
      {
        "item_id": "M018",
        "quantity": 1,
        "unit_price_inr": 210
      },
      {
        "item_id": "M019",
        "quantity": 2,
        "unit_price_inr": 250
      },
      {
        "item_id": "M020",
        "quantity": 2,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 950,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 36
  },
  {
    "order_id": "O047",
    "customer_id": "C023",
    "restaurant_id": "R06",
    "partner_id": "D04",
    "order_date": "2026-11-03",
    "items": [
      {
        "item_id": "M026",
        "quantity": 1,
        "unit_price_inr": 250
      },
      {
        "item_id": "M027",
        "quantity": 2,
        "unit_price_inr": 220
      },
      {
        "item_id": "M030",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 1350,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 41
  },
  {
    "order_id": "O048",
    "customer_id": "C023",
    "restaurant_id": "R06",
    "partner_id": null,
    "order_date": "2026-11-01",
    "items": [
      {
        "item_id": "M029",
        "quantity": 1,
        "unit_price_inr": 110
      },
      {
        "item_id": "M030",
        "quantity": 2,
        "unit_price_inr": 220
      },
      {
        "item_id": "M026",
        "quantity": 2,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 1050,
    "status": "Pending",
    "payment_method": "Cash",
    "delivery_minutes": null
  },
  {
    "order_id": "O049",
    "customer_id": "C018",
    "restaurant_id": "R07",
    "partner_id": "D12",
    "order_date": "2026-11-24",
    "items": [
      {
        "item_id": "M031",
        "quantity": 2,
        "unit_price_inr": 100
      },
      {
        "item_id": "M033",
        "quantity": 2,
        "unit_price_inr": 330
      }
    ],
    "total_inr": 860,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 53
  },
  {
    "order_id": "O050",
    "customer_id": "C013",
    "restaurant_id": "R04",
    "partner_id": "D06",
    "order_date": "2026-11-22",
    "items": [
      {
        "item_id": "M017",
        "quantity": 2,
        "unit_price_inr": 300
      },
      {
        "item_id": "M018",
        "quantity": 2,
        "unit_price_inr": 210
      }
    ],
    "total_inr": 1020,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 40
  },
  {
    "order_id": "O051",
    "customer_id": "C022",
    "restaurant_id": "R03",
    "partner_id": null,
    "order_date": "2026-11-01",
    "items": [
      {
        "item_id": "M012",
        "quantity": 2,
        "unit_price_inr": 250
      },
      {
        "item_id": "M011",
        "quantity": 3,
        "unit_price_inr": 320
      }
    ],
    "total_inr": 1460,
    "status": "Pending",
    "payment_method": "UPI",
    "delivery_minutes": null
  },
  {
    "order_id": "O052",
    "customer_id": "C009",
    "restaurant_id": "R07",
    "partner_id": "D07",
    "order_date": "2026-11-11",
    "items": [
      {
        "item_id": "M034",
        "quantity": 1,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 250,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 44
  },
  {
    "order_id": "O053",
    "customer_id": "C016",
    "restaurant_id": "R06",
    "partner_id": "D01",
    "order_date": "2026-11-24",
    "items": [
      {
        "item_id": "M029",
        "quantity": 2,
        "unit_price_inr": 110
      },
      {
        "item_id": "M028",
        "quantity": 2,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 780,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 18
  },
  {
    "order_id": "O054",
    "customer_id": "C025",
    "restaurant_id": "R06",
    "partner_id": "D01",
    "order_date": "2026-11-08",
    "items": [
      {
        "item_id": "M026",
        "quantity": 3,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 750,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 16
  },
  {
    "order_id": "O055",
    "customer_id": "C022",
    "restaurant_id": "R10",
    "partner_id": "D02",
    "order_date": "2026-11-19",
    "items": [
      {
        "item_id": "M047",
        "quantity": 1,
        "unit_price_inr": 350
      }
    ],
    "total_inr": 350,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 44
  },
  {
    "order_id": "O056",
    "customer_id": "C019",
    "restaurant_id": "R05",
    "partner_id": "D01",
    "order_date": "2026-11-30",
    "items": [
      {
        "item_id": "M022",
        "quantity": 1,
        "unit_price_inr": 230
      },
      {
        "item_id": "M021",
        "quantity": 2,
        "unit_price_inr": 180
      }
    ],
    "total_inr": 590,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 51
  },
  {
    "order_id": "O057",
    "customer_id": "C004",
    "restaurant_id": "R07",
    "partner_id": "D12",
    "order_date": "2026-11-25",
    "items": [
      {
        "item_id": "M032",
        "quantity": 3,
        "unit_price_inr": 280
      },
      {
        "item_id": "M031",
        "quantity": 3,
        "unit_price_inr": 100
      }
    ],
    "total_inr": 1140,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 58
  },
  {
    "order_id": "O058",
    "customer_id": "C018",
    "restaurant_id": "R10",
    "partner_id": "D07",
    "order_date": "2026-11-22",
    "items": [
      {
        "item_id": "M050",
        "quantity": 1,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 220,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 19
  },
  {
    "order_id": "O059",
    "customer_id": "C021",
    "restaurant_id": "R09",
    "partner_id": "D15",
    "order_date": "2026-11-27",
    "items": [
      {
        "item_id": "M043",
        "quantity": 2,
        "unit_price_inr": 240
      },
      {
        "item_id": "M041",
        "quantity": 1,
        "unit_price_inr": 370
      },
      {
        "item_id": "M042",
        "quantity": 2,
        "unit_price_inr": 170
      }
    ],
    "total_inr": 1190,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 60
  },
  {
    "order_id": "O060",
    "customer_id": "C015",
    "restaurant_id": "R03",
    "partner_id": "D07",
    "order_date": "2026-11-27",
    "items": [
      {
        "item_id": "M012",
        "quantity": 3,
        "unit_price_inr": 250
      },
      {
        "item_id": "M013",
        "quantity": 3,
        "unit_price_inr": 370
      }
    ],
    "total_inr": 1860,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 52
  },
  {
    "order_id": "O061",
    "customer_id": "C025",
    "restaurant_id": "R05",
    "partner_id": "D08",
    "order_date": "2026-11-19",
    "items": [
      {
        "item_id": "M022",
        "quantity": 2,
        "unit_price_inr": 230
      },
      {
        "item_id": "M021",
        "quantity": 2,
        "unit_price_inr": 180
      }
    ],
    "total_inr": 820,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 57
  },
  {
    "order_id": "O062",
    "customer_id": "C007",
    "restaurant_id": "R07",
    "partner_id": "D06",
    "order_date": "2026-11-26",
    "items": [
      {
        "item_id": "M031",
        "quantity": 2,
        "unit_price_inr": 100
      },
      {
        "item_id": "M034",
        "quantity": 1,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 450,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 36
  },
  {
    "order_id": "O063",
    "customer_id": "C016",
    "restaurant_id": "R05",
    "partner_id": "D09",
    "order_date": "2026-11-25",
    "items": [
      {
        "item_id": "M023",
        "quantity": 1,
        "unit_price_inr": 180
      },
      {
        "item_id": "M021",
        "quantity": 1,
        "unit_price_inr": 180
      },
      {
        "item_id": "M025",
        "quantity": 1,
        "unit_price_inr": 320
      }
    ],
    "total_inr": 680,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 59
  },
  {
    "order_id": "O064",
    "customer_id": "C023",
    "restaurant_id": "R08",
    "partner_id": "D04",
    "order_date": "2026-11-10",
    "items": [
      {
        "item_id": "M039",
        "quantity": 1,
        "unit_price_inr": 390
      },
      {
        "item_id": "M040",
        "quantity": 2,
        "unit_price_inr": 330
      },
      {
        "item_id": "M036",
        "quantity": 1,
        "unit_price_inr": 210
      }
    ],
    "total_inr": 1260,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 52
  },
  {
    "order_id": "O065",
    "customer_id": "C011",
    "restaurant_id": "R06",
    "partner_id": null,
    "order_date": "2026-11-12",
    "items": [
      {
        "item_id": "M030",
        "quantity": 2,
        "unit_price_inr": 220
      },
      {
        "item_id": "M028",
        "quantity": 3,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 1280,
    "status": "Cancelled",
    "payment_method": "Cash",
    "delivery_minutes": null
  },
  {
    "order_id": "O066",
    "customer_id": "C011",
    "restaurant_id": "R08",
    "partner_id": "D02",
    "order_date": "2026-11-24",
    "items": [
      {
        "item_id": "M038",
        "quantity": 1,
        "unit_price_inr": 210
      },
      {
        "item_id": "M040",
        "quantity": 1,
        "unit_price_inr": 330
      }
    ],
    "total_inr": 540,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 63
  },
  {
    "order_id": "O067",
    "customer_id": "C009",
    "restaurant_id": "R03",
    "partner_id": "D12",
    "order_date": "2026-11-19",
    "items": [
      {
        "item_id": "M012",
        "quantity": 3,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 750,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 53
  },
  {
    "order_id": "O068",
    "customer_id": "C012",
    "restaurant_id": "R05",
    "partner_id": "D03",
    "order_date": "2026-11-10",
    "items": [
      {
        "item_id": "M022",
        "quantity": 2,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 460,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 60
  },
  {
    "order_id": "O069",
    "customer_id": "C018",
    "restaurant_id": "R09",
    "partner_id": "D05",
    "order_date": "2026-11-23",
    "items": [
      {
        "item_id": "M043",
        "quantity": 1,
        "unit_price_inr": 240
      }
    ],
    "total_inr": 240,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 55
  },
  {
    "order_id": "O070",
    "customer_id": "C016",
    "restaurant_id": "R08",
    "partner_id": "D08",
    "order_date": "2026-11-15",
    "items": [
      {
        "item_id": "M036",
        "quantity": 3,
        "unit_price_inr": 210
      }
    ],
    "total_inr": 630,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 26
  },
  {
    "order_id": "O071",
    "customer_id": "C003",
    "restaurant_id": "R01",
    "partner_id": "D10",
    "order_date": "2026-11-21",
    "items": [
      {
        "item_id": "M004",
        "quantity": 1,
        "unit_price_inr": 120
      },
      {
        "item_id": "M001",
        "quantity": 2,
        "unit_price_inr": 260
      }
    ],
    "total_inr": 640,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 18
  },
  {
    "order_id": "O072",
    "customer_id": "C008",
    "restaurant_id": "R03",
    "partner_id": "D02",
    "order_date": "2026-11-18",
    "items": [
      {
        "item_id": "M015",
        "quantity": 2,
        "unit_price_inr": 180
      }
    ],
    "total_inr": 360,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 53
  },
  {
    "order_id": "O073",
    "customer_id": "C010",
    "restaurant_id": "R10",
    "partner_id": "D10",
    "order_date": "2026-11-20",
    "items": [
      {
        "item_id": "M047",
        "quantity": 2,
        "unit_price_inr": 350
      },
      {
        "item_id": "M049",
        "quantity": 2,
        "unit_price_inr": 310
      },
      {
        "item_id": "M050",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 1980,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 54
  },
  {
    "order_id": "O074",
    "customer_id": "C006",
    "restaurant_id": "R02",
    "partner_id": "D04",
    "order_date": "2026-11-06",
    "items": [
      {
        "item_id": "M007",
        "quantity": 2,
        "unit_price_inr": 260
      }
    ],
    "total_inr": 520,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 19
  },
  {
    "order_id": "O075",
    "customer_id": "C016",
    "restaurant_id": "R03",
    "partner_id": null,
    "order_date": "2026-11-10",
    "items": [
      {
        "item_id": "M014",
        "quantity": 2,
        "unit_price_inr": 310
      }
    ],
    "total_inr": 620,
    "status": "Pending",
    "payment_method": "UPI",
    "delivery_minutes": null
  },
  {
    "order_id": "O076",
    "customer_id": "C030",
    "restaurant_id": "R04",
    "partner_id": "D05",
    "order_date": "2026-11-26",
    "items": [
      {
        "item_id": "M018",
        "quantity": 1,
        "unit_price_inr": 210
      },
      {
        "item_id": "M019",
        "quantity": 3,
        "unit_price_inr": 250
      }
    ],
    "total_inr": 960,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 52
  },
  {
    "order_id": "O077",
    "customer_id": "C027",
    "restaurant_id": "R04",
    "partner_id": "D03",
    "order_date": "2026-11-03",
    "items": [
      {
        "item_id": "M016",
        "quantity": 3,
        "unit_price_inr": 310
      },
      {
        "item_id": "M017",
        "quantity": 1,
        "unit_price_inr": 300
      }
    ],
    "total_inr": 1230,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 25
  },
  {
    "order_id": "O078",
    "customer_id": "C023",
    "restaurant_id": "R05",
    "partner_id": "D07",
    "order_date": "2026-11-09",
    "items": [
      {
        "item_id": "M025",
        "quantity": 1,
        "unit_price_inr": 320
      },
      {
        "item_id": "M023",
        "quantity": 2,
        "unit_price_inr": 180
      },
      {
        "item_id": "M022",
        "quantity": 3,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 1370,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 49
  },
  {
    "order_id": "O079",
    "customer_id": "C020",
    "restaurant_id": "R08",
    "partner_id": "D05",
    "order_date": "2026-11-01",
    "items": [
      {
        "item_id": "M036",
        "quantity": 2,
        "unit_price_inr": 210
      },
      {
        "item_id": "M040",
        "quantity": 3,
        "unit_price_inr": 330
      }
    ],
    "total_inr": 1410,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 29
  },
  {
    "order_id": "O080",
    "customer_id": "C021",
    "restaurant_id": "R10",
    "partner_id": null,
    "order_date": "2026-11-15",
    "items": [
      {
        "item_id": "M046",
        "quantity": 1,
        "unit_price_inr": 240
      },
      {
        "item_id": "M048",
        "quantity": 1,
        "unit_price_inr": 330
      },
      {
        "item_id": "M049",
        "quantity": 2,
        "unit_price_inr": 310
      }
    ],
    "total_inr": 1190,
    "status": "Cancelled",
    "payment_method": "Card",
    "delivery_minutes": null
  },
  {
    "order_id": "O081",
    "customer_id": "C011",
    "restaurant_id": "R03",
    "partner_id": "D11",
    "order_date": "2026-11-04",
    "items": [
      {
        "item_id": "M014",
        "quantity": 2,
        "unit_price_inr": 310
      },
      {
        "item_id": "M015",
        "quantity": 2,
        "unit_price_inr": 180
      },
      {
        "item_id": "M011",
        "quantity": 2,
        "unit_price_inr": 320
      }
    ],
    "total_inr": 1620,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 36
  },
  {
    "order_id": "O082",
    "customer_id": "C003",
    "restaurant_id": "R07",
    "partner_id": "D06",
    "order_date": "2026-11-09",
    "items": [
      {
        "item_id": "M034",
        "quantity": 2,
        "unit_price_inr": 250
      },
      {
        "item_id": "M033",
        "quantity": 3,
        "unit_price_inr": 330
      },
      {
        "item_id": "M035",
        "quantity": 1,
        "unit_price_inr": 120
      }
    ],
    "total_inr": 1610,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 22
  },
  {
    "order_id": "O083",
    "customer_id": "C020",
    "restaurant_id": "R07",
    "partner_id": "D13",
    "order_date": "2026-11-16",
    "items": [
      {
        "item_id": "M031",
        "quantity": 1,
        "unit_price_inr": 100
      },
      {
        "item_id": "M034",
        "quantity": 1,
        "unit_price_inr": 250
      },
      {
        "item_id": "M032",
        "quantity": 3,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 1190,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 43
  },
  {
    "order_id": "O084",
    "customer_id": "C030",
    "restaurant_id": "R01",
    "partner_id": "D05",
    "order_date": "2026-11-15",
    "items": [
      {
        "item_id": "M003",
        "quantity": 3,
        "unit_price_inr": 200
      }
    ],
    "total_inr": 600,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 46
  },
  {
    "order_id": "O085",
    "customer_id": "C010",
    "restaurant_id": "R02",
    "partner_id": "D09",
    "order_date": "2026-11-01",
    "items": [
      {
        "item_id": "M010",
        "quantity": 1,
        "unit_price_inr": 140
      }
    ],
    "total_inr": 140,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 41
  },
  {
    "order_id": "O086",
    "customer_id": "C021",
    "restaurant_id": "R02",
    "partner_id": "D14",
    "order_date": "2026-11-05",
    "items": [
      {
        "item_id": "M006",
        "quantity": 2,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 440,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 60
  },
  {
    "order_id": "O087",
    "customer_id": "C005",
    "restaurant_id": "R05",
    "partner_id": null,
    "order_date": "2026-11-13",
    "items": [
      {
        "item_id": "M023",
        "quantity": 2,
        "unit_price_inr": 180
      },
      {
        "item_id": "M024",
        "quantity": 1,
        "unit_price_inr": 370
      },
      {
        "item_id": "M022",
        "quantity": 2,
        "unit_price_inr": 230
      }
    ],
    "total_inr": 1190,
    "status": "Cancelled",
    "payment_method": "UPI",
    "delivery_minutes": null
  },
  {
    "order_id": "O088",
    "customer_id": "C027",
    "restaurant_id": "R10",
    "partner_id": "D01",
    "order_date": "2026-11-10",
    "items": [
      {
        "item_id": "M047",
        "quantity": 2,
        "unit_price_inr": 350
      },
      {
        "item_id": "M046",
        "quantity": 2,
        "unit_price_inr": 240
      },
      {
        "item_id": "M050",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 1840,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 34
  },
  {
    "order_id": "O089",
    "customer_id": "C018",
    "restaurant_id": "R10",
    "partner_id": "D13",
    "order_date": "2026-11-18",
    "items": [
      {
        "item_id": "M049",
        "quantity": 3,
        "unit_price_inr": 310
      },
      {
        "item_id": "M047",
        "quantity": 2,
        "unit_price_inr": 350
      },
      {
        "item_id": "M050",
        "quantity": 2,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 2070,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 44
  },
  {
    "order_id": "O090",
    "customer_id": "C008",
    "restaurant_id": "R06",
    "partner_id": "D14",
    "order_date": "2026-11-25",
    "items": [
      {
        "item_id": "M027",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 660,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 17
  },
  {
    "order_id": "O091",
    "customer_id": "C002",
    "restaurant_id": "R06",
    "partner_id": "D03",
    "order_date": "2026-11-17",
    "items": [
      {
        "item_id": "M029",
        "quantity": 3,
        "unit_price_inr": 110
      },
      {
        "item_id": "M030",
        "quantity": 3,
        "unit_price_inr": 220
      },
      {
        "item_id": "M027",
        "quantity": 1,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 1210,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 36
  },
  {
    "order_id": "O092",
    "customer_id": "C014",
    "restaurant_id": "R02",
    "partner_id": "D14",
    "order_date": "2026-11-21",
    "items": [
      {
        "item_id": "M006",
        "quantity": 1,
        "unit_price_inr": 220
      },
      {
        "item_id": "M009",
        "quantity": 3,
        "unit_price_inr": 220
      }
    ],
    "total_inr": 880,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 19
  },
  {
    "order_id": "O093",
    "customer_id": "C028",
    "restaurant_id": "R08",
    "partner_id": "D11",
    "order_date": "2026-11-28",
    "items": [
      {
        "item_id": "M038",
        "quantity": 3,
        "unit_price_inr": 210
      },
      {
        "item_id": "M039",
        "quantity": 1,
        "unit_price_inr": 390
      }
    ],
    "total_inr": 1020,
    "status": "Delivered",
    "payment_method": "Cash",
    "delivery_minutes": 39
  },
  {
    "order_id": "O094",
    "customer_id": "C008",
    "restaurant_id": "R06",
    "partner_id": "D12",
    "order_date": "2026-11-03",
    "items": [
      {
        "item_id": "M029",
        "quantity": 1,
        "unit_price_inr": 110
      },
      {
        "item_id": "M026",
        "quantity": 1,
        "unit_price_inr": 250
      },
      {
        "item_id": "M028",
        "quantity": 3,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 1200,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 21
  },
  {
    "order_id": "O095",
    "customer_id": "C026",
    "restaurant_id": "R02",
    "partner_id": "D01",
    "order_date": "2026-11-10",
    "items": [
      {
        "item_id": "M007",
        "quantity": 1,
        "unit_price_inr": 260
      },
      {
        "item_id": "M008",
        "quantity": 1,
        "unit_price_inr": 130
      }
    ],
    "total_inr": 390,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 38
  },
  {
    "order_id": "O096",
    "customer_id": "C019",
    "restaurant_id": "R07",
    "partner_id": "D11",
    "order_date": "2026-11-26",
    "items": [
      {
        "item_id": "M032",
        "quantity": 3,
        "unit_price_inr": 280
      }
    ],
    "total_inr": 840,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 25
  },
  {
    "order_id": "O097",
    "customer_id": "C022",
    "restaurant_id": "R03",
    "partner_id": null,
    "order_date": "2026-11-08",
    "items": [
      {
        "item_id": "M015",
        "quantity": 2,
        "unit_price_inr": 180
      }
    ],
    "total_inr": 360,
    "status": "Pending",
    "payment_method": "Card",
    "delivery_minutes": null
  },
  {
    "order_id": "O098",
    "customer_id": "C015",
    "restaurant_id": "R10",
    "partner_id": "D05",
    "order_date": "2026-11-22",
    "items": [
      {
        "item_id": "M047",
        "quantity": 2,
        "unit_price_inr": 350
      }
    ],
    "total_inr": 700,
    "status": "Delivered",
    "payment_method": "UPI",
    "delivery_minutes": 44
  },
  {
    "order_id": "O099",
    "customer_id": "C021",
    "restaurant_id": "R05",
    "partner_id": "D07",
    "order_date": "2026-11-23",
    "items": [
      {
        "item_id": "M025",
        "quantity": 2,
        "unit_price_inr": 320
      },
      {
        "item_id": "M022",
        "quantity": 2,
        "unit_price_inr": 230
      },
      {
        "item_id": "M021",
        "quantity": 3,
        "unit_price_inr": 180
      }
    ],
    "total_inr": 1640,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 44
  },
  {
    "order_id": "O100",
    "customer_id": "C008",
    "restaurant_id": "R05",
    "partner_id": "D07",
    "order_date": "2026-11-19",
    "items": [
      {
        "item_id": "M024",
        "quantity": 2,
        "unit_price_inr": 370
      }
    ],
    "total_inr": 740,
    "status": "Delivered",
    "payment_method": "Card",
    "delivery_minutes": 51
  }
]);
