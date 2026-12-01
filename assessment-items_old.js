/* MAIDEN Site Assessment — first-visit checklist items
   ------------------------------------------------------------
   HOW TO EDIT (GitHub web editor is fine):
   - Every list is plain text in quotes, one item per line, ending in a comma.
   - "choices" are circle-one rows: ["Row label", ["Option", "Option", ...]].
   - "checks" are tick boxes. "fields" are write-in lines: ["id", "Label"].
     Keep each field id unique within its part; it is how answers are saved.
   - Room types: add a line under "roomTypes" and a matching line under "counts".
   - Bump "version" whenever you change items, so old printouts are easy to spot.
   PUBLIC REPO: no client names, addresses, rates or crew benchmarks in this file.
   ------------------------------------------------------------ */
window.MAIDEN_ASSESSMENT = {
  version: "1.0",
  asOf: "December 2026",

  /* Parts of the walk-through, in order. "rooms" is where the room cards go. */
  parts: [
    {
      id: "visit", title: "Visit & contact",
      fields: [["client", "Client / contact"], ["phone", "Phone"], ["email", "Email"],
               ["site", "Site address or unit"], ["date", "Date of visit"], ["by", "Assessed by"]],
      choices: [
        ["Service line", ["Private Home", "Senior Home", "Move-In / Move-Out", "Event", "Private Office", "AirBnB / short-term rental"]],
        ["Type of space", ["House", "Townhouse", "Condo / apartment", "Basement or garage suite", "Office / commercial"]]
      ]
    },
    {
      id: "access", title: "Access & logistics",
      choices: [
        ["Entry", ["Client present", "Key", "Lockbox or code", "Concierge / front desk"]],
        ["Parking", ["Driveway", "Street", "Visitor stall", "Paid"]],
        ["Getting in", ["Ground level", "Stairs only", "Elevator"]]
      ],
      checks: ["Alarm system on site — disarm process agreed", "Water, power and lighting all working",
               "Space on site to store supplies", "Garbage, recycling and compost location shown",
               "Building rules, quiet hours or booking rules apply", "Service entrance or elevator booking needed"],
      fields: [["window", "Best visit window"], ["pickup", "Waste pickup day"]]
    },
    {
      id: "care", title: "People, pets & care notes",
      choices: [
        ["Occupied during visits", ["No", "Sometimes", "Yes"]],
        ["Pets", ["None", "Dog", "Cat", "Other"]]
      ],
      checks: ["Pet hair is heavy, or pet areas need cleaning", "Allergies or sensitivities in the household",
               "Fragrance-free products requested", "Eco products requested",
               "Seniors, infants or mobility needs", "Rooms or areas that are off-limits",
               "Fragile, valuable or sentimental items to work around", "Client consents to photos for our records"],
      fields: [["careNotes", "Care notes — who, what to avoid, where pets go during the visit"]]
    },
    {
      id: "profile", title: "Space profile",
      fields: [["sqft", "Approx. size (sq ft)"], ["levels", "Levels / floors"], ["beds", "Beds (short-term rentals)"]],
      counts: true
    },
    { id: "rooms", title: "Room by room", rooms: true },
    {
      id: "whole", title: "Whole-space details",
      note: "Rate what applies across the space. “Needs deep” means it is beyond a routine clean today.",
      rated: { options: ["Routine", "Needs deep", "Not in scope"],
        items: ["Interior windows & sills", "Blinds & curtains", "Baseboards", "Vents & returns",
                "Light fixtures & ceiling fans", "Doors, frames & handles", "Walls & scuffs",
                "High dusting (above 6 ft)", "Stairs & railings", "Upholstery", "Carpets & rugs"] }
    },
    {
      id: "equip", title: "Equipment, supplies & utilities",
      choices: [
        ["Cleaning products", ["MAIDEN brings", "Client provides", "Mix"]],
        ["Vacuum & mop", ["MAIDEN brings", "Client's, on site"]],
        ["Linens & laundry", ["Not needed", "On-site laundry", "Off-site"]],
        ["Guest supplies (STR)", ["Not applicable", "Client supplies", "MAIDEN restocks"]]
      ],
      checks: ["Washer & dryer on site", "Dishwasher", "Breaker panel located", "Water shut-off located",
               "Furnace and filter accessible", "Water heater accessible", "Central vacuum"]
    },
    {
      id: "hazards", title: "Condition, hazards & existing damage",
      checks: ["Mould or mildew", "Pests or droppings", "Hard water or rust staining", "Broken or loose fixtures",
               "Strong odours (smoke, pets)", "Sharps, biohazard or bodily fluids", "Construction dust or debris",
               "Unsafe access (ice, stairs, poor lighting)"],
      damage: { rows: 5, note: "Record existing damage before any work starts. It protects the client and the crew." }
    },
    {
      id: "scope", title: "What the client is asking for",
      choices: [
        ["Service", ["Routine", "Deep", "Move-in / out", "Pre- / post-event", "Turnover", "Quarterly deep"]],
        ["Frequency", ["One-time", "Weekly", "Bi-weekly", "Monthly", "Per turnover"]]
      ],
      checksTitle: "Add-ons asked about",
      checks: ["Decluttering", "Inside oven", "Inside fridge", "Inside cabinets", "Interior windows",
               "Laundry / linen change", "Bed making", "Dishes", "Restocking supplies"],
      fields: [["priorities", "Top priorities, in the client's words"], ["exclusions", "Not to be done"],
               ["start", "Preferred start date"], ["decider", "Who approves the proposal"]]
    },
    {
      id: "summary", title: "Summary — the basis for the proposal",
      note: "Completed by MAIDEN after the walk-through. Everything here should trace back to something recorded above.",
      choices: [
        ["First visit", ["Standard visit", "First-visit deep clean"]],
        ["Next document", ["Proposal", "Property Card under the Master MoU", "Quote by phone"]]
      ],
      fields: [["recommend", "Recommended service & cadence"], ["time", "Estimated time on site"], ["crew", "Crew size"],
               ["terms", "Special terms — access, pets, rush, linen"], ["open", "Open questions for the client"],
               ["follow", "Follow-up date"]]
    }
  ],

  /* Count of each room type → that many room cards on the web page */
  counts: [
    ["bedroom", "Bedrooms", 2], ["bathroom", "Full bathrooms", 1], ["halfbath", "Half baths", 0],
    ["kitchen", "Kitchens / kitchenettes", 1], ["living", "Living / family rooms", 1], ["dining", "Dining areas", 0],
    ["office", "Offices / work areas", 0], ["meeting", "Meeting rooms", 0], ["washroom", "Office washrooms", 0],
    ["laundry", "Laundry / utility rooms", 1], ["entry", "Entries, halls & stairs", 1], ["basement", "Basements", 0],
    ["outdoor", "Balconies / decks", 0]
  ],

  /* Recorded for every room */
  ratings: [
    ["Condition", ["Light", "Normal", "Heavy"]],
    ["Clutter", ["Clear", "Some", "Heavy"]],
    ["Flooring", ["Carpet", "Wood", "Vinyl", "Tile", "Other"]]
  ],

  /* What to look for in each room type (ticked = needs attention or is in scope) */
  roomTypes: {
    bedroom:  { label: "Bedroom",   look: ["Bed making / linen change", "Under the bed", "Closet & shelves", "Window sills", "Mirrors"] },
    bathroom: { label: "Bathroom",  look: ["Tub / shower & glass", "Grout or caulking", "Toilet & base", "Vanity & sink", "Mirror", "Exhaust fan", "Hard water staining"] },
    halfbath: { label: "Half bath", look: ["Toilet & base", "Vanity & sink", "Mirror"] },
    kitchen:  { label: "Kitchen",   look: ["Stovetop & range hood", "Inside oven", "Inside fridge", "Microwave", "Cabinet fronts", "Inside cabinets", "Backsplash", "Sink & faucet", "Small appliances"] },
    living:   { label: "Living room", look: ["Upholstery", "Electronics (dust only)", "Shelving & décor", "Fireplace"] },
    dining:   { label: "Dining area", look: ["Table & chairs", "Light fixture", "Buffet or hutch"] },
    office:   { label: "Office",    look: ["Desks — cleared, or work left in place", "Monitors & electronics (dust only)", "Chairs", "Shared kitchenette", "Waste & recycling bins", "High-touch points"] },
    meeting:  { label: "Meeting room", look: ["Table & chairs", "Whiteboards", "Glass partitions"] },
    washroom: { label: "Washroom",  look: ["Toilets & urinals", "Sinks & counters", "Dispensers & refills", "Floors & drains"] },
    laundry:  { label: "Laundry / utility", look: ["Washer & dryer exterior", "Lint trap & vent", "Utility sink", "Shelving"] },
    entry:    { label: "Entry / hall / stairs", look: ["Doors & glass", "Closet", "Stairs & railings", "Mats"] },
    basement: { label: "Basement",  look: ["Unfinished areas", "Storage clutter", "Dampness"] },
    outdoor:  { label: "Balcony / deck", look: ["Sweep & wipe", "Exterior glass", "Furniture"] }
  },

  /* Blank printed sheet: room cards to print, and the general look-for list they carry */
  blankRoomCards: 6,
  blankLook: ["Baseboards", "Windows & sills", "Light fixtures", "Floor stains or wear", "Walls & scuffs",
              "Inside appliances", "Inside cabinets", "Toilet, tub or sink"]
};
