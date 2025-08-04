import { Injectable } from '@angular/core';
import { Store, Product } from '../models/store.model';

@Injectable({
  providedIn: 'root'
})
export class StoreDataService {
  private stores: Store[] = [
    {
      id: 1,
      name: "Amazon",
      logoUrl: "assets/img/amazon.png",
      description: "Online marketplace - everything from A to Z",
      products: [
        { id: 101, name: "Echo Dot (5th Gen)", price: 49.99, description: "Smart speaker with Alexa" },
        { id: 102, name: "Fire TV Stick 4K", price: 54.99, description: "Streaming media player" },
        { id: 103, name: "Kindle Paperwhite", price: 139.99, description: "Waterproof e-reader" },
        { id: 104, name: "AmazonBasics USB-C Cable", price: 8.99, description: "6ft charging cable" },
        { id: 105, name: "Ring Video Doorbell", price: 199.99, description: "Smart doorbell with HD video" },
        { id: 106, name: "Prime Video Gift Card", price: 25.00, description: "$25 streaming credit" },
        { id: 107, name: "Instant Pot Duo", price: 89.99, description: "7-in-1 pressure cooker" },
        { id: 108, name: "Blink Mini Camera", price: 34.99, description: "Indoor security camera" },
        { id: 109, name: "AmazonBasics Microwave", price: 119.99, description: "Alexa-controlled microwave" },
        { id: 110, name: "Echo Auto", price: 49.99, description: "Alexa for your car" }
      ]
    },
    {
      id: 2,
      name: "McDonald's",
      logoUrl: "assets/img/McDonalds.png",
      description: "I'm lovin' it - fast food favorites",
      products: [
        { id: 201, name: "Big Mac", price: 5.99, description: "Two all-beef patties, special sauce" },
        { id: 202, name: "Quarter Pounder with Cheese", price: 6.49, description: "Fresh beef quarter pound burger" },
        { id: 203, name: "Chicken McNuggets (10 pc)", price: 4.99, description: "Crispy chicken nuggets" },
        { id: 204, name: "Large Fries", price: 2.79, description: "Golden french fries" },
        { id: 205, name: "McFlurry (Oreo)", price: 3.99, description: "Vanilla soft serve with Oreo pieces" },
        { id: 206, name: "McCafé Latte", price: 3.49, description: "Espresso with steamed milk" },
        { id: 207, name: "Filet-O-Fish", price: 4.99, description: "Fish sandwich with tartar sauce" },
        { id: 208, name: "Apple Pie", price: 1.29, description: "Hot apple pie" },
        { id: 209, name: "Hash Browns", price: 1.99, description: "Crispy golden hash browns" },
        { id: 210, name: "Happy Meal", price: 4.99, description: "Kid's meal with toy" }
      ]
    },
    {
      id: 3,
      name: "Walmart",
      logoUrl: "assets/img/walmart.png",
      description: "Save money. Live better. - everyday low prices",
      products: [
        { id: 301, name: "Great Value Milk (1 Gallon)", price: 3.48, description: "Fresh 2% milk" },
        { id: 302, name: "Wonder Bread", price: 1.24, description: "Classic white bread loaf" },
        { id: 303, name: "Bananas (3 lbs)", price: 1.48, description: "Fresh bananas" },
        { id: 304, name: "Tide Laundry Detergent", price: 11.97, description: "100 fl oz liquid detergent" },
        { id: 305, name: "Charmin Toilet Paper (12 rolls)", price: 12.97, description: "Ultra soft toilet paper" },
        { id: 306, name: "Great Value Eggs (12 count)", price: 2.18, description: "Large Grade A eggs" },
        { id: 307, name: "Coca-Cola (12 pack)", price: 5.98, description: "12 oz cans" },
        { id: 308, name: "Ground Beef (1 lb)", price: 4.98, description: "80/20 ground chuck" },
        { id: 309, name: "Bounty Paper Towels", price: 15.97, description: "8 select-a-size rolls" },
        { id: 310, name: "Lay's Potato Chips", price: 3.98, description: "Family size bag" }
      ]
    },
    {
      id: 4,
      name: "eBay",
      logoUrl: "assets/img/ebay.png",
      description: "Find it on eBay - auctions and buy it now",
      products: [
        { id: 401, name: "Vintage Pokemon Cards (Lot)", price: 89.99, description: "Mixed lot of 90s Pokemon cards" },
        { id: 402, name: "iPhone 12 (Refurbished)", price: 449.99, description: "Unlocked, good condition" },
        { id: 403, name: "Nike Air Jordan 1 (Used)", price: 199.99, description: "Size 10, worn condition" },
        { id: 404, name: "MacBook Pro 2019 (Used)", price: 899.99, description: "13-inch, minor scratches" },
        { id: 405, name: "Beanie Baby Collection", price: 124.99, description: "Rare 90s Beanie Babies" },
        { id: 406, name: "Samsung Galaxy Watch", price: 179.99, description: "Pre-owned, excellent condition" },
        { id: 407, name: "LEGO Creator Set (New)", price: 79.99, description: "Unopened box, retired set" },
        { id: 408, name: "Coach Handbag (Authentic)", price: 149.99, description: "Vintage leather bag" },
        { id: 409, name: "PlayStation 4 Console", price: 249.99, description: "Used, includes controller" },
        { id: 410, name: "Comic Book Collection", price: 299.99, description: "50 vintage Marvel comics" }
      ]
    },
    {
      id: 5,
      name: "Goodwill Thrift Store",
      logoUrl: "assets/img/goodwill.png",
      description: "Donate. Shop. Transform lives.",
      products: [
        { id: 501, name: "Vintage Denim Jacket", price: 12.99, description: "80s style, size medium" },
        { id: 502, name: "Hardcover Book Bundle", price: 8.99, description: "Set of 5 classic novels" },
        { id: 503, name: "Coffee Mug Collection", price: 4.99, description: "4 assorted ceramic mugs" },
        { id: 504, name: "Board Game (Monopoly)", price: 6.99, description: "Complete set, good condition" },
        { id: 505, name: "Wool Sweater", price: 9.99, description: "Hand-knitted, size large" },
        { id: 506, name: "Picture Frames (Set of 3)", price: 5.99, description: "Various sizes, wooden frames" },
        { id: 507, name: "Kitchen Utensil Set", price: 7.99, description: "Spatula, spoons, tongs" },
        { id: 508, name: "Vintage Vinyl Record", price: 15.99, description: "Classic rock album, good condition" },
        { id: 509, name: "Designer Jeans", price: 14.99, description: "Name brand, size 32" },
        { id: 510, name: "Decorative Vase", price: 3.99, description: "Ceramic vase, small chip" }
      ]
    },
    {
      id: 6,
      name: "Green Valley Farmers Market",
      logoUrl: "assets/img/green.png",
      description: "Fresh, local, sustainable - farm to table",
      products: [
        { id: 601, name: "Organic Tomatoes (2 lbs)", price: 6.99, description: "Vine-ripened heirloom tomatoes" },
        { id: 602, name: "Fresh Corn (6 ears)", price: 4.99, description: "Sweet corn, picked this morning" },
        { id: 603, name: "Local Honey (16 oz)", price: 12.99, description: "Raw wildflower honey" },
        { id: 604, name: "Farm Fresh Eggs (12 count)", price: 5.99, description: "Free-range chicken eggs" },
        { id: 605, name: "Organic Carrots (2 lbs)", price: 3.99, description: "Orange and purple carrots" },
        { id: 606, name: "Artisanal Bread Loaf", price: 7.99, description: "Sourdough from local bakery" },
        { id: 607, name: "Mixed Greens (5 oz)", price: 4.99, description: "Organic salad mix" },
        { id: 608, name: "Goat Cheese (8 oz)", price: 9.99, description: "Creamy local goat cheese" },
        { id: 609, name: "Apple Cider (32 oz)", price: 6.99, description: "Fresh-pressed cider" },
        { id: 610, name: "Sunflower Bouquet", price: 8.99, description: "Fresh-cut sunflowers" }
      ]
    },
    {
      id: 7,
      name: "Shell Gas Station",
      logoUrl: "assets/img/shell.png",
      description: "Fuel up and grab essentials on the go",
      products: [
        { id: 701, name: "Regular Gasoline (Gallon)", price: 3.45, description: "87 octane unleaded fuel" },
        { id: 702, name: "Monster Energy Drink", price: 2.99, description: "16 oz energy drink" },
        { id: 703, name: "Snickers Bar", price: 1.79, description: "Full size candy bar" },
        { id: 704, name: "Dasani Water (20 oz)", price: 1.99, description: "Purified water bottle" },
        { id: 705, name: "Red Bull (8.4 oz)", price: 2.49, description: "Energy drink" },
        { id: 706, name: "Doritos Nacho Cheese", price: 3.49, description: "Family size bag" },
        { id: 707, name: "Coffee (Large)", price: 1.89, description: "Fresh brewed coffee" },
        { id: 708, name: "Lottery Ticket", price: 5.00, description: "Mega Millions quick pick" },
        { id: 709, name: "Phone Charger Cable", price: 12.99, description: "Universal USB charging cable" },
        { id: 710, name: "Windshield Washer Fluid", price: 4.99, description: "1 gallon all-season formula" }
      ]
    },
    {
      id: 8,
      name: "Target",
      logoUrl: "assets/img/target.png",
      description: "Expect more. Pay less. - style and savings",
      products: [
        { id: 801, name: "Up&Up Shampoo", price: 3.99, description: "Target brand moisturizing shampoo" },
        { id: 802, name: "Threshold Throw Pillow", price: 14.99, description: "Decorative accent pillow" },
        { id: 803, name: "Good & Gather Pasta", price: 1.19, description: "Organic whole wheat penne" },
        { id: 804, name: "Cat & Jack Kids T-Shirt", price: 6.99, description: "Size 8, graphic tee" },
        { id: 805, name: "Bullseye Dog Toy", price: 4.99, description: "Squeaky tennis ball" },
        { id: 806, name: "Smartly Face Masks", price: 2.99, description: "Hydrating sheet masks, 2-pack" },
        { id: 807, name: "Room Essentials Hangers", price: 7.99, description: "20-pack plastic hangers" },
        { id: 808, name: "Market Pantry Cereal", price: 3.79, description: "Honey nut O's family size" },
        { id: 809, name: "Universal Thread Jeans", price: 19.99, description: "High-rise skinny jeans" },
        { id: 810, name: "Hearth & Hand Candle", price: 9.99, description: "Vanilla scented, 14 oz" }
      ]
    },
    {
      id: 9,
      name: "CVS Pharmacy",
      logoUrl: "assets/img/cvs.png",
      description: "Health is everything - pharmacy and convenience",
      products: [
        { id: 901, name: "Advil Pain Reliever", price: 8.99, description: "200mg ibuprofen, 24 tablets" },
        { id: 902, name: "Band-Aid Bandages", price: 4.99, description: "Flexible fabric strips" },
        { id: 903, name: "CVS Health Vitamins", price: 12.99, description: "Daily multivitamin, 60 count" },
        { id: 904, name: "Tissues (Kleenex)", price: 3.49, description: "Ultra soft, 160 count" },
        { id: 905, name: "Hand Sanitizer", price: 2.99, description: "Gel formula, 8 fl oz" },
        { id: 906, name: "Reading Glasses", price: 19.99, description: "+2.0 magnification" },
        { id: 907, name: "Cough Drops", price: 3.99, description: "Honey lemon flavor" },
        { id: 908, name: "Thermometer", price: 24.99, description: "Digital oral thermometer" },
        { id: 909, name: "First Aid Kit", price: 16.99, description: "50-piece emergency kit" },
        { id: 910, name: "Prescription Pickup", price: 15.00, description: "Generic medication copay" }
      ]
    },
    {
      id: 10,
      name: "Home Depot",
      logoUrl: "assets/img/home.png",
      description: "How doers get more done - tools and home improvement",
      products: [
        { id: 1001, name: "Hammer (16 oz)", price: 12.99, description: "Claw hammer with steel handle" },
        { id: 1002, name: "Screwdriver Set", price: 19.99, description: "6-piece Phillips and flathead set" },
        { id: 1003, name: "Duct Tape", price: 6.99, description: "Silver, 1.88 in x 60 yd" },
        { id: 1004, name: "Light Bulbs (4-pack)", price: 8.99, description: "60W LED bulbs" },
        { id: 1005, name: "Extension Cord", price: 24.99, description: "25 ft outdoor extension cord" },
        { id: 1006, name: "Paint Brush Set", price: 14.99, description: "3-piece angled brush set" },
        { id: 1007, name: "Wood Screws (1 lb)", price: 9.99, description: "Assorted deck screws" },
        { id: 1008, name: "Drop Cloth", price: 11.99, description: "Canvas drop cloth 9x12 ft" },
        { id: 1009, name: "Measuring Tape", price: 18.99, description: "25 ft retractable tape measure" },
        { id: 1010, name: "Work Gloves", price: 7.99, description: "Leather palm work gloves" }
      ]
    }
  ];

  constructor() { }

  getAllStores(): Store[] {
    return this.stores;
  }

  getStoreById(id: number): Store | undefined {
    return this.stores.find(store => store.id === id);
  }
}
