/* MAIDEN Guest-Ready Setup — checklist items
   ------------------------------------------------------------
   HOW TO EDIT (GitHub web editor is fine):
   - Add an item: copy any line like  "Toilet paper",  and change the words.
   - Each room has three lists: P = Physical, D = Decorative, C = Consumables.
   - Change a room once and every unit type that uses it updates.
   - Add a unit type: copy a block under "units" and list its rooms.
   - Bump "version" whenever you change items, so old printouts are easy to spot.
   PUBLIC REPO: no client names, addresses, rates or par prices in this file.
   ------------------------------------------------------------ */
window.MAIDEN_READINESS = {
  version: "1.0",
  asOf: "October 2026",

  /* Gate 1 — client confirms before the final clean is booked */
  preconditions: [
    "Construction clean complete",
    "TV wall mounts installed",
    "Door locks and smart lock working",
    "Blinds, curtains and light fixtures installed",
    "Paint touch-ups and repairs complete",
    "Utilities and Wi-Fi live",
    "All furniture delivered, assembled and in place"
  ],

  /* Gate 2 — tests MAIDEN runs. [name, how to test] */
  tests: {
    breaker:  ["Breaker panel", "Panel labelled; nothing tripped; reset any trip and note which circuit"],
    heater:   ["Water heater", "Pilot or power on; hot water at every tap and shower within a few minutes"],
    furnace:  ["Furnace & thermostat", "Thermostat calls for heat and furnace responds; filter date noted"],
    washer:   ["Washer", "Short cycle; fills, drains and spins; no leaks"],
    dryer:    ["Dryer", "Full heat cycle without tripping a breaker; lint trap clean; vent flowing"],
    fridge:   ["Fridge & freezer", "Cooling; ice maker or water line if present"],
    range:    ["Range & oven", "Every element heats; oven reaches temperature; steam clean done"],
    cooktop:  ["Cooktop", "Every element heats"],
    micro:    ["Microwave", "Heats a cup of water for one minute"],
    dish:     ["Dishwasher", "Full cycle, then check for leaks under the door"],
    smalls:   ["Small appliances", "Coffee machine, toaster, blender and kettle power on"],
    fans:     ["Bathroom fans", "Every fan runs"],
    tv:       ["TV & remotes", "Powers on; remotes work; Wi-Fi connects"],
    alarms:   ["Smoke & CO alarms", "Test button sounds on every alarm"],
    locks:    ["Entry lock", "Code or key works; door closes and latches fully"]
  },

  /* Rooms — reusable item lists */
  rooms: {
    bedroom: {
      P: ["Bed frame and mattress", "Bedside tables", "Bedside lamps", "Iron", "Hangers"],
      D: ["Bedside table décor", "Throw blanket", "Wall décor"],
      C: ["Bed made (see linen par)", "Mattress protector"]
    },
    bathroom: {
      P: ["Trash can", "Shower curtain and rail", "Curtain rod", "Soap dispenser at sink", "Toilet brush"],
      D: ["Bathroom décor", "Crystal balls"],
      C: ["Trash bag", "Shampoo — bottle + 1 spare", "Conditioner — bottle + 1 spare", "Body wash — bottle + 1 spare",
          "Lotion — tube at sink", "2 bath towels, 1 hand towel", "Face towel (makeup)", "Bathroom cloth", "Toilet paper"]
    },
    halfBath: {
      P: ["Trash can", "Wall soap dispenser", "Toilet brush"],
      D: ["Décor", "Crystal balls"],
      C: ["Trash bag", "Hand towel", "Toilet paper", "Hand soap refill"]
    },
    kitchen: {
      P: ["Oven pans", "Pots and frying pan", "Utensil and ladle set", "Knives", "Plates, bowls, cups and cutlery",
          "Toaster", "Coffee machine", "Blender", "Kettle", "Water filter jug", "Trash can", "Compost bin",
          "Dining table", "Dining chairs"],
      D: ["Décor by coffee station", "Jar set (sugar, coffee, tea)"],
      C: ["Trash bag", "Compost bag", "Dish soap", "Hand soap refill", "Scouring pads", "Microfibre towel",
          "Rubber gloves", "Coffee, tea and sugar", "Dishwasher pods"]
    },
    kitchenette: {
      P: ["Pot and frying pan", "Utensil and ladle set", "Plates, bowls, cups and cutlery", "Coffee machine",
          "Toaster", "Kettle", "Water filter jug", "Trash can", "Compost bin"],
      D: ["Jar set (sugar, coffee, tea)"],
      C: ["Trash bag", "Dish soap", "Scouring pads", "Microfibre towel", "Coffee, tea and sugar"]
    },
    living: {
      P: ["Couch", "Accent chair", "Coffee table", "Corner table", "TV stand", "TV", "Vacuum"],
      D: ["Wall décor", "Table décor", "Throw blanket", "Cushions"],
      C: ["Floor cloth"]
    },
    studioLiving: {
      P: ["Bed frame and mattress", "Bedside table", "Bedside lamp", "Couch or accent chair", "Coffee table",
          "TV stand", "TV", "Iron", "Hangers", "Vacuum"],
      D: ["Bedside table décor", "Throw blanket", "Wall décor", "Cushions"],
      C: ["Bed made (see linen par)", "Mattress protector", "Floor cloth"]
    },
    entry: {
      P: ["Shoe rack or mat", "Coat hooks", "Key lockbox or smart lock"],
      D: ["Welcome sign or card"],
      C: ["House manual and Wi-Fi card"]
    },
    utilities: {
      P: ["Breaker panel accessible and labelled", "Water heater accessible", "Furnace filter in place",
          "Water shut-off located", "Laundry basket", "Fire extinguisher"],
      D: [],
      C: ["Laundry detergent pods", "Dryer sheets", "Spare furnace filter"]
    }
  },

  /* Unit types — rooms in walk-through order; tests to run */
  units: {
    studio: {
      label: "Studio", beds: 1,
      rooms: [["Entry", "entry"], ["Sleep & living area", "studioLiving"], ["Utilities", "utilities"],
              ["Kitchenette", "kitchenette"], ["Bathroom", "bathroom"]],
      tests: ["locks", "breaker", "heater", "fridge", "cooktop", "micro", "smalls", "fans", "tv", "alarms"]
    },
    one: {
      label: "1 Bedroom", beds: 1,
      rooms: [["Entry", "entry"], ["Living room", "living"], ["Kitchenette", "kitchenette"],
              ["Bedroom", "bedroom"], ["Bathroom", "bathroom"], ["Utilities", "utilities"]],
      tests: ["locks", "breaker", "heater", "fridge", "range", "micro", "dish", "smalls", "fans", "tv", "alarms"]
    },
    two: {
      label: "2 Bedroom", beds: 2,
      rooms: [["Entry", "entry"], ["Living room", "living"], ["Kitchen", "kitchen"], ["Half bath", "halfBath"],
              ["Utilities — furnace room & laundry", "utilities"],
              ["Bedroom 1", "bedroom"], ["Ensuite 1", "bathroom"], ["Bedroom 2", "bedroom"], ["Ensuite 2", "bathroom"]],
      tests: ["locks", "breaker", "heater", "furnace", "washer", "dryer", "fridge", "range", "micro", "dish",
              "smalls", "fans", "tv", "alarms"]
    },
    three: {
      label: "3 Bedroom Suite", beds: 3,
      rooms: [["Entry", "entry"], ["Living room", "living"], ["Kitchen", "kitchen"], ["Utilities — furnace room & laundry", "utilities"],
              ["Bedroom 1", "bedroom"], ["Ensuite 1", "bathroom"], ["Bedroom 2", "bedroom"], ["Ensuite 2", "bathroom"],
              ["Bedroom 3", "bedroom"], ["Ensuite 3", "bathroom"]],
      tests: ["locks", "breaker", "heater", "furnace", "washer", "dryer", "fridge", "range", "micro", "dish",
              "smalls", "fans", "tv", "alarms"]
    },
    house: {
      label: "Full House", beds: 4,
      rooms: [["Entry", "entry"], ["Living room", "living"], ["Kitchen & dining", "kitchen"], ["Half bath", "halfBath"],
              ["Bedroom 1", "bedroom"], ["Bedroom 2", "bedroom"], ["Bedroom 3", "bedroom"], ["Bedroom 4", "bedroom"],
              ["Bathroom 1", "bathroom"], ["Bathroom 2", "bathroom"], ["Utilities — furnace room & laundry", "utilities"]],
      tests: ["locks", "breaker", "heater", "furnace", "washer", "dryer", "fridge", "range", "micro", "dish",
              "smalls", "fans", "tv", "alarms"]
    }
  },

  /* Linen par: sets per bed and per guest (one in use, one in the wash, one spare) */
  par: 3,
  bedSizes: {
    Twin:   { sleeps: 1, pillows: 1, pillowcase: "Standard" },
    Double: { sleeps: 2, pillows: 2, pillowcase: "Standard" },
    Queen:  { sleeps: 2, pillows: 2, pillowcase: "Standard" },
    King:   { sleeps: 2, pillows: 2, pillowcase: "King" }
  }
};
