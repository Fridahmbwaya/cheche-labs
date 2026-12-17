import type { FoundationModule } from "./aspectus-foundations-types";

export const foundationsPartOne: FoundationModule[] = [
  {
    slug: "welcome-to-aspectus", title: "Welcome to Aspectus", section: "Know Aspectus", minutes: 30,
    summary: "Meet the business, its purpose and the shared standards that guide our work.",
    outcomes: ["Describe Aspectus in plain language", "Name the five solution categories", "Recognize how every department supports the customer"],
    lessons: [
      { title: "A welcome across every role",
        paragraphs: ["Aspectus Limited installs and maintains solar energy systems. The HR manual describes a business serving homes, industries and institutions in Kenya, established in 2015. It identifies renewable-energy products alongside installation expertise and customer service.", "You do not need to be a technician to contribute. A helpful customer conversation, an accurate quotation, a safe installation, a correctly reconciled payment and a clear follow-up are parts of one customer experience."],
        bullets: ["Sales understands the customer's problem and documents requirements.", "Technical colleagues assess feasibility, design, install and maintain solutions.", "Finance and operations protect accuracy in purchasing, invoicing and records.", "Marketing and customer-facing colleagues communicate only verified claims."],
        takeaway: "Good work is connected work: know your role and the handovers it depends on." },
      { title: "What Aspectus offers",
        paragraphs: ["The HR manual names five solution categories: solar PV-generated electricity, outdoor garden/security/street lighting, solar water heating, solar water pumping, and renewable solutions for agriculture.", "A product is not the same thing as a complete solution. A working solar system may depend on site assessment, correct component selection, installation, documentation, customer instruction and ongoing maintenance."],
        bullets: ["Solar PV turns sunlight into electrical power.", "Solar water heating captures solar energy to heat water.", "Solar lights address outdoor illumination needs.", "Solar pumps move water using solar-generated electrical power.", "Agricultural applications start with the farmer's practical water or energy need."],
        takeaway: "First understand the need, then involve the appropriate specialist." },
      { title: "The standards that apply to everyone",
        paragraphs: ["Aspectus's HR manual describes honesty, integrity and respect as core expectations. It also commits to equal opportunity and a workplace free from harassment.", "In practice, honesty includes not promising an installation date you have not confirmed. Respect includes listening carefully to a customer or coworker. Integrity includes reporting a safety concern and keeping accurate records even when a mistake is inconvenient."],
        bullets: ["Be truthful about what you know and do not know.", "Treat customers, colleagues and their property respectfully.", "Document decisions and pass on accurate information.", "Escalate safety hazards and uncertain technical claims."],
        takeaway: "No employee should guess at technical performance or bypass a required approval." }
    ],
    scenario: { title: "Your first customer enquiry",
      context: "A caller says, 'I want solar, but I don't know what type.' You are not part of the technical team.",
      question: "Write the first questions you would ask and how you would route the enquiry. Do not invent a system size.",
      example: "I would ask what the customer wants to power or heat, their site location and preferred contact details, then connect them with the appropriate sales and technical colleagues for assessment." },
    questions: [
      ["Which statement best describes Aspectus?",["An electricity utility","A solar systems installation and maintenance company","A bank","A manufacturer of all its equipment"],1,"The HR manual describes Aspectus as a solar installation and maintenance company."],
      ["Which is listed as an Aspectus solution?",["Solar-powered water pumping","Oil exploration","Diesel refining","Mobile banking"],0,"Solar water pumping is named in the company overview."],
      ["What should happen before recommending a system?",["Choose the most expensive catalogue item","Promise installation tomorrow","Understand the customer's needs","Ignore the location"],2,"Requirements gathering comes before recommendation or quotation."],
      ["What is the best response to an uncertain technical claim?",["Guess confidently","Ask the relevant technical colleague to verify","Publish the claim anyway","Avoid documenting the question"],1,"Accuracy and integrity require technical verification."],
      ["Which standard is explicitly in the HR manual?",["Honesty and respect","Selling at any cost","Keeping errors hidden","Skipping safety reviews"],0,"Honesty, integrity and respect are explicit conduct expectations."]
    ],
    sources: ["HR Manual — Company Overview, Employment Policies", "Technical Team SOP — Roles and Customer Interaction"]
  },
  {
    slug: "business-and-customers", title: "Our Business and Customers", section: "Know Aspectus", minutes: 35,
    summary: "Connect different customer needs to the right kinds of discovery questions.",
    outcomes: ["Distinguish main customer groups", "Use needs-based discovery", "Recognize when an enquiry needs specialist review"],
    lessons: [
      { title: "Who comes to Aspectus",
        paragraphs: ["The HR manual identifies residential, industrial and institutional clients. The solutions list also includes agriculture, which brings water and irrigation needs into the conversation. Different customer types may use the same technology for very different reasons.", "Avoid assuming that every customer primarily wants lower electricity bills. Some need dependable lighting, convenient hot water, water access, or continuity for a critical activity."],
        bullets: ["Household: electricity for appliances or heated water.", "Institution: reliable power or hot water for facilities.", "Business or industrial customer: electricity needs across operations.", "Agricultural customer: pumping or another specific energy application."],
        takeaway: "Segment by the problem to solve, not just the buyer's label." },
      { title: "Good discovery questions",
        paragraphs: ["The sales SOP makes requirements gathering a documented step before quotations. For solar PV it asks for customer contact and load details; larger enquiries may require three to six months of electricity bills and technical input. For water heating it asks about plumbing, pressure and type of system. For lights it asks about the area and light preference.", "A good discovery conversation records what is known, what still needs verification, and who is responsible for the next step."],
        bullets: ["What outcome is the customer trying to achieve?", "Where is the installation site?", "Which loads, equipment, water source or area are involved?", "Are there existing electricity, water or structural constraints?", "What information will the technical team need next?"],
        takeaway: "An incomplete requirement is a reason to follow up, not a reason to guess." },
      { title: "From enquiry to trust",
        paragraphs: ["An enquiry typically needs a named owner, accurate details, relevant specialist review, a clear proposal and follow-up. The SOPs describe roles in sales, technical assessment, procurement, invoicing, installation and customer support. These are connected responsibilities, not isolated departments.", "Never promise stock, final pricing, performance or an installation date before the relevant team has verified it."],
        bullets: ["Capture the customer's details and need.", "Confirm the next action and responsible colleague.", "Request technical review or site assessment when needed.", "Keep the customer updated with verified information."],
        takeaway: "The quality of the handover affects the quality of the customer experience." }
    ],
    scenario: { title: "Four enquiries, four different needs",
      context: "You receive enquiries from a home needing hot water, a farm needing irrigation, a shop needing backup power, and a compound needing security lighting.",
      question: "Match each need to a solution category and state one important discovery question for each.",
      example: "Home—water heating: is there an overhead tank? Farm—pumping: what is the water source? Shop—PV: which appliances and loads are essential? Compound—lighting: what area must be lit?" },
    questions: [
      ["For a residential PV enquiry, what should be documented first?",["The logo colour","Contact and electrical load details","A fixed system size","A promise to install"],1,"The PV quotation SOP begins with customer contact and load details."],
      ["A customer needs water moved from a borehole. Which category is most relevant?",["Garden lights","Solar pumping","Water-heater controller","Street lighting"],1,"Water movement points to the pumping category."],
      ["What detail matters for outdoor lighting?",["The area to be lit","The customer's phone wallpaper","The paint on the office wall","The sales team's holidays"],0,"Lighting requirements depend on area, type and number of fittings."],
      ["Who should verify a complex system design?",["Anyone who answers the phone","The appropriate technical team member","Only the customer","A social media follower"],1,"The technical SOP assigns design and assessment responsibilities."],
      ["What is the strongest follow-up?",["A vague promise with no date","A named owner and clear next action","A quote without requirements","No written record"],1,"Specific, owned follow-ups make handovers reliable."]
    ],
    sources: ["HR Manual — Company Overview", "Sales SOP — Quotations", "Technical Team SOP — Site Assessment"]
  },
  {
    slug: "being-an-aspectus-employee", title: "Being an Aspectus Employee", section: "Know Aspectus", minutes: 35,
    summary: "Understand conduct, learning, performance, working arrangements and safety obligations.",
    outcomes: ["Identify conduct expectations", "Understand where to get policy clarification", "Apply professional and safety standards"],
    lessons: [
      { title: "Respectful and ethical work",
        paragraphs: ["The HR manual commits to equal employment opportunity, prohibits harassment and sets expectations of honesty, integrity and respect. These obligations apply when working with coworkers, contractors, suppliers and customers.", "A professional disagreement can still be respectful. If a request seems unsafe or misleading, raise the issue through appropriate company channels rather than ignoring it."],
        bullets: ["Treat people fairly and avoid discriminatory or harassing conduct.", "Handle customer information carefully.", "Speak up about unsafe or unethical practices.", "Ask for clarification instead of inventing policy."],
        takeaway: "The same standards apply in the field, the office and online." },
      { title: "Learning, feedback and accountability",
        paragraphs: ["The HR manual describes new-employee orientation, job-specific training, regular performance reviews and professional development. On-site employees receive relevant safety training.", "Foundations gives everyone shared context; it does not substitute for technical certifications, supervised installations, finance approvals or manager-specific training. You are expected to recognize when a task exceeds your own authorization."],
        bullets: ["Use orientation to understand the company and your role.", "Seek feedback and record improvement actions.", "Follow role-specific procedures and training.", "Escalate where permissions or competence are insufficient."],
        takeaway: "Being confident means knowing when to seek review." },
      { title: "Practical working policies",
        paragraphs: ["The HR manual describes standard hours as 8 AM to 5 PM, Monday to Friday; it discusses remote work by request in special circumstances, paid leave, health and safety reporting and monthly payroll. These are document statements, not individualized contractual entitlements.", "Policies and legal requirements can change. The current approved manual, HR contact and your employment documents take precedence over this introductory course."],
        bullets: ["Check leave, work schedules and payroll questions with HR.", "Report workplace hazards promptly.", "Follow the current approved policy rather than an outdated screenshot.", "Protect confidentiality when handling company or customer records."],
        takeaway: "For employment decisions, verify the current policy with HR." }
    ],
    scenario: { title: "A questionable promise",
      context: "A colleague asks you to assure a customer that installation will happen tomorrow, although the technical team has not confirmed the schedule.",
      question: "Describe a respectful response to the colleague and a clear update you could give the customer.",
      example: "I would explain that confirming an unverified date risks breaking trust, ask the technician or supervisor for a realistic schedule, and tell the customer when we will provide a confirmed update." },
    questions: [
      ["Which conduct values appear in the HR manual?",["Honesty, integrity and respect","Speed at any cost","Secrecy, pressure and improvisation","Silence about problems"],0,"The manual explicitly names honesty, integrity and respect."],
      ["Does Foundations replace technical safety training?",["Yes, after one quiz","No, role-specific training is still required","Only for managers","Only in Nairobi"],1,"Orientation supports, but does not replace, specialized safety training."],
      ["What should an employee do about a hazard?",["Ignore it","Report it promptly","Conceal it until the next month","Ask a customer to fix it"],1,"The HR manual calls for immediate reporting of hazards."],
      ["Who should clarify a conflicting leave policy?",["A supplier","HR using current approved policy","A customer","An old social post"],1,"HR and current policy are the right sources for employment questions."],
      ["Which approach protects customer trust?",["Promise without verification","Communicate only confirmed commitments","Never record interactions","Avoid follow-up"],1,"Unverified promises contradict accurate professional communication."]
    ],
    sources: ["HR Manual — Employment Policies, Orientation, Performance, Workplace Policies"]
  },
  {
    slug: "solar-energy-basics", title: "Introduction to Solar Energy", section: "Understand Our Solutions", minutes: 40,
    summary: "Learn the essential terms and distinguish solar-electric, solar-thermal and pumping applications.",
    outcomes: ["Explain PV in simple words", "Distinguish power from energy", "Recognize common system questions"],
    lessons: [
      { title: "Solar electricity and solar heat",
        paragraphs: ["Photovoltaic (PV) panels convert sunlight into electrical energy. Solar thermal collectors instead capture heat, often to warm water. Both use sunlight but use different equipment and serve different needs.", "The Aspectus product documents include solar panels, inverters, batteries, solar water-heater types and outdoor lights. Understand the function of each before trying to compare specific products."],
        bullets: ["PV panel: produces direct-current electricity when illuminated.", "Inverter: converts or manages electrical power for compatible loads.", "Battery: stores electrical energy for later use.", "Solar water-heater collector: transfers captured solar heat to water.", "Pumping system: uses available power to move water."],
        takeaway: "Ask whether the job is to generate electricity, heat water, provide lighting or pump water." },
      { title: "Power, energy and the load",
        paragraphs: ["Power is measured in watts (W) or kilowatts (kW). Energy consumed over time is measured in watt-hours (Wh) or kilowatt-hours (kWh). A 100 W appliance used for three hours consumes approximately 300 Wh or 0.3 kWh.", "A customer's appliance list is therefore not enough unless you also know quantities, usage and timing. The sales SOP starts with the load for PV enquiries, and the technical SOP uses it to guide sizing."],
        bullets: ["Power (W): how much an appliance draws at a moment.", "Energy (Wh): power multiplied by duration.", "Daily load: depends on appliance use and hours.", "Peak demand: multiple appliances running together may matter.", "Final design: requires technical verification, not this orientation example."],
        takeaway: "Do not confuse the number on an appliance with total daily energy needs." },
      { title: "Site and sunlight matter",
        paragraphs: ["The technical SOP directs colleagues to assess roof or ground suitability, shading, orientation and structural integrity, as well as loads and any water-heater plumbing. These considerations influence whether a concept is feasible and how it should be designed.", "No course example can guarantee a particular output. Weather, location, shading, equipment condition and design decisions all matter. Qualify claims and refer detailed sizing to technical staff."],
        bullets: ["Record location and current power or water setup.", "Ask about shading and available installation space.", "Check whether on-site assessment is needed.", "Do not present a rough example as a certified design."],
        takeaway: "A good recommendation is grounded in load and site information." }
    ],
    scenario: { title: "Power is not energy",
      context: "A customer has four 10 W lights used five hours a day. They ask whether a small panel can support their entire home.",
      question: "Estimate the lights' daily energy use, then explain why the household needs a complete load assessment.",
      example: "The four lights use 4 × 10 W × 5 hours = 200 Wh (0.2 kWh) per day. We also need the power and hours for every other relevant appliance, plus a technical assessment of the site and system." },
    questions: [
      ["What does a PV panel primarily produce?",["Hot water","Electrical power","Diesel","Water pressure"],1,"Photovoltaic panels convert sunlight into electrical power."],
      ["A 100 W load runs for two hours. About how much energy is used?",["2 Wh","50 Wh","200 Wh","2,000 kWh"],2,"100 watts multiplied by two hours equals 200 watt-hours."],
      ["Which equipment principally stores electrical energy?",["Battery","Mounting rail","Water pipe","Roof tile"],0,"Batteries store electrical energy."],
      ["Which condition should a site assessment consider?",["Shading","Only the customer's favorite colour","Only brochure pictures","Only social media views"],0,"The technical SOP includes shading, orientation and structure."],
      ["What should happen before final PV sizing?",["Collect loads and involve technical","Copy a neighbor's setup","Guess from household size alone","Promise a fixed daily output"],0,"PV sizing requires load information and technical design."]
    ],
    sources: ["Products Catalogue — Solar Power System Components", "Sales SOP — PV Quotations", "Technical Team SOP — Installation Procedures"]
  }
];
