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
  version: "1.1",
  asOf: "December 2026",
  sendTo: "hello.maidenyeg@gmail.com",

  /* Parts of the walk-through, in order. "rooms" is where the room cards go.
     client: false  → part is hidden on the client form (MAIDEN on site only).
     maidenOnly     → field ids hidden on the client form.
     clientTitle    → heading shown on the client form instead of title.
     groups         → tick-box lists with a heading: ["Heading", ["Item", ...]]. */
  parts: [
    {
      id: "visit", title: "Visit & contact", clientTitle: "About you and your space",
      fields: [["client", "Client / contact"], ["phone", "Phone"], ["email", "Email"],
               ["site", "Site address or unit"], ["date", "Date"], ["by", "Assessed by"]],
      maidenOnly: ["by"],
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
        ["Getting in", ["Ground level", "Stairs only", "Elevator"]],
        ["Best visit window", ["Weekday mornings", "Weekday afternoons", "Evenings", "Weekends", "Flexible"]],
        ["Waste pickup day", ["Mon", "Tue", "Wed", "Thu", "Fri", "Not sure"]]
      ],
      checks: ["Alarm system on site — disarm process agreed", "Water, power and lighting all working",
               "Space on site to store supplies", "Garbage, recycling and compost location shown",
               "Building rules, quiet hours or booking rules apply", "Service entrance or elevator booking needed"]
    },
    {
      id: "care", title: "People, pets & care notes",
      choices: [
        ["Occupied during visits", ["No", "Sometimes", "Yes"]],
        ["Pets", ["None", "Dog", "Cat", "Other"]],
        ["Pets during the visit", ["Not applicable", "Out of the home", "Crated or in one room", "Free to roam"]]
      ],
      checks: ["Pet hair is heavy, or pet areas need cleaning", "Allergies or sensitivities in the household",
               "Fragrance-free products requested", "Eco products requested",
               "Seniors, infants or mobility needs", "Rooms or areas that are off-limits",
               "Fragile, valuable or sentimental items to work around", "Client consents to photos for our records"],
      fields: [["careNotes", "Anything else we should know"]]
    },
    {
      id: "profile", title: "Space profile",
      choices: [
        ["Levels / floors", ["1", "2", "3", "4+"]],
        ["Approx. size", ["Under 800 sq ft", "800–1,500", "1,500–2,500", "Over 2,500", "Not sure"]]
      ],
      fields: [["beds", "Beds (short-term rentals)"]],
      counts: true
    },
    { id: "rooms", title: "Room by room", rooms: true },
    {
      id: "whole", title: "Whole-space details",
      note: "Rate what applies across the space. \u201cNeeds deep\u201d means it is beyond a routine clean today.",
      clientNote: "Tell us what you'd like covered. \u201cNeeds deep\u201d means it hasn't been done in a while.",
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
      id: "hazards", title: "Condition, hazards & existing damage", client: false,
      checks: ["Mould or mildew", "Pests or droppings", "Hard water or rust staining", "Broken or loose fixtures",
               "Strong odours (smoke, pets)", "Sharps, biohazard or bodily fluids", "Construction dust or debris",
               "Unsafe access (ice, stairs, poor lighting)"],
      damage: { rows: 5, note: "Record existing damage before any work starts. It protects the client and the crew." }
    },
    {
      id: "scope", title: "What the client is asking for", clientTitle: "What you're asking for",
      choices: [
        ["Service", ["Routine", "Deep", "Move-in / out", "Pre- / post-event", "Turnover", "Quarterly deep"]],
        ["Frequency", ["One-time", "Weekly", "Bi-weekly", "Monthly", "Per turnover"]],
        ["Who approves the agreement", ["Client", "Owner / landlord", "Property manager", "Office manager"]]
      ],
      groups: [
        ["Add-ons asked about", ["Decluttering", "Inside oven", "Inside fridge", "Inside cabinets", "Interior windows",
                                 "Laundry / linen change", "Bed making", "Dishes", "Restocking supplies"]],
        ["Top priorities", ["Kitchen", "Bathrooms", "Floors", "Bedrooms & linens", "Dusting", "Windows", "Living areas", "Pet areas"]],
        ["Not to be done", ["Basement", "Garage", "Outdoor areas", "Inside appliances", "Laundry", "Specific rooms (see note)"]]
      ],
      fields: [["start", "Preferred start date"], ["other", "Anything else, in your words"]]
    },
    {
      id: "summary", title: "Summary — the basis for the agreement", client: false,
      note: "Completed by MAIDEN after the walk-through. Everything here should trace back to something recorded above.",
      choices: [
        ["First visit", ["Standard visit", "First-visit deep clean"]],
        ["Estimated time on site", ["1–2 hrs", "2–3 hrs", "3–4 hrs", "4–6 hrs", "Full day"]],
        ["Crew size", ["1", "2", "3+"]],
        ["Agreement title", ["MoU", "Contract"]],
        ["Agreement form", ["Agreement", "Property Card under the Master MoU", "Quote by phone first"]]
      ],
      groups: [
        ["Special terms", ["Key or lockbox access", "Pets on site", "Rush likely", "Linen handled by MAIDEN",
                           "Supplies provided by client", "Pre-authorized purchases"]]
      ],
      fields: [["open", "Open questions for the client"], ["follow", "Follow-up date"]]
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
