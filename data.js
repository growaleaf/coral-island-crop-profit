const CROPS = [
  {
    "name": "Almond",
    "growingArea": "Land",
    "seasons": [
      "Winter"
    ],
    "seasonLabel": "Winter",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4250,
    "sellPrice": 144,
    "profitPerHarvest": -4106,
    "profitPerDay": -146.64,
    "harvestUse": "Oil maker, Mill"
  },
  {
    "name": "Amaranth",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 8,
    "regrows": true,
    "regrowDays": 5,
    "regrowLabel": "Every 5 days",
    "seedCost": 25,
    "sellPrice": 24,
    "profitPerHarvest": -1,
    "profitPerDay": -0.12,
    "harvestUse": "Mill"
  },
  {
    "name": "Apple",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4000,
    "sellPrice": 136,
    "profitPerHarvest": -3864,
    "profitPerDay": -138.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Artichoke",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 8,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 45,
    "sellPrice": 29,
    "profitPerHarvest": -16,
    "profitPerDay": -2.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Avocado",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonLabel": "Spring, Winter",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1000,
    "sellPrice": 59,
    "profitPerHarvest": -941,
    "profitPerDay": -94.1,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Banana",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 800,
    "sellPrice": 50,
    "profitPerHarvest": -750,
    "profitPerDay": -75.0,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Barley",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 100,
    "sellPrice": 118,
    "profitPerHarvest": 18,
    "profitPerDay": 2.25,
    "harvestUse": "Keg"
  },
  {
    "name": "Basil",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 5,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 39,
    "profitPerHarvest": 19,
    "profitPerDay": 3.8,
    "harvestUse": "Keg"
  },
  {
    "name": "Beet",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 6,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 52,
    "profitPerHarvest": 32,
    "profitPerDay": 5.33,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Bell pepper",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 8,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 70,
    "sellPrice": 47,
    "profitPerHarvest": -23,
    "profitPerDay": -2.88,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Blackberry",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 11,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 40,
    "sellPrice": 41,
    "profitPerHarvest": 1,
    "profitPerDay": 0.09,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Blue dahlia",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 4,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 50,
    "sellPrice": 80,
    "profitPerHarvest": 30,
    "profitPerDay": 7.5,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Blueberry",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 50,
    "sellPrice": 41,
    "profitPerHarvest": -9,
    "profitPerDay": -0.9,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Bok choy",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 60,
    "sellPrice": 126,
    "profitPerHarvest": 66,
    "profitPerDay": 8.25,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Cactus",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 13,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 300,
    "sellPrice": 400,
    "profitPerHarvest": 100,
    "profitPerDay": 7.69,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Carrot",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 7,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 35,
    "sellPrice": 78,
    "profitPerHarvest": 43,
    "profitPerDay": 6.14,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Cauliflower",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 10,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 70,
    "sellPrice": 175,
    "profitPerHarvest": 105,
    "profitPerDay": 10.5,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Chard",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 6,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 50,
    "sellPrice": 111,
    "profitPerHarvest": 61,
    "profitPerDay": 10.17,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Cocoa bean",
    "growingArea": "Land",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1500,
    "sellPrice": 85,
    "profitPerHarvest": -1415,
    "profitPerDay": -141.5,
    "harvestUse": "-"
  },
  {
    "name": "Coffee bean",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 11,
    "regrows": true,
    "regrowDays": 2,
    "regrowLabel": "Every 2 days",
    "seedCost": 70,
    "sellPrice": 25,
    "profitPerHarvest": -45,
    "profitPerDay": -4.09,
    "harvestUse": "Keg"
  },
  {
    "name": "Corn",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 12,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 25,
    "sellPrice": 24,
    "profitPerHarvest": -1,
    "profitPerDay": -0.08,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Cotton",
    "growingArea": "Land",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "growthDays": 9,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 50,
    "sellPrice": 105,
    "profitPerHarvest": 55,
    "profitPerDay": 6.11,
    "harvestUse": "Loom"
  },
  {
    "name": "Cranberry",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 5,
    "regrows": true,
    "regrowDays": 2,
    "regrowLabel": "Every 2 days",
    "seedCost": 20,
    "sellPrice": 18,
    "profitPerHarvest": -2,
    "profitPerDay": -0.4,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Cucumber",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 3,
    "regrowLabel": "Every 3 days",
    "seedCost": 25,
    "sellPrice": 41,
    "profitPerHarvest": 16,
    "profitPerDay": 1.78,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Daisy",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 4,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 15,
    "sellPrice": 40,
    "profitPerHarvest": 25,
    "profitPerDay": 6.25,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Dragonfruit",
    "growingArea": "Land",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1350,
    "sellPrice": 68,
    "profitPerHarvest": -1282,
    "profitPerDay": -128.2,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Durian",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4500,
    "sellPrice": 155,
    "profitPerHarvest": -4345,
    "profitPerDay": -155.18,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Eggplant",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 3,
    "regrowLabel": "Every 3 days",
    "seedCost": 35,
    "sellPrice": 36,
    "profitPerHarvest": 1,
    "profitPerDay": 0.11,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Fairy rose",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 135,
    "sellPrice": 171,
    "profitPerHarvest": 36,
    "profitPerDay": 4.5,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Gardenia",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 5,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 45,
    "profitPerHarvest": 25,
    "profitPerDay": 5.0,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Garlic",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 9,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 30,
    "sellPrice": 110,
    "profitPerHarvest": 80,
    "profitPerDay": 8.89,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Grape",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 6,
    "regrowLabel": "Every 6 days",
    "seedCost": 150,
    "sellPrice": 73,
    "profitPerHarvest": -77,
    "profitPerDay": -8.56,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Hot pepper",
    "growingArea": "Land",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "growthDays": 7,
    "regrows": true,
    "regrowDays": 3,
    "regrowLabel": "Every 3 days",
    "seedCost": 40,
    "sellPrice": 36,
    "profitPerHarvest": -4,
    "profitPerDay": -0.57,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Iris",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 10,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 30,
    "sellPrice": 102,
    "profitPerHarvest": 72,
    "profitPerDay": 7.2,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Jackfruit",
    "growingArea": "Land",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1500,
    "sellPrice": 74,
    "profitPerHarvest": -1426,
    "profitPerDay": -142.6,
    "harvestUse": "Jam and juice; fruit cooking recipes"
  },
  {
    "name": "Lemon",
    "growingArea": "Land",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1200,
    "sellPrice": 61,
    "profitPerHarvest": -1139,
    "profitPerDay": -113.9,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Lettuce",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 5,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 47,
    "profitPerHarvest": 27,
    "profitPerDay": 5.4,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Lily",
    "growingArea": "Land",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "growthDays": 9,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 60,
    "sellPrice": 149,
    "profitPerHarvest": 89,
    "profitPerDay": 9.89,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Lychee",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonLabel": "Spring, Winter",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1500,
    "sellPrice": 79,
    "profitPerHarvest": -1421,
    "profitPerDay": -142.1,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Mango",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4000,
    "sellPrice": 136,
    "profitPerHarvest": -3864,
    "profitPerDay": -138.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Melon",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 12,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 130,
    "sellPrice": 233,
    "profitPerHarvest": 103,
    "profitPerDay": 8.58,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Okra",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 6,
    "regrowLabel": "Every 6 days",
    "seedCost": 60,
    "sellPrice": 59,
    "profitPerHarvest": -1,
    "profitPerDay": -0.11,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Olive",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4000,
    "sellPrice": 113,
    "profitPerHarvest": -3887,
    "profitPerDay": -138.82,
    "harvestUse": "Oil maker"
  },
  {
    "name": "Orange",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4000,
    "sellPrice": 136,
    "profitPerHarvest": -3864,
    "profitPerDay": -138.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Orchid",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 75,
    "sellPrice": 130,
    "profitPerHarvest": 55,
    "profitPerDay": 6.88,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Papaya",
    "growingArea": "Land",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1350,
    "sellPrice": 68,
    "profitPerHarvest": -1282,
    "profitPerDay": -128.2,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Peach",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 28,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 4500,
    "sellPrice": 153,
    "profitPerHarvest": -4347,
    "profitPerDay": -155.25,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Pear",
    "growingArea": "Land",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1350,
    "sellPrice": 68,
    "profitPerHarvest": -1282,
    "profitPerDay": -128.2,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Peas",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 11,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 45,
    "sellPrice": 59,
    "profitPerHarvest": 14,
    "profitPerDay": 1.27,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Peony",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 4,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 42,
    "profitPerHarvest": 22,
    "profitPerDay": 5.5,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Pineapple",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 9,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 110,
    "sellPrice": 201,
    "profitPerHarvest": 91,
    "profitPerDay": 10.11,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Plum",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1350,
    "sellPrice": 68,
    "profitPerHarvest": -1282,
    "profitPerDay": -128.2,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Poppy",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 7,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 30,
    "sellPrice": 82,
    "profitPerHarvest": 52,
    "profitPerDay": 7.43,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Potato",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 5,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 25,
    "sellPrice": 75,
    "profitPerHarvest": 50,
    "profitPerDay": 10.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Pumpkin",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 13,
    "regrows": true,
    "regrowDays": 7,
    "regrowLabel": "Every 7 days",
    "seedCost": 90,
    "sellPrice": 116,
    "profitPerHarvest": 26,
    "profitPerDay": 2.0,
    "harvestUse": "Keg"
  },
  {
    "name": "Radish",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "growthDays": 6,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 60,
    "sellPrice": 119,
    "profitPerHarvest": 59,
    "profitPerDay": 9.83,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Rambutan",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1350,
    "sellPrice": 73,
    "profitPerHarvest": -1277,
    "profitPerDay": -127.7,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Red cabbage",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 9,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 45,
    "sellPrice": 106,
    "profitPerHarvest": 61,
    "profitPerDay": 6.78,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Rice",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 9,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 15,
    "sellPrice": 46,
    "profitPerHarvest": 31,
    "profitPerDay": 3.44,
    "harvestUse": "-"
  },
  {
    "name": "Rose",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 6,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 51,
    "profitPerHarvest": 31,
    "profitPerDay": 5.17,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Snake fruit",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonLabel": "Spring, Winter",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 1200,
    "sellPrice": 67,
    "profitPerHarvest": -1133,
    "profitPerDay": -113.3,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Snowdrop",
    "growingArea": "Land",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonLabel": "Spring, Winter",
    "growthDays": 12,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 45,
    "sellPrice": 125,
    "profitPerHarvest": 80,
    "profitPerDay": 6.67,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Soybean",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 8,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 20,
    "sellPrice": 19,
    "profitPerHarvest": -1,
    "profitPerDay": -0.12,
    "harvestUse": "Preserves jar, Cheese press"
  },
  {
    "name": "Starfruit",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 13,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 60,
    "sellPrice": 108,
    "profitPerHarvest": 48,
    "profitPerDay": 3.69,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Strawberry",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 145,
    "sellPrice": 102,
    "profitPerHarvest": -43,
    "profitPerDay": -4.3,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Sugarcane",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 5,
    "regrows": true,
    "regrowDays": 1,
    "regrowLabel": "Every 1 days",
    "seedCost": 50,
    "sellPrice": 23,
    "profitPerHarvest": -27,
    "profitPerDay": -5.4,
    "harvestUse": "Cane nectar"
  },
  {
    "name": "Sunflower",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 20,
    "sellPrice": 70,
    "profitPerHarvest": 50,
    "profitPerDay": 6.25,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Sweet potato",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 60,
    "sellPrice": 30,
    "profitPerHarvest": -30,
    "profitPerDay": -3.33,
    "harvestUse": "Keg"
  },
  {
    "name": "Taro root",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 5,
    "regrows": true,
    "regrowDays": 2,
    "regrowLabel": "Every 2 days",
    "seedCost": 35,
    "sellPrice": 24,
    "profitPerHarvest": -11,
    "profitPerDay": -2.2,
    "harvestUse": "Keg"
  },
  {
    "name": "Tea leaf",
    "growingArea": "Land",
    "seasons": [
      "Winter"
    ],
    "seasonLabel": "Winter",
    "growthDays": 11,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 25,
    "sellPrice": 68,
    "profitPerHarvest": 43,
    "profitPerDay": 3.91,
    "harvestUse": "Keg"
  },
  {
    "name": "Tomato",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 10,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 25,
    "sellPrice": 34,
    "profitPerHarvest": 9,
    "profitPerDay": 0.9,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Turnip",
    "growingArea": "Land",
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "growthDays": 4,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 15,
    "sellPrice": 40,
    "profitPerHarvest": 25,
    "profitPerDay": 6.25,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Watermelon",
    "growingArea": "Land",
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "growthDays": 11,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 50,
    "sellPrice": 105,
    "profitPerHarvest": 55,
    "profitPerDay": 5.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Wheat",
    "growingArea": "Land",
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "growthDays": 5,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 15,
    "sellPrice": 33,
    "profitPerHarvest": 18,
    "profitPerDay": 3.6,
    "harvestUse": "Keg, Mill"
  },
  {
    "name": "Bluebell blossom",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 10,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 75,
    "sellPrice": 135,
    "profitPerHarvest": 60,
    "profitPerDay": 6.0,
    "harvestUse": "Honey from a bee house, Aging barrel"
  },
  {
    "name": "Bluecole",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 20,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 300,
    "sellPrice": 420,
    "profitPerHarvest": 120,
    "profitPerDay": 6.0,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Goldglow",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 105,
    "sellPrice": 70,
    "profitPerHarvest": -35,
    "profitPerDay": -3.89,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Helixpur blossom",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 5,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 55,
    "sellPrice": 91,
    "profitPerHarvest": 36,
    "profitPerDay": 7.2,
    "harvestUse": "Honey; aging-barrel mead"
  },
  {
    "name": "Labu",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 13,
    "regrows": true,
    "regrowDays": 6,
    "regrowLabel": "Every 6 days",
    "seedCost": 70,
    "sellPrice": 100,
    "profitPerHarvest": 30,
    "profitPerDay": 2.31,
    "harvestUse": "Pickles and juice; vegetable cooking recipes"
  },
  {
    "name": "Marinethorn blossom",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 75,
    "sellPrice": 125,
    "profitPerHarvest": 50,
    "profitPerDay": 6.25,
    "harvestUse": "Honey; aging-barrel mead"
  },
  {
    "name": "Marinip",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 4,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 25,
    "sellPrice": 50,
    "profitPerHarvest": 25,
    "profitPerDay": 6.25,
    "harvestUse": "Pickles and juice; vegetable cooking recipes"
  },
  {
    "name": "Petalia",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 6,
    "regrows": true,
    "regrowDays": 2,
    "regrowLabel": "Every 2 days",
    "seedCost": 135,
    "sellPrice": 40,
    "profitPerHarvest": -95,
    "profitPerDay": -15.83,
    "harvestUse": "Honey; aging-barrel mead"
  },
  {
    "name": "Pink coralcap",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 14,
    "regrows": true,
    "regrowDays": 4,
    "regrowLabel": "Every 4 days",
    "seedCost": 55,
    "sellPrice": 65,
    "profitPerHarvest": 10,
    "profitPerDay": 0.71,
    "harvestUse": "Preserves jar"
  },
  {
    "name": "Red reefbud",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 9,
    "regrows": true,
    "regrowDays": 3,
    "regrowLabel": "Every 3 days",
    "seedCost": 70,
    "sellPrice": 41,
    "profitPerHarvest": -29,
    "profitPerDay": -3.22,
    "harvestUse": "Preserves jar, Keg, Aging barrel"
  },
  {
    "name": "Sea spud",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 10,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 85,
    "sellPrice": 154,
    "profitPerHarvest": 69,
    "profitPerDay": 6.9,
    "harvestUse": "Jam and juice; fruit cooking recipes"
  },
  {
    "name": "Soka",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 11,
    "regrows": true,
    "regrowDays": 3,
    "regrowLabel": "Every 3 days",
    "seedCost": 105,
    "sellPrice": 53,
    "profitPerHarvest": -52,
    "profitPerDay": -4.73,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Spring sealeaf",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 8,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 80,
    "sellPrice": 140,
    "profitPerHarvest": 60,
    "profitPerDay": 7.5,
    "harvestUse": "Pickles and juice; vegetable cooking recipes"
  },
  {
    "name": "Sproutfruit",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 6,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 45,
    "sellPrice": 83,
    "profitPerHarvest": 38,
    "profitPerDay": 6.33,
    "harvestUse": "Preserves jar, Keg"
  },
  {
    "name": "Twinshade sealeaf",
    "growingArea": "Ocean",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "growthDays": 6,
    "regrows": false,
    "regrowDays": null,
    "regrowLabel": "No regrowth",
    "seedCost": 115,
    "sellPrice": 157,
    "profitPerHarvest": 42,
    "profitPerDay": 7.0,
    "harvestUse": "Pickles and juice; vegetable cooking recipes"
  }
];

const EXCLUDED_CROPS = [];

// Planner arithmetic, shared between the page and test.js.
// Single-harvest crops: each harvest needs a fresh seed, so cost scales with harvests.
// Regrow crops: one seed buys the plant, which then regrows on its own every regrowDays.
function computeHarvests(crop, daysAvailable) {
  if (daysAvailable < crop.growthDays) {
    return { harvests: 0, netProfit: 0 };
  }
  if (!crop.regrows) {
    var harvests = Math.floor(daysAvailable / crop.growthDays);
    return { harvests: harvests, netProfit: harvests * crop.profitPerHarvest };
  }
  var extraDays = daysAvailable - crop.growthDays;
  var harvests = 1 + Math.floor(extraDays / crop.regrowDays);
  var netProfit = harvests * crop.sellPrice - crop.seedCost;
  return { harvests: harvests, netProfit: netProfit };
}

if (typeof module !== "undefined") module.exports = { CROPS: CROPS, EXCLUDED_CROPS: EXCLUDED_CROPS, computeHarvests: computeHarvests };
