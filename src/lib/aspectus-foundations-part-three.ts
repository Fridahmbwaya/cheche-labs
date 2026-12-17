import type { FoundationModule } from "./aspectus-foundations-types";

export const foundationsPartThree: FoundationModule[] = [
  {
    slug: "sales-customer-journey", title: "Sales and the Customer Journey", section: "Understand How We Operate", minutes: 45,
    summary: "Follow an enquiry from discovery through technical review, quotation and customer handover.",
    outcomes: ["Explain the sales process", "Recognize information needed for different quotations", "Avoid unverified pricing and delivery commitments"],
    lessons: [
      { title: "The path from need to quotation",
        paragraphs: ["The Aspectus Sales SOP sets distinct requirements for water heating, PV and outdoor lights. In all three, sales begins by understanding the customer's need and obtaining the information needed for a correct quote. It then calls for supplier or stock checks and use of the standard quotation template.", "Good commercial work uses current approved prices and specifications. The supplied SOP contains indicative markups and line-item prices, but these may have changed; this course deliberately does not teach them as current commercial policy."],
        bullets: ["Document the contact, site and requested outcome.", "Collect category-specific technical requirements.", "Arrange sizing, survey or review where needed.", "Verify component suitability, stock and supplier terms.", "Use the current approved costing and quotation process."],
        takeaway: "A quote should follow understanding and verification, not replace them." },
      { title: "Different systems require different inputs",
        paragraphs: ["For PV, the sales SOP emphasizes appliance loads and possibly electricity bills for larger systems. For water heating, it identifies tank and booster-pump arrangements, water type and possible site survey. For outdoor lights, it asks about the area to be illuminated, type and quantity.", "When a customer changes their requirements, tell the relevant colleague before finalizing the proposal. An outdated quote is risky even if its format looks correct."],
        bullets: ["PV: appliances, number, usage and larger-system billing data.", "Water heating: property, existing water setup and desired system.", "Lighting: location, purpose, type and quantity.", "Every category: customer details and verified next step."],
        takeaway: "A generic enquiry form should still capture category-specific information." },
      { title: "Tender discipline and handover",
        paragraphs: ["The Sales SOP describes reading the entire tender, identifying mandatory and technical requirements, checking the team's ability to deliver, reviewing the bill of quantities (BOQ), sourcing, completing documentation and checking everything before submission.", "The customer's journey continues after the quote. The accounts SOP then describes receiving a closed quotation, checking details, issuing an invoice and reconciling payment. Commercial promises should align with technical capacity, procurement and finance."],
        bullets: ["Read tender requirements before committing to bid.", "Capture every mandatory document and technical requirement.", "Check the BOQ and source materials as needed.", "Verify final documentation before submission.", "Do not confuse a quoted project with an approved or paid project."],
        takeaway: "Customer trust depends on accurate records across handovers." }
    ],
    scenario: { title: "An incomplete quotation",
      context: "A customer requests a rooftop PV quotation but provides only their address and says, 'Just send me your standard 5 kW price.'",
      question: "Draft a helpful response and identify the internal handover before a finalized quotation.",
      example: "I can explain that we need an appliance/load list, usage expectations and possibly bills or a survey. I will document these, request technical sizing and check current availability and approved costing before sharing a formal quote." },
    questions: [
      ["What should the PV sales team first collect?",["Customer and load details","A random model number","An installation date without review","Only the customer's favorite brand"],0,"The SOP starts with contact and load details."],
      ["Which document is used for pricing the tender's listed items?",["Bill of quantities","Work anniversary card","Company social calendar","Customer selfie"],0,"The tender procedure uses the BOQ."],
      ["What should be done before sending a formal quotation?",["Check suitability and availability","Pick an old price from memory","Skip the technical team","Promise a delivery date unilaterally"],0,"Quotations must reflect checked requirements, sourcing and costing."],
      ["If a customer changes the requirements, what is best?",["Update the relevant team and proposal","Keep the old quote without review","Hide the change","Assume it makes no difference"],0,"Changes can affect the design, costing and schedule."],
      ["What follows a closed quotation in the accounts SOP?",["Verification and invoicing","Deleting the customer record","Automatic installation without payment check","A public social media announcement"],0,"Finance verifies order details and prepares an invoice."]
    ],
    sources: ["Sales SOP — Quotations and Tenders", "Accounts SOP — Invoicing"]
  },
  {
    slug: "technical-operations-safety", title: "Technical Operations, Quality and Safety", section: "Understand How We Operate", minutes: 50,
    summary: "Understand the stages of a safe installation and why only authorized technicians perform technical work.",
    outcomes: ["Recognize technical workflow stages", "Identify safety and quality principles", "Understand maintenance and customer handover"],
    lessons: [
      { title: "Survey, design, install, inspect",
        paragraphs: ["The Technical Team SOP lays out site assessment, system design, installation and inspection. Site surveys consider shading, orientation, structure, loads and relevant plumbing. Designers determine sizing and component placement; technicians install to manufacturer specifications; inspections verify connections and operation.", "This module explains the workflow to all staff. It is not permission to work on energized equipment or perform installations without appropriate training, supervision and certification."],
        bullets: ["Survey: confirm site suitability and customer requirements.", "Design: size and plan the system and component locations.", "Install: mount and connect approved components correctly.", "Inspect: test, document and verify before handover.", "Escalate: report any mismatch between the plan and actual site."],
        takeaway: "Quality depends on every stage, not only installation day." },
      { title: "Safety is everyone's responsibility",
        paragraphs: ["The Technical SOP lists protective equipment and procedures including maintaining secure work areas, de-energizing systems before electrical work, insulated tools and lockout/tagout to avoid accidental energization. These procedures are for trained and authorized personnel following approved site practices.", "Nontechnical staff should never improvise a repair or bypass site rules. Their responsibility is to avoid exposure, communicate hazards promptly and ensure the right qualified person responds."],
        bullets: ["Respect restricted work areas and PPE rules.", "Do not touch or troubleshoot live electrical equipment.", "Raise hazards and near-misses immediately.", "Ensure qualified team members handle isolation and testing.", "Follow the site's emergency response plan."],
        takeaway: "No deadline or customer promise justifies unsafe work." },
      { title: "Maintenance and customer care",
        paragraphs: ["The SOP describes routine inspection, panel cleaning, troubleshooting using manufacturer guides, maintenance records and reporting significant anomalies. It also calls for customer updates before installation, professional conduct on-site and a final walkthrough with operating and support information.", "An installation isn't complete merely when the equipment is physically present. Documentation, user understanding and a clear contact route for later support are part of delivering a dependable experience."],
        bullets: ["Record inspections, tests and installation photos.", "Explain safe, intended system use at handover.", "Tell customers how to seek maintenance support.", "Document unusual performance and escalate technical faults.", "Capture customer feedback for quality improvement."],
        takeaway: "The post-installation relationship is part of the product." }
    ],
    scenario: { title: "A shortcut on installation day",
      context: "A technician reports an unresolved safety concern at a customer's site, but someone pressures the team to continue to meet a promised deadline.",
      question: "Explain your response as a nontechnical colleague and how you would communicate the delay without claiming to diagnose the fault.",
      example: "I would not pressure anyone to continue unsafe work. I would escalate the concern to the technical supervisor, wait for an authorized decision and give the customer a factual update without promising an unverified completion date." },
    questions: [
      ["Which step comes before a sound technical design?",["Site assessment and load review","Customer testimonial only","A finished social post","Invoice numbering"],0,"The technical SOP begins with a survey and assessment."],
      ["Who may carry out electrical isolation and technical work?",["Trained, authorized personnel","Any available employee","The customer without guidance","Everyone after this short course"],0,"This introductory course is not technical authorization."],
      ["What should a nontechnical colleague do about a hazard?",["Report it to appropriate personnel","Try a quick electrical repair","Ignore it to keep schedule","Assume it is harmless"],0,"Escalation and avoidance of unsafe work are essential."],
      ["What is part of the inspection stage?",["Testing and documenting the installation","Only collecting a deposit","Skipping function checks","Removing customer instructions"],0,"The SOP includes tests, quality checks and documentation."],
      ["What belongs in customer handover?",["System guidance and support contact","Only a thank-you photo","No instructions","A promise that maintenance is never needed"],0,"The SOP calls for customer walkthrough and support information."]
    ],
    sources: ["Technical Team SOP — Installation, Safety, Maintenance, Customer Interaction, Quality Control", "HR Manual — Health and Safety"]
  },
  {
    slug: "finance-procurement-inventory", title: "Finance, Procurement and Inventory", section: "Understand How We Operate", minutes: 45,
    summary: "See how quotes, invoices, payment verification, sourcing and stock records fit together.",
    outcomes: ["Distinguish quotation, invoice and receipt", "Describe procurement verification", "Understand why inventory and reconciliation matter"],
    lessons: [
      { title: "From accepted quote to verified payment",
        paragraphs: ["The Accounts SOP says finance receives a closed quotation or sales order and checks the customer's details, products and pricing. It then creates an invoice in QuickBooks, records the invoice and monitors bank or online receipts. Payments are matched to the corresponding invoices and reconciled against sales records.", "A payment screenshot alone is not proof that funds have been received and allocated correctly. Only the responsible finance function should confirm the recorded payment status."],
        bullets: ["Quotation: commercial proposal subject to approval and acceptance.", "Invoice: formal bill created from confirmed sales information.", "Receipt/payment record: evidence that funds were recorded.", "Reconciliation: matching receipts and invoices to resolve differences.", "Customer update: only after relevant status is confirmed."],
        takeaway: "Commercial documents have different meanings; do not substitute one for another." },
      { title: "Procurement is a control point",
        paragraphs: ["The Accounts SOP describes purchase requisitions, verification of item, vendor and tax details, supplier vetting and selecting cost-effective compliant vendors with the necessary datasheets. Purchase orders should record correct quantities and prices, and vendor invoices should match purchase orders and delivery receipts.", "These checks help reduce wrong components, stock surprises and payment discrepancies. Sales, technical and procurement must coordinate before commitments are made."],
        bullets: ["Confirm the request and specifications with the relevant team.", "Check supplier compliance, availability and supporting datasheets.", "Record purchase-order quantities and prices accurately.", "Match invoice, purchase order and delivery receipt.", "Escalate discrepancies before proceeding."],
        takeaway: "Procurement quality affects technical quality and financial control." },
      { title: "Reporting, stock and record discipline",
        paragraphs: ["The Accounts SOP calls for monthly sales and procurement reports, accounts receivable/payable records, financial reporting, tax compliance and monthly stock checks. Accurate records allow managers to distinguish actual income, outstanding invoices and inventory from assumptions.", "The other uploaded file titled 'Operations' substantially repeats accounts procedures. This course treats the Accounts SOP as the named primary reference for finance content and flags duplicate documentation for future clean-up."],
        bullets: ["Maintain accurate and secure transaction records.", "Reconcile differences rather than concealing them.", "Check stock before guaranteeing availability.", "Report status using verified system records.", "Keep a clear trail for customer and supplier enquiries."],
        takeaway: "Correct records allow different departments to trust one another's updates." }
    ],
    scenario: { title: "A screenshot is not a receipt",
      context: "A customer sends Sales a screenshot showing a transfer and asks whether technicians can arrive today. Finance has not matched the payment to the invoice.",
      question: "Write the correct internal and customer response without changing another person's records.",
      example: "I would request confirmation from Finance that the payment has been received and matched to the invoice, then coordinate with the technical scheduler before promising a date. I would tell the customer we are verifying payment and availability and will update them promptly." },
    questions: [
      ["Which system does the Accounts SOP name for invoicing?",["QuickBooks","A garden-light timer","A water-heater controller","A social platform"],0,"The SOP specifies QuickBooks for invoice creation."],
      ["What makes an incoming payment verified?",["Finance checks and reconciles it","A screenshot alone","A verbal promise alone","A photo of an invoice"],0,"Finance must record and reconcile receipts."],
      ["What documents should be matched for vendor payment?",["Supplier invoice, purchase order and delivery receipt","A social post and flyer","Only the supplier's WhatsApp profile","Only last month's forecast"],0,"The procurement SOP requires matching these documents."],
      ["How frequently does the Accounts SOP call for stock checks?",["Monthly","Every five years","Never","Only after a complaint"],0,"The document states regular monthly stock checks."],
      ["Why should Sales check stock before making commitments?",["To avoid unverified availability promises","To bypass procurement","To skip customer follow-up","To replace technical design"],0,"Availability must be verified before promising supply."]
    ],
    sources: ["Accounts SOP — Sales, Procurement, Accounts and Stock Management", "Operations file — overlapping Accounts SOP", "Sales SOP — Stock and Supplier Checks"]
  },
  {
    slug: "aspectus-business-challenge", title: "Aspectus Business Challenge", section: "Apply Your Knowledge", minutes: 60,
    summary: "Put company, product, sales, technical and finance knowledge together in one realistic customer case.",
    outcomes: ["Diagnose a mixed customer need", "Design an accurate cross-team handover", "Demonstrate sound safety and commercial judgment"],
    lessons: [
      { title: "Read the full customer problem",
        paragraphs: ["An Aspectus customer may ask for multiple outcomes at once: power for appliances, water for a small farm, better site security and dependable hot water. The temptation is to send a combined product list immediately. A stronger approach first separates the requirements and identifies missing site information.", "Use what the course has taught: PV is not solar thermal, lighting specifications must match exact products, pump needs depend on water delivery requirements, and proper design belongs with technical staff."],
        bullets: ["Separate the customer's goals by solution category.", "Identify known details and important gaps.", "Record which claims require technical verification.", "Avoid unapproved prices and timelines."],
        takeaway: "The right solution starts with a clear statement of the customer's problem." },
      { title: "Connect the work across departments",
        paragraphs: ["The Sales SOP governs gathering quotation inputs; the Technical SOP governs survey, design, safety and inspection; the Accounts SOP governs invoicing, payment verification, procurement and stock. The HR manual expects honesty, integrity and respect throughout.", "A useful handover is more than forwarding a message. It specifies the customer, site, known requirements, missing information, decision owner and next promised update. This prevents a customer from having to repeat the same story to each department."],
        bullets: ["Sales owns customer discovery and commercial communication.", "Technical validates feasibility, design and installation readiness.", "Procurement verifies approved sourcing and availability.", "Finance verifies commercial records and payment status.", "Customer-facing staff close the loop with accurate updates."],
        takeaway: "The customer sees one company, not five separate departments." },
      { title: "Make a defensible recommendation",
        paragraphs: ["The strongest outcome of this course is not memorizing catalogue values; it is knowing how to make a sound next decision. You should be able to explain what is possible in principle, what is still unknown and who can confirm it.", "Your final exercise should include a needs summary, requirements to verify, cross-functional actions, customer response and any safety or data-quality risks. The assessed answer is your professional reasoning, not an invented price or engineering specification."],
        bullets: ["State the customer problem succinctly.", "List missing information and how to collect it.", "Assign a responsible reviewer to each critical unknown.", "Propose a realistic sequence of next actions.", "Explain how the customer will receive verified updates."],
        takeaway: "Professional judgment is the ability to act carefully and decisively with incomplete information." }
    ],
    scenario: { title: "The integrated customer case — final assessment",
      context: "A small guesthouse outside Nairobi asks for: electricity during grid interruptions; hot water for 12 rooms; lighting for a dark parking area; and a pump to fill a raised storage tank from a borehole. They want a quote and installation next week. No appliance schedule, water-pressure details, site survey or verified stock list is available.",
      question: "Write a structured response: (1) identify each solution category, (2) list missing requirements, (3) assign internal review and quotation steps, (4) address safety, pricing and timing uncertainties, and (5) draft a realistic customer update.",
      example: "I would separate PV backup, solar water heating, outdoor lighting and borehole pumping. I would request load/usage details, room and hot-water patterns, overhead/booster tank conditions, the area and mounting needs for lights, and borehole/delivery details. Sales would capture these requirements; Technical would survey and design; Procurement would verify approved equipment and availability; Finance would review the accepted quote and payment records. I would not promise next-week installation or a final price without these confirmations. I would tell the customer when the team can provide a reviewed proposal and update them on the next step." },
    questions: [
      ["What is the first response to this multi-part enquiry?",["Separate needs and collect requirements","Quote the most expensive kit","Promise next-week installation","Ignore pumping"],0,"A multi-solution customer needs structured discovery before a proposal."],
      ["Who confirms whether a PV design can provide the requested backup?",["Technical team","Only the social media team","Only the customer","No one"],0,"PV design and performance require technical assessment."],
      ["What should Sales do about inconsistent lighting specifications?",["Verify the exact model and current datasheet","Select the highest advertised figure","Conceal the issue","Use any nearby brochure"],0,"Catalogue discrepancies should be reconciled before quoting."],
      ["When can a customer be told payment is recorded?",["After Finance verifies and reconciles it","As soon as a screenshot arrives","Whenever Sales hopes it has arrived","Before an invoice exists"],0,"Finance owns verification of payment records."],
      ["What demonstrates company-wide professional judgment?",["Accurate handovers, safety, documented decisions and verified updates","Unverified promises","Skipping the site review","Changing someone else's records"],0,"This integrates the standards and SOPs across the business."]
    ],
    sources: ["HR Manual — Company Overview and Conduct", "Sales SOP — Quotations", "Technical Team SOP — Site, Safety and Customer Handover", "Accounts SOP — Procurement, Invoicing and Payments", "PRODUCTS — Solution Categories"]
  }
];
