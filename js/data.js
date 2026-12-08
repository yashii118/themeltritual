/* ---------------------------------------------------------------
   THE MELT RITUAL – product catalogue
   To set a price: replace  price: null  with a number, e.g. price: 249
   (null shows "Price on request"). To add a product, copy one block.
---------------------------------------------------------------- */
const CATEGORIES = [
  {
    "id": "skincare",
    "label": "Skincare"
  },
  {
    "id": "haircare",
    "label": "Haircare"
  },
  {
    "id": "candles",
    "label": "Candles"
  },
  {
    "id": "decor",
    "label": "Décor"
  }
];

const PRODUCTS = [
 {
  "id": "detan-soap",
  "cat": "skincare",
  "name": "De-Tan Soap",
  "tag": "Handmade soap",
  "desc": "A handmade melt-and-pour soap made to help with tan and dullness.",
  "price": null,
  "images": [
   "detan-soap-1",
   "detan-soap-2"
  ]
 },
 {
  "id": "coffee-soap",
  "cat": "skincare",
  "name": "Coffee Pigmentation Soap",
  "tag": "Handmade soap",
  "desc": "A coffee soap made for skin that looks uneven or pigmented.",
  "price": null,
  "images": [
   "coffee-soap-1",
   "coffee-soap-2",
   "coffee-soap-3"
  ]
 },
 {
  "id": "mulethi-soap",
  "cat": "skincare",
  "name": "Rice & Mulethi Soap",
  "tag": "Handmade soap",
  "desc": "A brightening and tan-care soap made with rice and mulethi.",
  "price": null,
  "images": [
   "mulethi-soap-1",
   "mulethi-soap-2"
  ]
 },
 {
  "id": "neem-soap",
  "cat": "skincare",
  "name": "Neem & Aloe Vera Soap",
  "tag": "Handmade soap",
  "desc": "A gentle soap for pimple-prone and sensitive skin.",
  "price": null,
  "images": [
   "neem-soap-1",
   "neem-soap-2",
   "neem-soap-3"
  ]
 },
 {
  "id": "charcoal-soap",
  "cat": "skincare",
  "name": "Charcoal Oil-Clear Soap",
  "tag": "Handmade soap",
  "desc": "A charcoal soap for skin that gets oily.",
  "price": null,
  "images": [
   "charcoal-soap-1",
   "charcoal-soap-2"
  ]
 },
 {
  "id": "rose-soap",
  "cat": "skincare",
  "name": "Rose & Sandalwood Luxury Soap",
  "tag": "Handmade soap",
  "desc": "A rose-shaped soap with a soft, luxurious feel.",
  "price": null,
  "images": [
   "rose-soap-1",
   "rose-soap-2"
  ]
 },
 {
  "id": "facial-oil",
  "cat": "skincare",
  "name": "Facial Oil",
  "tag": "Skincare",
  "desc": "A handmade facial oil. Photo coming soon.",
  "price": null,
  "images": []
 },
 {
  "id": "hair-oil",
  "cat": "haircare",
  "name": "Herbal Hair Growth Oil",
  "tag": "Herbal haircare",
  "desc": "Made with 7 natural cold-pressed oils and a blend of 15 herbs.",
  "price": null,
  "images": [
   "hair-oil"
  ]
 },
 {
  "id": "shampoo",
  "cat": "haircare",
  "name": "Handmade Herbal Shampoo",
  "tag": "Herbal haircare",
  "desc": "Prepared with a 12-herb infusion.",
  "price": null,
  "images": [
   "herbal-shampoo"
  ]
 },
 {
  "id": "hair-spray",
  "cat": "haircare",
  "name": "Herbal Hair Spray",
  "tag": "Herbal haircare",
  "desc": "A herbal spray for everyday hair care.",
  "price": null,
  "images": [
   "hair-spray"
  ]
 },
 {
  "id": "gel-candles",
  "cat": "candles",
  "name": "Pearl & Gold Gel Candles",
  "tag": "Scented candle",
  "desc": "Handmade scented candles set with pearls and gold details.",
  "price": null,
  "images": [
   "gel-candle-1",
   "gel-candle-2",
   "gel-candle-3"
  ]
 },
 {
  "id": "jar-candles",
  "cat": "candles",
  "name": "Jar & Stand Candles",
  "tag": "Scented candle",
  "desc": "Handmade scented candles in small gold-lidded jars and brass stands.",
  "price": null,
  "images": [
   "jar-candles",
   "stand-candles"
  ]
 },
 {
  "id": "floral-tray",
  "cat": "candles",
  "name": "Floral Tray Candles",
  "tag": "Customised candle",
  "desc": "Candles in decorative trays, topped with handmade wax flowers. Colours can be customised.",
  "price": null,
  "images": [
   "floral-tray-1",
   "floral-tray-2",
   "floral-tray-3",
   "floral-tray-4"
  ]
 },
 {
  "id": "bouquet",
  "cat": "candles",
  "name": "Candle Bouquets",
  "tag": "Gift",
  "desc": "Wax flowers wrapped like a bouquet. A gift that does not wilt.",
  "price": null,
  "images": [
   "bouquet-1",
   "daisy-candles"
  ]
 },
 {
  "id": "shaped-candles",
  "cat": "candles",
  "name": "Rose & Bear Candles",
  "tag": "Customised candle",
  "desc": "Sculpted candles in rose and bear shapes.",
  "price": null,
  "images": [
   "rose-candle",
   "bear-candle"
  ]
 },
 {
  "id": "treat-candles",
  "cat": "candles",
  "name": "Cashew & Fruit Candles",
  "tag": "Customised candle",
  "desc": "Playful candles shaped like cashews, nuts and fruit.",
  "price": null,
  "images": [
   "cashew-candle-1",
   "cashew-candle-2",
   "fruit-candle-1",
   "fruit-candle-2"
  ]
 },
 {
  "id": "diya-candles",
  "cat": "candles",
  "name": "Mini Clay Diya Candles",
  "tag": "Festive",
  "desc": "Small clay-pot candles with hand-set wax flowers.",
  "price": null,
  "images": [
   "diya-candles-1",
   "diya-candles-2"
  ]
 },
 {
  "id": "urli",
  "cat": "candles",
  "name": "Floating Flower Urli",
  "tag": "Festive",
  "desc": "Floating candles with flowers in a decorative urli.",
  "price": null,
  "images": [
   "floating-urli"
  ]
 },
 {
  "id": "decor-trays",
  "cat": "decor",
  "name": "Concrete Trays & Bowls",
  "tag": "Concrete décor",
  "desc": "Handmade concrete trays and bowls with a soft marbled finish.",
  "price": null,
  "images": [
   "decor-tray",
   "decor-bowl",
   "decor-lotus-tray",
   "decor-fluted-dish"
  ]
 },
 {
  "id": "decor-jars",
  "cat": "decor",
  "name": "Concrete Lidded Jars",
  "tag": "Concrete décor",
  "desc": "Handmade concrete jars with lids, in smooth and fluted designs.",
  "price": null,
  "images": [
   "decor-jar-1",
   "decor-jar-2",
   "decor-jar-3",
   "decor-fluted-jar"
  ]
 },
 {
  "id": "decor-vases",
  "cat": "decor",
  "name": "Concrete Vases",
  "tag": "Concrete décor",
  "desc": "Sculptural vases for shelves and tables.",
  "price": null,
  "images": [
   "decor-twist-vase",
   "decor-vase",
   "decor-set"
  ]
 },
 {
  "id": "decor-pumpkin",
  "cat": "decor",
  "name": "Pumpkin Jar",
  "tag": "Concrete décor",
  "desc": "A handmade pumpkin-shaped jar with a lid.",
  "price": null,
  "images": [
   "decor-pumpkin"
  ]
 }
];

const CONTACT = {
  "email": "themeltritualco@gmail.com",
  "instagramHandle": "themeltritual.co",
  "instagramUrl": "https://www.instagram.com/themeltritual.co/",
  "instagramDm": "https://ig.me/m/themeltritual.co"
};
