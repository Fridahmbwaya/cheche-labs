import type { FoundationModule } from "./aspectus-foundations-types";

export const foundationsPartTwo: FoundationModule[] = [
  {
    slug: "solar-pv-systems", title: "Solar PV Systems and Components", section: "Understand Our Solutions", minutes: 45,
    summary: "Understand the roles of panels, inverters, batteries and system design inputs.",
    outcomes: ["Recognize core PV components", "Know the difference between an indicative package and system sizing", "Capture information for a PV enquiry"],
    lessons: [
      { title: "What is in a PV solution?",
        paragraphs: ["The Aspectus PRODUCTS document lists solar panels, Deye and TBB hybrid inverters, lithium batteries and gel batteries. They are components with different functions; they are not interchangeable and must be selected for an appropriate system design.", "A PV solution also requires compatible protection, wiring, mounting, controls and installation. The technical SOP specifically requires following manufacturer specifications, proper insulation and weatherproofing."],
        bullets: ["Panels: generate direct-current electricity from sunlight.", "Inverters: manage and convert electricity to suit the intended system and loads.", "Batteries: store energy where backup or later use is required.", "Mounting and wiring: provide secure and correctly connected installation.", "Protection and control: support safe, reliable operation under the approved design."],
        takeaway: "Ask what each component does before discussing brand or model." },
      { title: "Catalogue examples versus a technical design",
        paragraphs: ["The product sheet lists several panel wattages and Deye/TBB hybrid inverter capacities. It also shows lithium and gel battery options. The separate product catalogue includes sample home PV packages ranging from 1 kW to 12 kW with illustrative appliances.", "Those examples are a starting point for understanding, not a sizing rule. Two homes with similar appliance lists can have different runtime requirements, simultaneous loads, shading, backup expectations and budgets."],
        bullets: ["Do not assume a package suits a customer based only on the package name.", "Collect equipment quantities, wattages and hours of use.", "Clarify which loads need backup and when.", "Request bills for larger systems as described in the sales SOP.", "Refer selection and compatibility to the technical team."],
        takeaway: "A catalogue informs a discussion; a technical design answers the customer's need." },
      { title: "The PV enquiry and quotation",
        paragraphs: ["The sales SOP asks for contact and load details before sizing. For larger systems it describes gathering three to six months of bills and consulting the technical head about whether data logging is needed. It then calls for spreadsheet sizing, supplier consultation, availability checks and a standard quotation.", "This matters across roles. Sales should not skip technical inputs; procurement should verify actual availability and datasheets; finance should handle approved pricing and invoicing; technical staff should verify installation feasibility."],
        bullets: ["Record customer's name, contact and location.", "Gather appliance/load list and any available bills.", "Flag roof, shading or other site uncertainties.", "Have the appropriate technical colleague size and review.", "Confirm current supplier availability and costing before an approved quote."],
        takeaway: "The quotation should reflect checked requirements, not assumptions." }
    ],
    scenario: { title: "The misleading 5 kW package",
      context: "A customer sees a 5 kW package in a catalogue and asks whether it will run an entire household all night.",
      question: "Explain why you cannot promise this from the package label, and list the next four pieces of information needed.",
      example: "A 5 kW label alone does not establish overnight energy or backup capability. We need the appliance list, use hours, simultaneous demand, backup expectations and a site review. A technical colleague must confirm the final design." },
    questions: [
      ["What is the primary role of an inverter?",["Heat domestic water directly","Convert or manage electrical power","Hold a roof in place","Measure rain"],1,"Inverters manage and convert electrical power for the system."],
      ["What information comes first in the PV sales SOP?",["Contact and load details","A signed delivery receipt","A photo of the logo","A fixed battery choice"],0,"PV enquiries begin with customer details and loads."],
      ["Can a catalogue package label prove overnight backup?",["Always","Only if the home is large","No, energy needs and battery design must be assessed","Only if sales agrees"],2,"Overnight energy depends on loads, duration and correctly designed storage."],
      ["Which inverter brands appear in Aspectus's PRODUCTS sheet?",["Deye and TBB","Only unnamed brands","Volkswagen and Toyota","Philips and Samsung"],0,"The product sheet lists Deye and TBB hybrid models."],
      ["Before quoting components, what should be checked?",["Only their colour","Supplier availability and suitability","Only social media feedback","Nothing once a picture is seen"],1,"The sales SOP includes supplier availability and pricing checks."]
    ],
    sources: ["PRODUCTS — Solar Power System and Components", "Products Catalogue — Home PV Packages", "Sales SOP — Solar PV Systems", "Technical Team SOP — System Design"]
  },
  {
    slug: "solar-water-heating", title: "Solar Water Heating", section: "Understand Our Solutions", minutes: 40,
    summary: "Distinguish tube and flat-plate water heaters and the questions needed for a suitable enquiry.",
    outcomes: ["Identify main water-heater types", "Capture essential plumbing and site information", "Know when a site survey is necessary"],
    lessons: [
      { title: "How solar water heating differs from PV",
        paragraphs: ["Solar water heating uses solar collectors to capture heat and transfer it to water, rather than using PV panels primarily to generate electricity. The Aspectus catalogues include tube systems and indirect flat-plate systems.", "The PRODUCTS sheet lists 200 L and 300 L tube systems in pressurised and low-pressure versions, as well as 200 L and 300 L indirect flat-plate heaters. Capacity and technology alone do not determine suitability; plumbing, pressure, usage and site conditions matter."],
        bullets: ["Tube systems use evacuated tubes as part of a solar heat-collection system.", "Flat-plate collectors absorb heat across a collector surface.", "Pressurised and low-pressure arrangements have different plumbing requirements.", "Tank size should follow customer use and technical assessment.", "Accessory choices require technical review."],
        takeaway: "Solar water heating is a distinct solution category with its own site requirements." },
      { title: "Questions sales must ask",
        paragraphs: ["The solar water-heating quotation SOP asks for contact details and site location, preferred tube or flat-plate system, presence of an overhead tank, booster pump, water type, number of bedrooms and whether the customer prefers a site survey.", "These questions are not administrative trivia. They help the team understand how the existing water supply works, whether pressure is relevant, what the likely usage is and whether the proposed installation can be carried out safely."],
        bullets: ["Where is the property?", "Is there an overhead tank or booster pump?", "What is the water source and type?", "What is the likely hot-water demand?", "Is a survey required before confirming the solution?"],
        takeaway: "Capture plumbing conditions before promising a particular heater." },
      { title: "Accessories, installation and handover",
        paragraphs: ["The PRODUCTS document includes a solar water-heater controller, sensor cable, electric heating elements and an automatic voltage switch among accessories. Mentioning an item in a catalogue does not mean every system requires it or that it is approved for every installation.", "The technical SOP requires a plumbing suitability check, pre-operation inspection, documentation and customer walkthrough. Customer education matters because they need to understand the installed system and when to ask for maintenance support."],
        bullets: ["Confirm accessory needs with technical staff.", "Check stock and current supplier availability before quotation.", "Do not promise a safe pressure arrangement without review.", "Document installation checks and explain operation to the customer."],
        takeaway: "An installed heater needs a correct setup and a clear handover—not just a tank." }
    ],
    scenario: { title: "The upstairs apartment",
      context: "A customer wants a 300 L pressurised tube heater but cannot tell you whether the building uses a booster pump or overhead tank.",
      question: "Write a short response explaining the missing information and the next responsible action.",
      example: "We can explore that system, but first need to confirm your water supply, pressure and site arrangement. I will gather those details and request technical review or a survey before recommending a specific installation." },
    questions: [
      ["What does a solar water-heater collector primarily capture?",["Heat","Diesel","Wind","Mobile data"],0,"Solar thermal collectors capture heat for heating water."],
      ["Which is an SOP discovery question for water heating?",["Presence of overhead tank","Favourite music","Social media platform","Number of office laptops"],0,"The SOP explicitly asks about the overhead tank."],
      ["Which system type is included in Aspectus catalogues?",["Indirect flat plate","Coal boiler only","Gas turbine","Oil refinery"],0,"Indirect flat-plate water heaters are included."],
      ["What should happen when water pressure details are unknown?",["Promise any pressurised heater","Get technical review and relevant site details","Guess the pipe pressure","Skip the customer"],1,"Pressure and plumbing need appropriate assessment."],
      ["Who should confirm optional controller or element compatibility?",["A random caller","Technical personnel","The catalogue cover","No one"],1,"Accessory suitability is a technical design question."]
    ],
    sources: ["PRODUCTS — Solar Water Heating Systems and Accessories", "Products Catalogue — Solar Water Heaters", "Sales SOP — Water Heating Quotations", "Technical Team SOP — Site Assessment"]
  },
  {
    slug: "solar-lighting", title: "Solar Lighting", section: "Understand Our Solutions", minutes: 35,
    summary: "Recognize street, flood, garden and security lighting needs and avoid specification mistakes.",
    outcomes: ["Distinguish outdoor lighting categories", "Ask the right installation questions", "Handle catalogue specifications responsibly"],
    lessons: [
      { title: "Which light is meant for which job?",
        paragraphs: ["The Aspectus PRODUCTS document lists solar street lights, flood lights and garden lights; the detailed catalogue also describes security and camera-equipped lighting. The lighting category should follow the function and area to be illuminated.", "A customer might say 'security light' while actually describing a driveway, car park, pathway or entrance. Confirm the intended area rather than selecting a product based solely on a label."],
        bullets: ["Street light: usually for roads, driveways or larger circulation areas.", "Flood light: directional illumination over an area.", "Garden light: landscaping and pedestrian lighting.", "Security application: may prioritize entry points, boundaries or monitored areas.", "Camera-equipped products require additional review of camera and power requirements."],
        takeaway: "The right first question is what the customer needs to see and where." },
      { title: "The outdoor-lighting enquiry",
        paragraphs: ["The sales SOP asks for customer contact details, the area to be lit, preference between street, flood or garden light, and number of lights needed. It then requires checking current inventory, offers, supplier availability, specifications and the standard quotation process.", "For a practical handover, also flag any uncertainty about mounting location, pole requirements and the customer's expected operation. A technical colleague can determine suitable placement and installation."],
        bullets: ["Capture the purpose and area of illumination.", "Clarify type and approximate quantity requested.", "Record site and mounting constraints.", "Check stock before making availability promises.", "Verify specifications with the latest approved datasheet."],
        takeaway: "Illumination requirements and installation context come before the product code." },
      { title: "Reading specifications carefully",
        paragraphs: ["The detailed catalogue includes battery, solar-panel, installation-height, discharge-time and warranty claims. Some similar-looking products have different specifications across the supplied catalogue versions. Treat these details as provisional until a current product datasheet is confirmed.", "Rated wattage or advertised runtime alone is not enough to judge real-world lighting performance. Site conditions, intended coverage, panel exposure and manufacturer guidance all affect suitability."],
        bullets: ["Do not mix values from different model numbers.", "Confirm whether a specification is for the exact product requested.", "Escalate inconsistent catalogue figures before quoting.", "Never convert a marketing claim into a performance guarantee without review."],
        takeaway: "Source-of-truth discipline protects customers and the business." }
    ],
    scenario: { title: "Two catalogues, two specifications",
      context: "A customer asks for a camera solar light. Two catalogue versions appear to list different battery capacities for a similarly named product.",
      question: "Explain how you would avoid giving the wrong specification and what you would do before sending a quotation.",
      example: "I would check the exact model and the latest supplier datasheet, ask technical or sales colleagues to reconcile the discrepancy, confirm stock, then issue an approved quotation without mixing specifications." },
    questions: [
      ["What is a first discovery point for outdoor lighting?",["Area to be lit","How many relatives the buyer has","Office furniture size","Staff meal preference"],0,"The lighting SOP asks about the area to be lit."],
      ["Which lighting categories appear in the PRODUCTS sheet?",["Street, flood and garden","Coal, oil and gas","Only indoor bulbs","Only flashlights"],0,"The product document names street, flood and garden lights."],
      ["Two files disagree on a light specification. What next?",["Pick the larger number","Verify exact model and current datasheet","Send both values as guarantees","Ignore the difference"],1,"Contradictory catalogue information must be checked."],
      ["What must be checked before quoting a light?",["Availability and specifications","The customer's birthday","Only social media comments","Nothing"],0,"The SOP requires stock and supplier checks."],
      ["Can a quoted discharge time always be guaranteed on any site?",["Yes","No, performance depends on product and operating conditions","Only in Nairobi","Only for garden lights"],1,"Do not promise unverified real-world performance."]
    ],
    sources: ["PRODUCTS — Solar Lights", "Products Catalogue — Security Lights", "Sales SOP — Solar Outdoor Lights"]
  },
  {
    slug: "solar-pumping-and-agriculture", title: "Solar Water Pumping and Agriculture", section: "Understand Our Solutions", minutes: 45,
    summary: "Understand the pumping offering, key water-use requirements and the limits of nontechnical sizing.",
    outcomes: ["Name core pumping product categories", "Recognize water-source and delivery questions", "Route complex farm enquiries for technical assessment"],
    lessons: [
      { title: "What a solar pumping solution does",
        paragraphs: ["The HR manual lists solar water pumping and renewable solutions for agriculture among Aspectus offerings. The PRODUCTS sheet identifies DC solar water pumps and solar pumping inverters, including Hober and Veichi models.", "A pumping solution is built around the customer's water need. It may serve irrigation, storage filling or another application. The product list confirms categories but does not itself provide a complete engineering design or a standard price for every project."],
        bullets: ["DC solar pump: one product category listed by Aspectus.", "Solar pumping inverter: equipment used in relevant pumping configurations.", "Water source: the starting point for system discussion.", "Water destination and timing: key customer requirements.", "Technical feasibility: must be established before performance commitments."],
        takeaway: "Pumping begins with a water problem, not with a pump model." },
      { title: "The questions behind pump selection",
        paragraphs: ["As a foundational engineering concept, pump choice depends on how much water must move, how high and how far it must move, the water source, available solar energy and relevant site conditions. These are not all enumerated in the uploaded pumping product sheet, so technical colleagues should validate the exact information required.", "For a farm enquiry, note what the water is for, when it is needed and whether storage exists. Ask for site details and route the information to the technical team rather than promising daily water volume."],
        bullets: ["What is the water source—borehole, well, dam or tank?", "What is the intended use—irrigation, livestock or domestic supply?", "How much water is needed and over what period?", "Where must the water be delivered?", "Is a site assessment needed before sizing?"],
        takeaway: "Flow, lift and delivery conditions affect the right design." },
      { title: "Cross-team delivery",
        paragraphs: ["A pumping enquiry requires coordination: sales or field agents capture the need, technical staff check feasibility, procurement verifies components and finance handles approved commercial documents. The technical SOP stresses survey, design, installation checks and records.", "Farm customers may rely on the system for time-sensitive activity. Avoid stating that a configuration can serve an irrigation area or deliver a fixed amount until the design is checked."],
        bullets: ["Share complete enquiry details with a named owner.", "Request technical input for design and performance claims.", "Confirm inventory and approved sourcing.", "Keep the customer informed about assessment and next steps."],
        takeaway: "An accurate first handover is often more valuable than a quick guessed answer." }
    ],
    scenario: { title: "An urgent irrigation enquiry",
      context: "A farm needs water pumped from a borehole into a raised tank. The owner asks you to promise a daily volume before a site visit.",
      question: "List the unknowns and draft an honest next-step message to the customer.",
      example: "We need the borehole details, desired daily volume, delivery height and distance, site conditions and available power arrangement. Our technical team can then assess a suitable option and confirm expected performance." },
    questions: [
      ["Which pumping items are listed in the PRODUCTS sheet?",["DC pumps and pumping inverters","Gas refineries","Only kitchen taps","Water trucks"],0,"The document lists DC pumps and solar pumping inverters."],
      ["Which brand appears under pumping inverters?",["Veichi","Boeing","Honda motorcycles","Netflix"],0,"Veichi is listed among the pumping-inverter brands."],
      ["What is the best starting point for a farm pumping enquiry?",["Water source and intended use","Choose a random inverter","Promise a volume","Send a quotation without site details"],0,"Start with the actual water requirement."],
      ["Who should confirm pump sizing and delivery performance?",["Technical team","Any passerby","Only marketing","Customer's neighbor"],0,"Pumping design requires technical assessment."],
      ["Why might tank height matter?",["It can affect pumping requirements","It changes the company name","It determines a uniform office policy","It has no possible relevance"],0,"Delivery height is a relevant engineering consideration."]
    ],
    sources: ["HR Manual — Company Overview", "PRODUCTS — Solar Water Pumps", "Technical Team SOP — Site Assessment and Design"]
  }
];
