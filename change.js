import {request,identity,unpack} from './shared.js'

'use strict';
const OFFLINE=false;
const DATA=[{"id": "p01", "lane": "L2C", "name": "Sales Qualification", "owner": "Sales Qualification team", "up": [], "down": ["p02"], "pain": "The sales team has to ask twice which sites and services the customer needs.", "change": "Capture the sites, services and required dates in one checklist during the first conversation.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 30 minutes", "ref": 30, "vol": 12000, "gross": 12, "added": 4, "upmin": 0, "downmin": 5, "handoff": 1, "assumed": true, "target": "Qualify the customer enquiry", "action": "Enhance", "tech": "Use a guided form for Sales Qualification to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 0, "techDown": 7, "aliases": "Customer enquiry"}, {"id": "p02", "lane": "L2C", "name": "Bid Management", "owner": "Bid Management team", "up": ["p01"], "down": ["p03"], "pain": "The bid team asks for information that Sales has already confirmed.", "change": "Reuse the qualification notes and check only missing or outdated details.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 45 minutes", "ref": 45, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Check whether to pursue an opportunity", "action": "Stop repeat", "tech": "Use a guided form for Bid Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Opportunity qualification"}, {"id": "p03", "lane": "L2C", "name": "RFP – Request for Proposal", "owner": "RFP – Request for Proposal team", "up": ["p02"], "down": ["p04"], "pain": "Several people send the customer separate questions about the same tender.", "change": "Give one bid owner the questions and send the customer one consolidated request.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 60 minutes", "ref": 60, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Gather requirements for a bid", "action": "Merge handoff", "tech": "Use a guided form for RFP – Request for Proposal to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Requirements capture RFP Bid Process request for proposal response"}, {"id": "p04", "lane": "L2C", "name": "Lead to Quote", "owner": "Lead to Quote team", "up": ["p03"], "down": ["p05"], "pain": "The quote has to be revised because nobody checked whether the service was available at the site.", "change": "Check site availability when the enquiry arrives, before preparing the quote.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 90 minutes", "ref": 90, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Check feasibility before quoting", "action": "Move earlier", "tech": "Use a guided form for Lead to Quote to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Feasibility review"}, {"id": "p05", "lane": "L2C", "name": "Managed Solutions", "owner": "Managed Solutions team", "up": ["p04"], "down": ["p06"], "pain": "The proposal goes back for revision because support hours and responsibilities are unclear.", "change": "Add support hours and responsibilities to the proposal checklist.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 120 minutes", "ref": 120, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Prepare the service proposal", "action": "Enhance", "tech": "Use a guided form for Managed Solutions to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Proposal preparation"}, {"id": "p06", "lane": "L2C", "name": "Contract Management", "owner": "Contract Management team", "up": ["p05"], "down": ["p07"], "pain": "Teams repeat a contract review because they cannot find the previous decision.", "change": "Link the approved terms to the request and review any changes or exceptions.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 40 minutes", "ref": 40, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Check the contract terms", "action": "Stop repeat", "tech": "Use a guided form for Contract Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Contract review"}, {"id": "p07", "lane": "L2C", "name": "CSR – Complex Service Request", "owner": "CSR – Complex Service Request team", "up": ["p06"], "down": ["p08"], "pain": "The requester receives separate emails asking for the site, scope and delivery date.", "change": "Ask for all missing CSR details in one message before passing the request to the design team.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 30 minutes", "ref": 30, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Validate and assign a complex service request", "action": "Merge handoff", "tech": "Use a guided form for CSR – Complex Service Request to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service request CSR Complex Service Request Service Request Management SRM"}, {"id": "p08", "lane": "L2C", "name": "Service Design", "owner": "Service Design team", "up": ["p07"], "down": ["p09"], "pain": "Support requirements emerge after the service design has been drafted.", "change": "Confirm support hours and escalation contacts at the first design discussion.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 45 minutes", "ref": 45, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Confirm the service requirements", "action": "Move earlier", "tech": "Use a guided form for Service Design to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service design"}, {"id": "p09", "lane": "L2C", "name": "Solution Design", "owner": "Solution Design team", "up": ["p08"], "down": ["p10"], "pain": "Designers receive incomplete site details and need to contact the requester again.", "change": "Check the site details and required service against a short list before assigning the design.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 60 minutes", "ref": 60, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Prepare the technical design", "action": "Enhance", "tech": "Use a guided form for Solution Design to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Technical design Solution Design Technical Design TDA"}, {"id": "p10", "lane": "L2C", "name": "Access Costing", "owner": "Access Costing team", "up": ["p09"], "down": ["p11"], "pain": "The team requests a new supplier quote even when a current one covers the same site and service.", "change": "Check whether the existing quote is still valid and covers the requested scope before asking again.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 90 minutes", "ref": 90, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Review supplier quotations", "action": "Stop repeat", "tech": "Use a guided form for Access Costing to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Supplier quotation"}, {"id": "p11", "lane": "L2C", "name": "Pricing", "owner": "Pricing team", "up": ["p10"], "down": ["p12"], "pain": "Several reviewers raise the same cost questions with the supplier.", "change": "Have the pricing owner combine the questions and request one response.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 120 minutes", "ref": 120, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Complete the commercial review", "action": "Merge handoff", "tech": "Use a guided form for Pricing to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Commercial review"}, {"id": "p12", "lane": "L2C", "name": "Quote to Order", "owner": "Quote to Order team", "up": ["p11"], "down": ["p13"], "pain": "The order comes back because the approved quote has a different site address.", "change": "Confirm the site address and quote reference before creating the order.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 40 minutes", "ref": 40, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Turn an accepted quote into an order", "action": "Move earlier", "tech": "Use a guided form for Quote to Order to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Order entry"}, {"id": "p13", "lane": "L2C", "name": "Project Management", "owner": "Project Management team", "up": ["p12"], "down": ["p14"], "pain": "The project starts without a clear date or owner for a key delivery task.", "change": "Agree an owner and due date for each dependency at the project kick-off.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 30 minutes", "ref": 30, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Plan the delivery", "action": "Enhance", "tech": "Use a guided form for Project Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Delivery planning"}, {"id": "p14", "lane": "L2C", "name": "Order Management", "owner": "Order Management team", "up": ["p13"], "down": ["p15"], "pain": "Different people contact the same supplier for the same order update.", "change": "Check the latest confirmed status before chasing the supplier again.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 45 minutes", "ref": 45, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Check supplier order status", "action": "Stop repeat", "tech": "Use a guided form for Order Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Supplier coordination"}, {"id": "p15", "lane": "L2C", "name": "Network Build", "owner": "Network Build team", "up": ["p14"], "down": ["p16"], "pain": "The installation team receives several versions of the site instructions.", "change": "Use one agreed installation brief and have the site lead collect any outstanding questions.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 60 minutes", "ref": 60, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Coordinate installation work", "action": "Merge handoff", "tech": "Use a guided form for Network Build to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Implementation"}, {"id": "p16", "lane": "L2C", "name": "Configuration Management", "owner": "Configuration Management team", "up": ["p15"], "down": ["p17"], "pain": "A missing device reference delays the scheduled work.", "change": "Check the device reference and site record when the change is scheduled.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 90 minutes", "ref": 90, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Prepare the configuration", "action": "Move earlier", "tech": "Use a guided form for Configuration Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Configuration Configuration Implementation"}, {"id": "p17", "lane": "L2C", "name": "Testing and Service Acceptance", "owner": "Testing and Service Acceptance team", "up": ["p16"], "down": ["p18"], "pain": "The team has to repeat a test because the first result is missing from the handover.", "change": "Record each required test, result and evidence link in the acceptance checklist.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 120 minutes", "ref": 120, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Record the service test results", "action": "Enhance", "tech": "Use a guided form for Testing and Service Acceptance to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service testing"}, {"id": "p18", "lane": "L2C", "name": "Service Introduction", "owner": "Service Introduction team", "up": ["p17"], "down": ["p19"], "pain": "Operations asks for evidence that the acceptance team has already collected.", "change": "Link the accepted test results to the readiness review and confirm any outstanding checks.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 40 minutes", "ref": 40, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Review readiness for live service", "action": "Stop repeat", "tech": "Use a guided form for Service Introduction to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service acceptance"}, {"id": "p19", "lane": "Shared", "name": "Inventory Management (L2C)", "owner": "Inventory Management (L2C) team", "up": ["p18"], "down": ["p20"], "pain": "Several teams ask the delivery lead for the same asset and site identifiers.", "change": "Collect the asset and site identifiers together in a single handover record.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 30 minutes", "ref": 30, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Register delivered assets", "action": "Merge handoff", "tech": "Use a guided form for Inventory Management (L2C) to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Asset registration Lead to Cash L2C asset inventory"}, {"id": "p20", "lane": "Shared", "name": "Handover to Maintenance (HOTM)", "owner": "Handover to Maintenance (HOTM) team", "up": ["p19"], "down": ["p21"], "pain": "A missing service identifier is discovered after the handover meeting.", "change": "Check the service identifier against the inventory before the handover meeting.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 45 minutes", "ref": 45, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Check the service inventory before handover", "action": "Move earlier", "tech": "Use a guided form for Handover to Maintenance (HOTM) to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service inventory Handover to Maintenance HOTM"}, {"id": "p21", "lane": "Shared", "name": "Customer Solutions Delivery", "owner": "Customer Solutions Delivery team", "up": ["p20"], "down": ["p22"], "pain": "Billing has to ask the delivery team when the service went live.", "change": "Include the service identifier and agreed start date in the delivery confirmation.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 60 minutes", "ref": 60, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Confirm the delivery details for billing", "action": "Enhance", "tech": "Use a guided form for Customer Solutions Delivery to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Billing preparation"}, {"id": "p22", "lane": "Shared", "name": "Billing", "owner": "Billing team", "up": ["p21"], "down": ["p23"], "pain": "The billing team asks for dates that were already confirmed at handover.", "change": "Use the approved start date from the handover and investigate any discrepancies.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 90 minutes", "ref": 90, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Validate the first bill", "action": "Stop repeat", "tech": "Use a guided form for Billing to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Billing validation"}, {"id": "p23", "lane": "Shared", "name": "Customer Invoicing", "owner": "Customer Invoicing team", "up": ["p22"], "down": ["p24"], "pain": "Different teams send separate corrections for the same invoice.", "change": "Give the invoice owner one list of corrections before the invoice goes out.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 120 minutes", "ref": 120, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Prepare a customer invoice", "action": "Merge handoff", "tech": "Use a guided form for Customer Invoicing to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Invoice generation"}, {"id": "p24", "lane": "Shared", "name": "Early Life Support (ELF)", "owner": "Early Life Support (ELF) team", "up": ["p23"], "down": ["p25"], "pain": "A customer has to chase several people to understand the start date on their first bill.", "change": "Share the billing start date and a named contact in the welcome information.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 40 minutes", "ref": 40, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Handle questions about the first invoice", "action": "Move earlier", "tech": "Use a guided form for Early Life Support (ELF) to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Invoice queries Early Life Support ELF"}, {"id": "p25", "lane": "T2R", "name": "Service Desk", "owner": "Service Desk team", "up": ["p24"], "down": ["p26"], "pain": "The customer is called back because the affected service or site was missing from the ticket.", "change": "Capture the service, site, symptoms and customer impact during the first contact.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 30 minutes", "ref": 30, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Log the customer’s fault", "action": "Enhance", "tech": "Use a guided form for Service Desk to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service desk"}, {"id": "p26", "lane": "T2R", "name": "Incident Management", "owner": "Incident Management team", "up": ["p25"], "down": ["p27"], "pain": "The customer describes a fault to the Service Desk. The next team asks the same questions again.", "change": "Record the symptoms, impact and completed checks in the incident ticket so the next team can pick up where the Service Desk left off.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 45 minutes", "ref": 45, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Log an incident and pass it to the right team", "action": "Stop repeat", "tech": "Use a guided form for Incident Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Incident intake Incident Management incident intake trouble ticket IM"}, {"id": "p27", "lane": "T2R", "name": "NOC Triage", "owner": "NOC Triage team", "up": ["p26"], "down": ["p28"], "pain": "The network team receives separate updates about the same fault and has to piece them together.", "change": "Put the relevant alerts, test results and open questions into one handover for the resolver.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 60 minutes", "ref": 60, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Review the first network checks", "action": "Merge handoff", "tech": "Use a guided form for NOC Triage to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Initial diagnosis Network Operations Centre NOC triage initial diagnosis"}, {"id": "p28", "lane": "T2R", "name": "Technical Resolution", "owner": "Technical Resolution team", "up": ["p27"], "down": ["p29"], "pain": "A specialist receives a fault without the test results needed to start work.", "change": "Attach the first diagnostic results when assigning the fault to a specialist.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 90 minutes", "ref": 90, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Investigate and resolve a fault", "action": "Move earlier", "tech": "Use a guided form for Technical Resolution to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Technical resolution"}, {"id": "p29", "lane": "T2R", "name": "Problem Management", "owner": "Problem Management team", "up": ["p28"], "down": ["p30"], "pain": "The team spends time finding related incidents every time the fault returns.", "change": "Link repeat incidents to one problem record and record the next investigation step.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 120 minutes", "ref": 120, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Investigate recurring incidents", "action": "Enhance", "tech": "Use a guided form for Problem Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Problem review Problem Management problem review root cause analysis RCA"}, {"id": "p30", "lane": "T2R", "name": "Change Management", "owner": "Change Management team", "up": ["p29"], "down": ["p31"], "pain": "The reviewer asks for information already included in the approved change record.", "change": "Use the existing risk and test evidence and confirm what has changed since approval.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 40 minutes", "ref": 40, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Assess a planned change", "action": "Stop repeat", "tech": "Use a guided form for Change Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Change assessment Change Enablement change assessment RFC"}, {"id": "p31", "lane": "Shared", "name": "Release Management", "owner": "Release Management team", "up": ["p30"], "down": ["p32"], "pain": "Different teams send conflicting lists of services affected by a release.", "change": "Agree one list of affected services and nominate one person to maintain it.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 30 minutes", "ref": 30, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Plan a release", "action": "Merge handoff", "tech": "Use a guided form for Release Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Release planning"}, {"id": "p32", "lane": "Shared", "name": "Inventory Management (T2R)", "owner": "Inventory Management (T2R) team", "up": ["p31"], "down": ["p33"], "pain": "The maintenance team discovers an outdated device record as work is about to start.", "change": "Check the device list against the service inventory when planning the maintenance window.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 45 minutes", "ref": 45, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Confirm the assets in a maintenance window", "action": "Move earlier", "tech": "Use a guided form for Inventory Management (T2R) to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Maintenance planning Trouble to Resolve T2R service inventory"}, {"id": "p33", "lane": "Shared", "name": "Patch Management", "owner": "Patch Management team", "up": ["p32"], "down": ["p34"], "pain": "The team has to stop when the approved device list and current inventory differ.", "change": "Use a readiness checklist to confirm the approved devices, versions and test evidence.", "step": "Missing details at handover", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 60 minutes", "ref": 60, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Confirm readiness for patching", "action": "Enhance", "tech": "Use a guided form for Patch Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Patch execution Patch Planning and Execution"}, {"id": "p34", "lane": "Shared", "name": "T&T – Transition & Transformation", "owner": "T&T – Transition & Transformation team", "up": ["p33"], "down": ["p35"], "pain": "The transition team asks for service results that Operations has already reviewed.", "change": "Use the existing service review and follow up only on unresolved issues.", "step": "Repeated checks", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 90 minutes", "ref": 90, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Review the service after transition", "action": "Stop repeat", "tech": "Use a guided form for T&T to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service review Transition and Transformation T&T"}, {"id": "p35", "lane": "Shared", "name": "Cease Management", "owner": "Cease Management team", "up": ["p34"], "down": ["p36"], "pain": "Several teams contact the customer separately to confirm the same disconnection date.", "change": "Have one owner confirm the service and agreed end date with the customer and share them with the teams involved.", "step": "Multiple requests for the same information", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 120 minutes", "ref": 120, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 5, "handoff": 1, "assumed": true, "target": "Close a service request for disconnection", "action": "Merge handoff", "tech": "Use a guided form for Cease Management to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 7, "aliases": "Service retirement Cease Management service retirement disconnection"}, {"id": "p36", "lane": "Shared", "name": "PMO – Project Management Office", "owner": "PMO – Project Management Office team", "up": ["p35"], "down": [], "pain": "The project team has to reopen closed tasks to collect missing delivery records.", "change": "Check each delivery record at the milestone review so it is ready for project closure.", "step": "Late checks and rework", "guard": "Retain mandatory approvals, independent checks, security and escalation requirements.", "source": "Synthetic demonstration only", "baseline": "Fictional activity baseline: 40 minutes", "ref": 40, "vol": 12000, "gross": 12, "added": 4, "upmin": 3, "downmin": 0, "handoff": 1, "assumed": true, "target": "Reconcile outstanding items at project closure", "action": "Move earlier", "tech": "Use a guided form for PMO – Project Management Office to reuse verified information and flag missing details for review.", "techGross": 20, "techAdded": 3, "techUp": 4, "techDown": 0, "aliases": "Final reconciliation Project Management Office PMO"}],REGISTER=[],FILES=[];const byId=Object.fromEntries(DATA.map(d=>[d.id,d]));const $=id=>document.getElementById(id);const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const fmt=(n,d=1)=>Number(n).toLocaleString('en-GB',{maximumFractionDigits:d});let selected='p26',mode='Enhance',track='small',drafts={},saved=[];const key=(id=selected,t=track)=>t+':'+id;const modes=['Enhance','Stop repeat','Merge handoff','Move earlier'];const fields=['base','gross','added','up','down','handoff','vol','wait','eligible','adopt'];const n=id=>Number($(id).value)||0;const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));const names=ids=>ids.length?ids.map(i=>byId[i].name).join(' • '):'No internal process modelled';
function splitTotal(ids,total){let result={};let n=ids.length;if(!n)return result;let t=Math.round(total*10),sign=t<0?-1:1;t=Math.abs(t);ids.forEach((id,i)=>result[id]=sign*(Math.floor(t/n)+(i<t%n?1:0))/10);return result}
function defaults(d,t=track){let tech=t==='tech',u=tech?d.techUp:d.upmin,v=tech?d.techDown:d.downmin;return {base:d.ref??30,gross:tech?d.techGross:d.gross,added:tech?d.techAdded:d.added,up:d.up.length?u:0,down:d.down.length?v:0,edgeUp:splitTotal(d.up,u),edgeDown:splitTotal(d.down,v),handoff:d.handoff,vol:d.vol,wait:0,eligible:10,adopt:80,custom:tech?d.tech:d.change,mode:tech?'Enhance':d.action}}
function readEdges(side){let res={};document.querySelectorAll(`[data-impact="${side}"]`).forEach(e=>res[e.dataset.target]=Number(e.value)||0);return res}
function sum(obj){return Object.values(obj).reduce((a,b)=>a+b,0)}
function snapshot(){let u=readEdges('up'),d=readEdges('down');return {...Object.fromEntries(fields.map(k=>[k,n(k)])),up:sum(u),down:sum(d),edgeUp:u,edgeDown:d,custom:$('custom').value,mode,track}}
function edgeEditor(state){let d=byId[selected];$('edgeInputs').innerHTML=['up','down'].map(side=>{let values=state[side==='up'?'edgeUp':'edgeDown']||splitTotal(d[side],state[side]||0);return `<div class="edgegroup"><h4>${side==='up'?'Sending work to you':'Receiving your work'}</h4>${d[side].length?d[side].map(id=>`<div class="edgerow"><label for="edge-${side}-${id}">${esc(byId[id].name)}</label><input id="edge-${side}-${id}" data-impact="${side}" data-target="${id}" type="number" step="0.1" value="${Number(values[id])||0}" aria-label="${esc(byId[id].name)} ${side} minutes"></div>`).join(''):'<div class="edgerow"><small>No connected process on this side.</small></div>'}<div class="total" id="sum-${side}"></div></div>`}).join('');$('edgeInputs').querySelectorAll('input').forEach(e=>e.addEventListener('input',update))}
const PEERS={},PEER_IDEAS={};
function peerPanel(d){return `<div class="peerPanel"><b>Workshop prompt</b><p>Test this fictional example on a small sample; enter your own non-confidential assumptions and retain all mandatory controls.</p></div>`}
function peerDirectory(){return "<p>Internal source evidence is not included in this public demonstration.</p>"}
function params(){return {fh:Math.max(1,n('fh')),rate:Math.max(0,n('rate')),rel:clamp(n('rel'),0,100)/100,months:clamp(n('months'),0,12),demo:Math.max(0,n('demo'))}}
function calcState(s){let base=Math.max(0,s.base),gross=clamp(s.gross,0,base),added=Math.max(0,s.added),own=gross-added,up=sum(s.edgeUp||{}),down=sum(s.edgeDown||{}),total=own+up+down,v=Math.max(0,s.vol)||params().demo,cases=v*clamp(s.eligible,0,100)/100*clamp(s.adopt,0,100)/100,known=v>0;return {...s,base,gross,added,own,up,down,total,cases,known,volumeUsed:v,demoUsed:!s.vol&&v>0,after:base-own,hours:known?cases*total/60:null,hands:known?cases*s.handoff:null,wait:Math.max(0,s.wait)}}
function calc(){return calcState(snapshot())}
function financial(hours,p=params()){if(hours===null)return {fte:null,tlr:null,tlc:null,annual:null};let fte=hours/p.fh,tlr=Math.max(0,fte)*p.rel,annual=tlr*p.rate;return {fte,tlr,tlc:annual*p.months/12,annual}}
const mfmt=(v,d=2)=>v===null?'—':fmt(v,d),gbp=v=>v===null?'—':'£'+fmt(v,0);
function metricHTML(a){return a.map(x=>`<div class="metric"><small>${x[0]}</small><strong>${x[1]}</strong><small>${x[2]||''}</small></div>`).join('')}
function opportunityState(id,t){return id===selected&&t===track?snapshot():drafts[key(id,t)]||defaults(byId[id],t)}
function csv(v){let s=String(v??'');if(/^[=+@-]/.test(s)&&!/^[-+]?\d+(\.\d+)?$/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
const WIDER={"p01": {"scope": "Sales Qualification", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p02": {"scope": "Bid Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p03": {"scope": "RFP – Request for Proposal", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p04": {"scope": "Lead to Quote", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p05": {"scope": "Managed Solutions", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p06": {"scope": "Contract Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p07": {"scope": "CSR – Complex Service Request", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p08": {"scope": "Service Design", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p09": {"scope": "Solution Design", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p10": {"scope": "Access Costing", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p11": {"scope": "Pricing", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p12": {"scope": "Quote to Order", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p13": {"scope": "Project Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p14": {"scope": "Order Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p15": {"scope": "Network Build", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p16": {"scope": "Configuration Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p17": {"scope": "Testing and Service Acceptance", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p18": {"scope": "Service Introduction", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p19": {"scope": "Inventory Management (L2C)", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p20": {"scope": "Handover to Maintenance (HOTM)", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p21": {"scope": "Customer Solutions Delivery", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p22": {"scope": "Billing", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p23": {"scope": "Customer Invoicing", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p24": {"scope": "Early Life Support (ELF)", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p25": {"scope": "Service Desk", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p26": {"scope": "Incident Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p27": {"scope": "NOC Triage", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p28": {"scope": "Technical Resolution", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p29": {"scope": "Problem Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p30": {"scope": "Change Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p31": {"scope": "Release Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p32": {"scope": "Inventory Management (T2R)", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p33": {"scope": "Patch Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p34": {"scope": "T&T – Transition & Transformation", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p35": {"scope": "Cease Management", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}, "p36": {"scope": "PMO – Project Management Office", "ideas": ["Remove redundant requests for information.", "Use a common handover checklist.", "Review exceptions instead of repeating routine checks."], "evidence": "Synthetic example only", "base": null, "journey": null, "journeyName": "Illustrative service journey", "baselineNote": "Enter fictional comparable handling-time assumptions.", "benchmark": null}},AUDIT=[];
const widerDrafts={};let widerCurrent=null;
function widerDefaults(id){const w=WIDER[id];return {base:w.base??'',journey:w.journey??'',target:15,vol:'',eligible:100,adopt:80,extra:0}}
function widerState(){return widerDrafts[selected]||(widerDrafts[selected]=widerDefaults(selected))}
function widerInput(id,label,value,hint='',max=null){return `<div class="field"><label for="w-${id}">${label}</label><input id="w-${id}" type="number" min="0" ${max===null?'':`max="${max}"`} step="any" value="${esc(String(value))}"><small>${hint}</small></div>`}
function updateWider(){if(widerCurrent!==selected)return;const w=WIDER[selected],v=widerState();const b=Number(v.base),j=Number(v.journey),r=clamp(Number(v.target)||0,0,100)/100,extra=Math.max(0,Number(v.extra)||0),elig=clamp(Number(v.eligible)||0,0,100)/100,ad=clamp(Number(v.adopt)||0,0,100)/100;const ok=v.base!==''&&v.journey!==''&&b>=0&&j>0&&b<=j;const share=ok?100*b/j:null,net=ok?b*r-extra:null,impact=ok?100*net/j:null,weighted=ok?impact*elig*ad:null;const pp=x=>x===null?'—':fmt(x,1)+'%';let src=(w.base!==null&&w.journey!==null&&Number(v.base)===w.base&&Number(v.journey)===w.journey)?'Source-referenced scope': 'Your own assumptions';$('widerResult').innerHTML=metricHTML([['Process share of journey',pp(share),src],['Net time saved',net===null?'—':fmt(net,1)+' min','per eligible, adopted case'],['Journey effort reduction',pp(impact),'per eligible, adopted case'],['Average journey impact',pp(weighted),'across all cases after coverage × adoption']])+(ok?`<div class="widerchart" aria-label="Process share of whole journey"><span style="width:${share}%;background:#5514b4"></span><span style="width:${100-share}%;background:#ddd4ee"></span></div><p class="note">The purple bar shows this process’s share of handling time across the journey.</p>`:`<p class="guard">${b>j&&j>0?'Process minutes cannot exceed whole journey minutes.':'Enter both comparable handling-time baselines to calculate the percentage.'}</p>`);const vol=Math.max(0,Number(v.vol)||0),hours=ok&&vol>0?net*vol*elig*ad/60:null,f=financial(hours);$('widerFinance').innerHTML=metricHTML([['Annual net hours',mfmt(hours,0),'steady-state model'],['FTE capacity',mfmt(f.fte),'productive hours'],['Potential TLR',mfmt(f.tlr),'release conversion'],['FY TLC',gbp(f.tlc),'in-year'],['Annualised TLC',gbp(f.annual),'full-year run-rate']])}
const exportCSV=()=>{let ss=saved.length?saved:[{...calc(),id:selected}];let head=['Function','Route','Exact activity','Action','Proposal','Baseline min','Own avoided min','Additional own min','Net own min','Upstream net min','Upstream per-process detail','Downstream net min','Downstream per-process detail','Total net min','Annual volume','Eligible %','Adoption %','Affected annual cases','Annual net hours','Handoffs per affected case','Annual handoffs','Critical-path wait min','Evidence','Control','Annual FTE capacity','Potential TLR','FY TLC GBP','Annualised TLC GBP','Productive hours','Annual rate GBP','Release fraction','FY months','Volume used','Demo volume used'];let rows=ss.map(s=>{let f=s.fin||financial(s.hours),p=s.assumptions||params();return [byId[s.id].name,(s.track||track),byId[s.id].target,s.mode,s.custom,s.base,s.gross,s.added,s.own,s.up,Object.entries(s.edgeUp||{}).map(([id,v])=>byId[id].name+': '+v).join('; '),s.down,Object.entries(s.edgeDown||{}).map(([id,v])=>byId[id].name+': '+v).join('; '),s.total,s.vol,s.eligible,s.adopt,s.known?s.cases:'',s.hours,s.handoff,s.hands,s.wait,byId[s.id].source,byId[s.id].guard,f.fte,f.tlr,f.tlc,f.annual,p.fh,p.rate,p.rel,p.months,s.volumeUsed,s.demoUsed]});let url=URL.createObjectURL(new Blob(['\ufeff'+[head,...rows].map(r=>r.map(csv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='one-small-change-demo-scenarios.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
function evidence(){let q=$('search').value.toLowerCase();$('evidence').innerHTML=REGISTER.slice(1).filter(r=>r[0]&&r.join(' ').toLowerCase().includes(q)).map(r=>`<tr><td><b>${esc(r[0])}</b><br>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[10])}</td><td>${esc(r[11])}</td></tr>`).join('')||'<tr><td colspan="4">No matching entries</td></tr>'}
const studioFmt=v=>(v>0?'+':'')+fmt(v)+' min';
const studioColors={neutral:['#f0e8fa','#b49bd6','#392057'],changed:['#5716b8','#471098','#fff'],saving:['#e3f5ed','#69ae95','#125e48'],cost:['#fce8e5','#d98c7c','#8e3426'],ghost:['#f8f2f9','#ba8ab8','#835479']};
function wrapStudio(text,max=24,limit=4){let words=String(text).split(/\s+/),ls=[],l='';for(let w of words){if(l&&l.length+w.length+1>max){ls.push(l);l=w}else l+=(l?' ':'')+w}if(l)ls.push(l);if(ls.length>limit){ls=ls.slice(0,limit);ls[limit-1]=ls[limit-1].slice(0,max-1)+'…'}return ls}
function svgLabel(txt,x,y,max=24,limit=4,fill='#392057',size=11,weight=650){return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="${weight}">${wrapStudio(txt,max,limit).map((l,i)=>`<tspan x="${x}" dy="${i?size+2:0}">${esc(l)}</tspan>`).join('')}</text>`}
function svgNode({x,y,w,h,title,sub='',kind='neutral',id='',tip='',drag=false}){let [bg,stroke,fg]=studioColors[kind];let max=Math.max(12,Math.floor(w/6.9)),ls=wrapStudio(title,max,3),ty=y+(h-(ls.length*13+(sub?13:0)))/2+10;return `<g ${id?`class="map-node" data-studio-node="${esc(id)}" tabindex="0" role="button" aria-label="Explore ${esc(title)}"`:''} ${drag?'data-studio-drag="1"':''}><title>${esc(tip||title+(sub?' · '+sub:''))}</title><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bg}" stroke="${stroke}" stroke-width="1.3" ${kind==='ghost'?'stroke-dasharray="5 3"':''}/>${svgLabel(title,x+w/2,ty,max,3,fg,11)}${sub?svgLabel(sub,x+w/2,y+h-9,Math.floor(w/6.15),1,fg,10,500):''}</g>`}
function svgDefs(id){return `<defs><marker id="${id}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#88729f"/></marker></defs>`}
function svgPath(d,id,stroke='#88729f',dash=false){return `<path d="${d}" stroke="${stroke}" stroke-width="1.4" fill="none" ${dash?'stroke-dasharray="5 4"':''} marker-end="url(#${id}-arrow)"/>`}
function studioGraph(c,future){const d=byId[selected],id=future?'future':'current',up=d.up,down=d.down,rows=Math.max(up.length,down.length,1),H=Math.max(350,rows*65+50),W=580,mid=H/2,boxH=58,ux=8,uw=155,cx=196,cw=188,dx=417,dw=155;let content='',links='',nodes='';const lane=(x,w,title,fill)=>`<rect x="${x}" y="0" width="${w}" height="${H}" rx="8" fill="${fill}"/><text x="${x+w/2}" y="18" text-anchor="middle" fill="#60487a" font-size="10" font-weight="750">${title}</text>`;content+=lane(0,171,'INPUTS','#f5f0fa')+lane(179,222,'SELECTED PROCESS','#f9f3fc')+lane(409,171,'OUTPUTS','#f1f8f6');
let focusY=mid-97,repeatY=mid+17;const chosen=Boolean(c.custom.trim()),kind=future&&chosen?'changed':'neutral';let actionTitle=d.target,repeatTitle=d.step,repeatSub='Conditional repeat / rework';if(future){if(!chosen){actionTitle=d.target;repeatSub='Describe change to model';}else if(c.mode==='Stop repeat'){repeatTitle='Proposed: avoid redundant repeat';repeatSub='Mandatory checks retained';}else if(c.mode==='Merge handoff'){actionTitle='Consolidate: '+d.target;repeatTitle='Proposed: consolidate repeat';repeatSub='Formal sign-offs retained';}else if(c.mode==='Move earlier'){actionTitle='Earlier check: '+d.target;repeatTitle='Continue existing process';repeatSub='Later repeat reduced';}else{actionTitle=(c.track==='tech'?'Technology-assisted: ':'Enhanced: ')+d.target;repeatTitle='Reduce: '+d.step;repeatSub='Exceptions may remain';}}
// The connectors show interfaces, not a claimed universal chronological sequence.
const targetY=focusY+47;for(const [side,ids,x,w,values] of [['up',up,ux,uw,c.edgeUp],['down',down,dx,dw,c.edgeDown]]){let isUp=side==='up';if(!ids.length){nodes+=svgLabel('No internal interface modelled',x+w/2,mid,19,3,'#766782',11,500);continue}ids.forEach((k,i)=>{let y=33+i*65+(rows-ids.length)*32.5,v=values[k]||0,sy=y+boxH/2,cl=future?(v>0?'saving':v<0?'cost':'neutral'):'neutral';nodes+=svgNode({x,y,w,h:boxH,title:byId[k].name,sub:future?(v<0?fmt(Math.abs(v))+' min extra':v>0?fmt(v)+' min saved':'No net change'):'',kind:cl,id:k,tip:byId[k].name+(future?' · '+studioFmt(v)+' net saving per affected case':'')});links+=isUp?svgPath(`M${x+w} ${sy} H${180+i%3*3} V${targetY} H${cx}`,id,'#88729f',true):svgPath(`M${cx+cw} ${future&&chosen&&c.mode==='Move earlier'?repeatY+39:targetY} H${400-i%3*3} V${sy} H${x}`,id,'#88729f',true)})}
let changedTitle=future&&chosen?c.mode+' · '+(c.track==='tech'?'Technology':'Ways of working'):d.name;nodes+=svgLabel(changedTitle,cx+cw/2,focusY-24,26,2,'#5b297e',11,750);nodes+=svgNode({x:cx,y:focusY,w:cw,h:94,title:actionTitle,sub:(future?fmt(c.after):fmt(c.base))+' min · activity reference',kind,id:selected,tip:future?c.custom:d.target,drag:true});let ghost=future&&chosen&&['Stop repeat','Merge handoff'].includes(c.mode);nodes+=svgNode({x:cx,y:repeatY,w:cw,h:78,title:repeatTitle,sub:repeatSub,kind:ghost?'ghost':future&&chosen&&c.mode!=='Move earlier'?'changed':'neutral',tip:d.step,drag:true});if(!ghost)links+=svgPath(`M${cx+cw/2} ${focusY+94} V${repeatY}`,id,'#88729f',true);if(!ghost&&!(future&&chosen&&c.mode==='Move earlier'))links+=svgPath(`M${cx+cw} ${repeatY+39} H${cx+cw+9} V${focusY+64} H${cx+cw}`,id,'#88729f',true);nodes+=svgLabel(future?'Controls retained':'Repeat path is conditional',cx+cw/2,repeatY+96,27,2,'#776481',10,500);return `<svg role="group" aria-label="${future?'Proposed':'Current'} process interface map for ${esc(d.name)}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${svgDefs(id)}${content}${links}${nodes}</svg>`}
function fullStudioGraph(c){
  const id='journey-map',d=byId[selected],cols=6,pitch=186,row=82,w=162,h=56;
  const W=pitch*cols,H=row*Math.ceil(processIds.length/cols),coords={};
  let nodes='',edges='';
  processIds.forEach((key,index)=>{
    const x=12+index%cols*pitch,y=13+Math.floor(index/cols)*row;
    coords[key]={x,y,w,h};
    const net=(c.edgeUp[key]||0)+(c.edgeDown[key]||0);
    const linked=d.up.includes(key)||d.down.includes(key);
    const kind=key===selected?'changed':linked&&net>0?'saving':linked&&net<0?'cost':'neutral';
    nodes+=svgNode({x,y,w,h,title:byId[key].name,kind,id:key});
  });
  // Route arrows through the space between tiles so the names remain readable.
  const a=coords[selected];
  for(const [keys,incoming] of [[d.up,true],[d.down,false]]){
    for(const key of keys){
      const b=coords[key];if(!b)continue;
      const start=incoming?b:a,end=incoming?a:b,offset=incoming?-4:4;
      let path;
      if(start.x===end.x){
        const side=start.x+(incoming?0:w),gap=side+(incoming?-10:10);
        path=`M${side} ${start.y+h/2} H${gap} V${end.y+h/2} H${side}`;
      }else{
        const x1=start.x+w/2+offset,x2=end.x+w/2+offset;
        const y1=start.y+(incoming?h:0),y2=end.y+(incoming?h:0);
        const gap1=y1+(incoming?9:-9),gap2=y2+(incoming?9:-9);
        const xgap=a.x+(b.x>a.x?w+12: -12)+offset;
        path=start.y===end.y?`M${x1} ${y1} V${gap1} H${x2} V${y2}`:
          `M${x1} ${y1} V${gap1} H${xgap} V${gap2} H${x2} V${y2}`;
      }
      edges+=svgPath(path,id,incoming?'#8d60bf':'#12826e',incoming);
    }
  }
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-label="All processes and their connections to ${esc(d.name)}">${svgDefs(id)}${edges}${nodes}</svg>`;
}
const storageKey="one-small-change-public-demo-v1";
function initReferences(){}

/* Section navigation. Only the selected view is exposed, including to assistive technology. */
const all=(query,root=document)=>Array.from(root.querySelectorAll(query));
const icon=name=>`<svg aria-hidden="true" class="icon"><use href="#ic-${name}"/></svg>`;
const pages={
  studio:['Explore a process','Choose a process to see what one change could save.','See connections'],
  journey:['See who’s connected','Choose a process to see its connections.','Choose a route'],
  strategy:['Choose a route','Pick how you want to improve the same activity.','Shape your change'],
  workshop:['Shape your change','Choose one action and describe what your team will do differently.','Estimate time'],
  assumptions:['Estimate the time saved','Adjust the figures to see how much work could change.','Run scenario'],
  liveImpact:['Review the impact','Check the estimate across your team and the teams around you.','Save idea'],
  savedScenarios:['Saved ideas','Compare your estimates, reopen an idea or export a copy.'],
  widerPanel:['Wider opportunities','Explore a separate change across the whole process.'],
  evidencePanel:['Evidence & method',OFFLINE?'Check the calculations, source material and industry examples.':'See how the lab estimates time and financial impact.']
};
const steps=Object.keys(pages).slice(0,6),visited=new Set(),tabs={},links=all('nav a');
let current='studio',lastStep='studio',toastTimer,stored=true;
const isSmall=matchMedia('(max-width:900px)');
const valid=id=>Object.hasOwn(pages,id);
const tabButtons=all('[data-tabs] button');
function selectTab(group,value){
  const controls=all(`[data-tabs="${group}"] button`);
  if(!controls.some(b=>b.dataset.tab===value))return;
  tabs[group]=value;
  controls.forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===value));
  all(`[data-pane^="${group}:"]`).forEach(p=>p.hidden=p.dataset.pane!==group+':'+value);
  if(group==='connections'&&value==='network')drawNetwork();
  if(group==='explore'||group==='connections')updateServiceFlow();
  if(group==='diagram')renderActivity();
  if(group==='wider')updateWider();
}
function menu(open,restore=false){
  open=!!open&&isSmall.matches;
  document.body.classList.toggle('menu-open',open);
  $('app').inert=open;
  $('shade').hidden=!open;
  $('openMenu').setAttribute('aria-expanded',open);
  if(open){hideToast();document.querySelector('#sidebar [aria-current]')?.focus()}
  else if(restore)$('openMenu').focus();
}
function navigate(id,record=true,focus=true){
  if(!valid(id))id='studio';
  if($('guide').open)$('guide').close();
  hideToast();menu(false);
  if(current!==id)previewAction=null;
  current=id;
  if(record&&location.hash!=='#'+id){
    // Local file viewers can restrict history updates. The in-page controls still work.
    try{history.pushState(null,'','#'+id)}catch{}
  }
  let i=steps.indexOf(id),resource=i<0;
  if(!resource){visited.add(id);lastStep=id}
  all('.page').forEach(p=>p.hidden=p.id!==id);
  links.forEach(a=>{
    let key=a.hash.slice(1),active=key===id,num=a.querySelector('.number');
    a.classList.toggle('visited',!active&&visited.has(key));
    if(active)a.setAttribute('aria-current',resource?'page':'step');
    else a.removeAttribute('aria-current');
    if(num)num.innerHTML=a.classList.contains('visited')?icon('check'):steps.indexOf(key)+1;
  });
  $('position').textContent=resource?'Resources':`Step ${i+1} of ${steps.length}`;
  $('progress').innerHTML=resource?'':steps.map((k,j)=>`<i class="${j<=i?'filled':''}"></i>`).join('');
  $('picker').hidden=resource&&id!=='widerPanel';
  $('title').textContent=pages[id][0];
  $('hint').textContent=pages[id][1];
  $('back').hidden=i===0||resource;
  $('stepNote').textContent=i===0?'Follow the steps or jump to any section.':id==='liveImpact'?'Saved ideas are shared with everyone online.':'';
  if($('stepNote').textContent)$('stepNote').prepend(document.createRange().createContextualFragment(icon('info')));
  $('nextText').innerHTML=resource?'Return to scenario':i<4?`Next <span>${pages[id][2]}</span>`:pages[id][2];
  $('next').setAttribute('aria-label',resource?'Return to scenario':i<4?'Next, '+pages[id][2]:pages[id][2]);
  $('save').hidden=resource||id==='liveImpact';
  document.title=pages[id][0]+' · One Small Change Lab';
  if(id==='widerPanel')drawWider();
  if(id==='savedScenarios')refreshIdeas();
  if(id==='journey'&&tabs.connections==='network')drawNetwork();
  updateServiceFlow();
  if(id==='journey'&&tabs.connections==='all')drawMap();
  if(focus)$('title').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function hideToast(){clearTimeout(toastTimer);$('toast').hidden=true}
function toast(message,showSaved=false){
  hideToast();$('openSaved').hidden=!showSaved;$('toast').hidden=false;
  $('message').textContent=message;
  toastTimer=setTimeout(hideToast,4500);
}
function guideToChange(){
  navigate('workshop');$('custom').focus();toast('Describe the change before you save it.');
}
$('next').onclick=()=>{
  const i=steps.indexOf(current);
  if(i<0)return navigate(lastStep);
  if(current==='liveImpact')return saveIdea(true);
  if(current==='workshop'&&!$('custom').value.trim()){
    $('custom').focus();toast('Write your change or use the suggested one.');return;
  }
  if(current==='strategy')$('context').open=false;
  if(current==='workshop')selectTab('time','team');
  if(current==='assumptions')selectTab('results','summary');
  navigate(steps[i+1]);
};
$('back').onclick=()=>navigate(steps[steps.indexOf(current)-1]||lastStep);
$('openMenu').onclick=()=>menu(true);
$('closeMenu').onclick=$('shade').onclick=()=>menu(false,true);
isSmall.addEventListener('change',()=>menu(false));
$('help').onclick=()=>{hideToast();$('guide').showModal()};
$('closeGuide').onclick=()=>$('guide').close();
$('guide').onclick=e=>{if(e.target===$('guide')){let b=$('guide').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('guide').close()}};
$('dismiss').onclick=hideToast;
document.addEventListener('keydown',e=>{
  if($('guide').open)return;
  if(e.key==='Escape'){if(document.body.classList.contains('menu-open'))menu(false,true);hideToast()}
  if(e.key==='Tab'&&document.body.classList.contains('menu-open')){
    if(e.shiftKey&&document.activeElement===$('closeMenu')){e.preventDefault();links.at(-1).focus()}
    if(!e.shiftKey&&document.activeElement===links.at(-1)){e.preventDefault();$('closeMenu').focus()}
  }
});
links.forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();navigate(a.hash.slice(1));
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('popstate',()=>navigate(location.hash.slice(1),false));
window.addEventListener('hashchange',()=>{let k=location.hash.slice(1);if(valid(k)&&k!==current)navigate(k,false)});
document.querySelector('.skip').onclick=e=>{e.preventDefault();$('title').focus()};
document.addEventListener('click',e=>{
  let b=e.target.closest('button[data-go],button[data-open]');
  if(!b)return;
  if(b.dataset.go)navigate(b.dataset.go);
  if(b.dataset.open)selectTab(...b.dataset.open.split(':'));
  if(b.id==='enterVolume')$('vol').focus();
  if(['financialLink','evidenceAssumptions'].includes(b.id)){
    $('financeOptions').open=true;
    $('financeOptions').scrollIntoView({block:'nearest'});
    $('fh').focus({preventScroll:true});
  }
});
tabButtons.forEach(b=>{
  const group=b.closest('[data-tabs]').dataset.tabs;
  if(b.getAttribute('aria-pressed')==='true')tabs[group]=b.dataset.tab;
  b.onclick=()=>selectTab(group,b.dataset.tab);
  b.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    let list=all('button',b.parentNode);
    const target=list[(list.indexOf(b)+(e.key==='ArrowRight'?1:-1)+list.length)%list.length];
    e.preventDefault();target.click();target.focus()
  };
});

/* A process, route and action keep their own working values while navigating. */
const otherActions=new Map();
const actionKey=m=>key()+':'+m;
function choose(id){
  if(!byId[id]||id===selected)return;
  drafts[key()]=snapshot();selected=id;
  render();
}
function switchTrack(next){
  if(next===track)return;
  drafts[key()]=snapshot();track=next;
  render();
}
function setState(s){
  fields.forEach(k=>$(k).value=s[k]??0);
  mode=s.mode;$('custom').value=s.custom||'';
  edgeEditor(s);drawModes();update();
}
const actions={
  Enhance:['spark','Improve a check or input. Include the time it takes to do the extra work.'],
  'Stop repeat':['stop','Remove a duplicate check only where the original check still meets requirements.'],
  'Merge handoff':['merge','Combine repeated exchanges under one owner and keep formal approvals.'],
  'Move earlier':['earlier','Move the check to an earlier step. Include the preparation it requires.']
};
function drawModes(){
  all('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  $('modeinfo').textContent=actions[mode][1];
  $('custom').placeholder='Describe what you would change in this activity…';
}
function setMode(m){
  if(m===mode)return;
  const prev=snapshot(),d=byId[selected],original=defaults(d);
  otherActions.set(actionKey(mode),prev);
  let fresh=otherActions.get(actionKey(m))||(m===original.mode?original:
    {...original,mode:m,custom:'',gross:0,added:0,handoff:0,edgeUp:splitTotal(d.up,0),edgeDown:splitTotal(d.down,0)});
  setState({...prev,mode:m,custom:fresh.custom,gross:fresh.gross,added:fresh.added,handoff:fresh.handoff,edgeUp:fresh.edgeUp,edgeDown:fresh.edgeDown});
  if(!fresh.custom)$('custom').focus();
}
$('modes').innerHTML=modes.map(m=>`<button data-mode="${m}">${icon(actions[m][0])}${m}</button>`).join('');
all('#modes button').forEach(b=>{
  b.onclick=()=>setMode(b.dataset.mode);b.ondragover=e=>e.preventDefault();
  b.ondrop=e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')==='activity')b.click()};
});
$('step').ondragstart=e=>e.dataTransfer.setData('text/plain','activity');
$('suggest').onclick=()=>{
  const d=defaults(byId[selected]);setMode(d.mode);
  $('custom').value=d.custom;update();$('custom').focus();
};
$('reset').onclick=()=>{
  if(!confirm('Reset the change and time estimates for this process and route?'))return;
  delete drafts[key()];modes.forEach(m=>otherActions.delete(actionKey(m)));
  setState(defaults(byId[selected]));toast('Scenario reset.');
};
$('smallTrack').onclick=()=>switchTrack('small');
$('techTrack').onclick=()=>switchTrack('tech');
const processIds=DATA.map(d=>d.id).sort((a,b)=>byId[a].name.localeCompare(byId[b].name,'en-GB'));
$('studioProcess').innerHTML=processIds.map(id=>`<option value="${esc(id)}">${esc(byId[id].name)}</option>`).join('');
$('studioProcess').onchange=e=>{$('filterText').value='';choose(e.target.value);drawMap()};
function render(){
  const d=byId[selected];
  $('studioProcess').value=selected;$('processName').textContent=d.name;$('picker').title=d.name;
  $('smallTrack').setAttribute('aria-pressed',track==='small');$('techTrack').setAttribute('aria-pressed',track==='tech');
  $('smallProposal').textContent=d.change;$('techProposal').textContent=d.tech;
  $('tracknote').textContent=track==='small'?'Agree the change with the teams involved and keep the existing controls.':'Check feasibility, security, cost and approval before investing in automation.';
  $('trackLabel').textContent=track==='small'?'Ways of working':'Tools & automation';
  $('target').textContent=d.target;
  $('asCaption').textContent=d.pain.replace('Illustrative example: incomplete','Incomplete');
  $('repeat').textContent=d.step;
  $('basehint').textContent=OFFLINE?(d.assumed?'Replace this example with your measured time.':d.baseline):'Example time for one activity.';
  $('volhint').textContent=OFFLINE?(d.vol?'Journey reference. Check which cases apply.':'Enter your annual case count.'):'Example annual volume.';
  $('warning').textContent=d.guard;
  $('detail').innerHTML=`<p><b>Process owner</b> · ${esc(d.owner)}</p><p>${esc(d.pain)}</p><p><b>Activity</b> · ${esc(d.target)}</p><p><b>Reference</b> · ${esc(d.source)}</p><p>${esc(d.baseline)}</p>${peerPanel(d)}`;
  if(OFFLINE)all('[data-peer-option]').forEach(b=>b.onclick=()=>{
    const [m,idea]=PEER_IDEAS[selected].alternatives[Number(b.dataset.peerOption)];
    setState({...snapshot(),mode:m,custom:idea,gross:0,added:0,handoff:0,wait:0,edgeUp:splitTotal(d.up,0),edgeDown:splitTotal(d.down,0)});
    $('context').open=false;$('custom').focus();
    toast('Alternative loaded. Enter its time estimates in the next step.');
  });
  setState(drafts[key()]||defaults(d));drawMap();
}


/* Maps share the same current process as the selector. */
const signed=v=>(v>0?'+':'')+fmt(v);
function node(id,minutes,side){
  let d=byId[id],active=id===selected;
  let label=minutes===0?'No change':fmt(Math.abs(minutes))+(minutes>0?' min saved':' min added');
  return `<button class="node ${active?'selected':''}" data-node="${id}" aria-pressed="${active}" title="${esc(d.name)}"><strong>${esc(d.name)}</strong><small class="${minutes===undefined||!minutes?'':minutes<0?'neg':'pos'}">${label}</small></button>`;
}
function drawEdges(c){
  let d=byId[selected];
  const col=(title,list)=>`<div class="focuscol"><h3>${title}</h3>${list||'<p class="note">No linked team</p>'}</div>`;
  let arrow='<div class="focusarrow">'+icon('arrow')+'</div>';
  $('edges').innerHTML=col('Upstream',d.up.map(id=>node(id,c.edgeUp[id],'up')).join(''))+arrow+col('Your process',node(selected,c.own,'own'))+arrow+col('Downstream',d.down.map(id=>node(id,c.edgeDown[id],'down')).join(''));
  let count=new Set([...d.up,...d.down]).size;
  $('flowCount').textContent=count+' linked '+(count===1?'process':'processes');
  $('flowNote').textContent='Minutes per affected case. Upstream teams provide inputs. Downstream teams receive the work.';
}
function drawMap(){
  const query=$('filterText').value.trim().toLowerCase();
  const direct=processIds.filter(id=>byId[id].name.toLowerCase().includes(query));
  const exact=direct.filter(id=>byId[id].name.toLowerCase()===query);
  const matches=exact.length?exact:direct.length?direct:processIds.filter(id=>{
    const d=byId[id];
    return [d.aliases,d.owner,d.target].join(' ').toLowerCase().includes(query);
  });
  $('map').innerHTML=matches.length?
    `<div class="mapgrid">${matches.map(id=>`<button type="button" class="node${id===selected?' selected':''}" data-node="${esc(id)}" aria-pressed="${id===selected}"><strong>${esc(byId[id].name)}</strong></button>`).join('')}</div>`:
    '<p class="note">No matching process. Try another name or abbreviation.</p>';
  $('map').scrollTop=0;
}
$('filterText').oninput=drawMap;
function drawDiagram(){
  $('asMap').innerHTML=studioGraph(calc(),false);
  $('futureMap').innerHTML=studioGraph(calc(),true);
}
function drawNetwork(){$('fullNetwork').innerHTML=fullStudioGraph(calc())}
function sizeMap(fit){
  $('fullNetwork').classList.toggle('fit',fit);
  $('fit').disabled=fit;$('zoom').disabled=!fit;
}
$('fit').onclick=()=>sizeMap(true);$('zoom').onclick=()=>sizeMap(false);sizeMap(true);
$('content').addEventListener('click',e=>{
  const b=e.target.closest('[data-node],[data-studio-node]');if(!b)return;
  let id=b.dataset.node||b.dataset.studioNode;
  if(!byId[id])return;
  if(b.closest('#map')){
    choose(id);selectTab('connections','direct');$('title').focus({preventScroll:true});window.scrollTo(0,0);
  }else if(b.closest('#fullNetwork')){
    choose(id);$('networkFocus').focus({preventScroll:true});
  }else if(id===selected){
    if(current==='studio')navigate('workshop');
    else{selectTab('explore','overview');navigate('studio')}
  }else{
    choose(id);
    if(current==='journey')$('edges').querySelector('.selected').focus({preventScroll:true});
    else $('studioProcess').focus({preventScroll:true});
  }
});
$('content').addEventListener('keydown',e=>{
  const g=e.target.closest('[data-studio-node]');
  if(g&&['Enter',' '].includes(e.key)){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
});

/* All views read the original scenario model. */
function update(){
  const c=calc(),d=byId[selected],f=financial(c.hours);
  $('up').value=c.up;$('down').value=c.down;
  $('sum-up').textContent='Net upstream · '+signed(c.up)+' min';
  $('sum-down').textContent='Net downstream · '+signed(c.down)+' min';
  $('elout').textContent=c.eligible+'%';$('adout').textContent=c.adopt+'%';
  $('grossHint').textContent=n('gross')>c.base?'Limited to '+fmt(c.base)+' minutes.':'Count only work you can remove.';
  $('grossHint').classList.toggle('neg',n('gross')>c.base);
  $('beforeValue').textContent=fmt(c.base);
  $('afterValue').textContent=fmt(c.after);
  const max=Math.max(1,c.base,c.after);
  $('beforeBar').style.width=(100*c.base/max)+'%';$('afterBar').style.width=(100*c.after/max)+'%';
  $('delta').textContent=c.own?fmt(Math.abs(c.own))+(c.own>0?' min saved':' min added'):'No change';
  $('delta').classList.toggle('neg',c.own<0);
  $('studioProposal').textContent=c.custom.trim()||'Describe your idea to compare it with today’s process.';
  const stat=(ic,title,value)=>`<div class="stat"><span class="ico">${icon(ic)}</span><div><small>${title}</small><strong>${value}</strong></div></div>`;
  const time=c.known?fmt(Math.abs(c.hours),0)+' h':'—';
  $('studioMetrics').innerHTML=stat('users','Other teams',signed(c.up+c.down)+' min')+stat('timer',c.total<0?'Added per case':'Net saved / case',fmt(Math.abs(c.total))+' min')+stat('calendar',c.total<0?'Added per year':'Saved per year',c.known?time:'<button class="text-btn" id="enterVolume" data-go="assumptions" data-open="time:team">Add volume '+icon('arrow')+'</button>')+'<button class="text-btn" data-go="liveImpact" data-open="results:summary" id="studioRun">View impact '+icon('arrow')+'</button>';
  $('timeNet').textContent=fmt(Math.abs(c.total))+' min '+(c.total<0?'added':'saved')+' per case';
  $('timeNet').classList.toggle('neg',c.total<0);
  let volNote=c.known?fmt(c.cases,0)+' affected cases per year'+(c.demoUsed?' (fallback volume)':''):'Add annual volume for a yearly estimate.';
  $('caseCount').textContent=volNote;
  $('scope').textContent=volNote+' · '+c.eligible+'% eligible · '+c.adopt+'% adoption';
  $('metrics').innerHTML=metricHTML([
    [c.total<0?'Annual time added':'Annual time saved',time,'All teams'],
    ['Net time saved',fmt(c.total)+' min','Per affected case'],
    ['Handovers avoided',c.known?fmt(c.hands,0):'—','Per year'],
    ['Waiting time saved',fmt(c.wait)+' min','Per case, separate']
  ]);
  $('bars').innerHTML=[['Today',c.base,''],['After',c.after,'future']].map(([title,value,cl])=>`<div class="barrow"><span>${title}</span><div class="track"><div class="fill ${cl}" style="width:${100*value/max}%"></div></div><b>${fmt(value)} min</b></div>`).join('');
  $('baselineNote').textContent=fmt(c.gross)+' min removed, '+fmt(c.added)+' min added.';
  $('breakdown').innerHTML=[['Your team',c.own],['Upstream',c.up],['Downstream',c.down]].map(([title,v])=>`<div class="data-row">${title}<b class="${v<0?'neg':'pos'}">${signed(v)} min</b></div>`).join('');
  $('resultNote').textContent=(!c.custom.trim()?'Describe your proposed change before saving. ':'')+(c.known?'These estimates depend on the share of eligible cases and actual adoption.':'Annual results need a case volume. Adjust inputs to enter one.');
  const row=(title,v,group=false)=>`<tr class="${group?'group':''}"><td>${esc(title)}</td><td class="num ${v<0?'neg':''}">${signed(v)}</td><td class="num">${c.known?fmt(c.cases*v/60,1):'—'}</td></tr>`;
  $('impact').innerHTML=row('Upstream total',c.up,true)+d.up.map(id=>row(byId[id].name,c.edgeUp[id]||0)).join('')+row(d.name,c.own)+row('Downstream total',c.down,true)+d.down.map(id=>row(byId[id].name,c.edgeDown[id]||0)).join('')+row('Total',c.total,true);
  $('financeMetrics').innerHTML=metricHTML([['Net capacity',mfmt(f.fte),'FTE per year'],['Potential TLR',mfmt(f.tlr),'After conversion'],['FY TLC',gbp(f.tlc),'This financial year'],['Annualised TLC',gbp(f.annual),'Full year']]);
  let p=params();
  $('finNote').innerHTML=`<h3>How this is estimated</h3><p>${fmt(p.fh)} productive hours per FTE · ${gbp(p.rate)} annual labour cost · ${fmt(p.rel*100)}% conversion · ${fmt(p.months)} months this year</p><p class="note">${c.known?'':'Enter annual volume for a financial estimate. '}These figures show potential labour savings before delivery and running costs. Validate the assumptions and capacity release with Finance and the process owner.</p>`;
  drawEdges(c);
  if(current==='studio'||current==='journey')updateServiceFlow();
  if(current==='journey'&&tabs.connections==='network')drawNetwork();
  if(current==='widerPanel')drawWider();
}


/* Saved ideas retain the original storage keys and CSV columns. */
function credit(owner,escape) {
  return owner ? escape(owner.name)+' · Submitted '+new Date(owner.date).toLocaleDateString('en-GB',{dateStyle:'medium'}) : 'Example'
}

async function refreshIdeas(){
  try{
    const rows=await request('change')
    const c=calcState(defaults(byId.p01,'small'))
    saved=rows.filter(r=>Object.hasOwn(byId,r.data.id)).map(r=>({...r.data,owner:r.owner,sharedId:r.sharedId}))
    saved.push({...c,id:'p01',track:'small',example:true,fin:financial(c.hours),assumptions:params()})
    stored=true
  }catch{stored=false}
  drawLog()
}
window.addEventListener('focus',refreshIdeas)
setInterval(()=>{if(!document.hidden&&current==='savedScenarios'&&!document.querySelector('#log :focus'))refreshIdeas()},30000)
async function saveIdea(open){
  if(!$('custom').value.trim())return guideToChange();
  let c=calc();
  const record={...c,id:selected,track,fin:financial(c.hours),assumptions:params()};
  const author=await identity()
  if(!author)return
  try{await request('change','POST','',{...author,data:record})}
  catch{toast('Save failed. Check your connection.');return}
  await refreshIdeas()
  if(open)navigate('savedScenarios')
  toast('Idea shared.',!open)
}
function drawLog(){
  $('count').textContent=saved.length;
  $('export').textContent=saved.length?'Export CSV':'Export current idea';
  $('export').insertAdjacentHTML('afterbegin',icon('download'));
  $('savedTitle').textContent=`${saved.length} saved ${saved.length===1?'idea':'ideas'}`;
  $('storage').textContent=stored?'Shared with anyone online.':'Shared list unavailable. Reload to check your connection.'
  $('log').innerHTML=saved.length?saved.map((s,i)=>{
    const f=s.fin||financial(s.hours);
    return `<article class="idea"><div class="top"><h3>${esc(byId[s.id].name)}</h3><span class="subtle">${s.track==='tech'?'Tools &amp; automation':'Ways of working'} · ${esc(s.mode)}</span></div>
      <p>${esc(s.custom)}</p><p class="subtle">${credit(s.owner,esc)}</p><div class="top"><div class="flex"><span class="tag">${fmt(s.total)} min / case</span><span class="tag">${s.known?fmt(s.hours,0)+' h / year':'No annual volume'}</span><span class="tag">${gbp(f.annual)} annualised TLC</span></div>
      <div class="flex"><button class="mini" data-load="${i}">Open idea ${icon('arrow')}</button>${s.owner?'<button class="text-btn danger" data-del="'+i+'">Delete</button>':''}</div></div>
      <details><summary>See breakdown ${icon('chevronDown')}</summary><div class="metrics">${metricHTML([['Your team',fmt(s.own)+' min'],['Upstream',fmt(s.up)+' min'],['Downstream',fmt(s.down)+' min'],['Annual handovers',s.known?fmt(s.hands,0):'—'],['FTE',mfmt(f.fte)],['TLR',mfmt(f.tlr)],['FY TLC',gbp(f.tlc)]])}</div></details></article>`
  }).join(''):`<div class="empty"><span class="ico">${icon('bookmark')}</span><h3>Keep your ideas here</h3><p>Save an idea from any step to compare it with another.</p><button class="outline" data-go="${lastStep}">Continue your scenario ${icon('arrow')}</button></div>`;
}
$('log').onclick=async e=>{
  let b=e.target.closest('[data-load],[data-del]');if(!b)return;
  if(b.hasAttribute('data-del')){
    const item=saved[+b.dataset.del]
    if(item?.owner){
      try{await request('change','DELETE',item.sharedId);await refreshIdeas()}
      catch{toast('Deletion failed. Check the code and connection.')}
    }
    return;
  }
  const s=saved[+b.dataset.load],p=s.assumptions;
  drafts[key()]=snapshot();selected=s.id;track=s.track||'small';drafts[key()]=s;
  if(p){for(let k of ['fh','rate','rel','months','demo'])if(p[k]!=null)$(k).value=k==='rel'?p[k]*100:p[k]}
  modes.forEach(m=>otherActions.delete(actionKey(m)));
  $('filterText').value='';
  render();selectTab('results','summary');navigate('liveImpact');
  toast('Idea opened. Use Back to adjust the inputs.');
};
$('save').onclick=()=>saveIdea(false);
$('export').onclick=exportCSV;


/* A separate model for the wider process, independent of the activity estimate. */
function drawWider(){
  if(widerCurrent===selected){updateWider();return}
  const w=WIDER[selected],d=byId[selected],v=widerState();
  widerCurrent=selected;
  const reference=OFFLINE?`<p class="note">${esc(PEERS[PEER_IDEAS[selected].peer][0])} · ${esc(PEER_IDEAS[selected].principle)} <a href="${esc(PEERS[PEER_IDEAS[selected].peer][2])}" target="_blank" rel="noopener noreferrer">Published evidence ↗</a></p>`:'';
  $('widerBody').innerHTML=`<div class="topic" data-pane="wider:ideas">
    <h2>${esc(w.scope)}</h2><p>${esc(d.owner)}</p>
    <ol class="widerideas">${w.ideas.map(idea=>`<li>${esc(idea)}</li>`).join('')}</ol>
    <div class="info">${icon('shield')}<span>${esc(d.guard)}</span></div>
    <p class="note">${esc(w.evidence)}</p>${reference}
    <button class="text-btn" data-open="wider:model">Model the wider change ${icon('arrow')}</button>
    </div><div class="topic" data-pane="wider:model">
    <div class="top"><h3>${esc(w.journeyName)}</h3><button class="text-btn" id="widerReset">${icon('reset')}Reset wider view</button></div>
    <p class="note">${esc(w.measureScope||'Compare handling time across the same transaction.')} ${esc(w.baselineNote)} ${esc(w.benchmark||'')}</p>
    <div class="widerentry">${widerInput('base','Process time (min)',v.base)}${widerInput('journey','Journey time (min)',v.journey)}${widerInput('target','Target reduction (%)',v.target,'Illustrative',100)}${widerInput('extra','Extra work (min)',v.extra)}${widerInput('eligible','Eligible cases (%)',v.eligible,'',100)}${widerInput('adopt','Adoption (%)',v.adopt,'',100)}</div>
    <div id="widerResult"></div>
    <button class="text-btn" data-open="wider:cost">See financial impact ${icon('arrow')}</button>
    </div><div class="topic" data-pane="wider:cost">
    <h3>Potential labour savings</h3><p>Use a separate annual volume for this wider opportunity. Check for overlap before combining it with other savings.</p>
    <div class="widerentry">${widerInput('vol','Annual journey volume',v.vol,'Enter a validated volume.')}</div>
    <div class="metrics" id="widerFinance"></div>
    <p class="note">The estimate uses the rates in Improvement route. Enter both time figures in Journey impact to calculate the opportunity.</p></div>`;
  ['base','journey','target','extra','eligible','adopt','vol'].forEach(k=>{
    $('w-'+k).oninput=e=>{v[k]=e.target.value;updateWider()}
  });
  $('widerReset').onclick=()=>{widerDrafts[selected]=widerDefaults(selected);widerCurrent=null;drawWider()};
  selectTab('wider',tabs.wider||'ideas');
}
/* Each arrow follows a possible handover in the public examples. */
const servicePaths={
  L2C:[
    ['p01','p02','p03','p04','p05'],
    ['p06','p07','p08','p09','p10'],
    ['p11','p12','p13','p14','p15'],
    ['p16','p17','p18','p19','p20'],
    ['p21','p22','p23','p24']
  ],
  'T&T':[
    ['p17','p18','p19','p20','p21'],
    ['p33','p34','p35']
  ],
  T2R:[
    ['p25','p26','p27','p28','p29'],
    ['p30','p31','p32','p33']
  ],
  Shared:[
    ['p18','p19','p20','p21'],
    ['p22','p23','p24','p25'],
    ['p30','p31','p32','p33'],
    ['p34','p35','p36']
  ]
};
function serviceLane(d){
  if(d.id==='p34')return 'T&T';
  if(servicePaths.T2R.flat().includes(d.id))return 'T2R';
  if(servicePaths.L2C.flat().includes(d.id)&&!['p19','p20'].includes(d.id))return 'L2C';
  return d.lane;
}
/* These short scenarios use fictional examples, as in the existing public catalogue.
   Entry, review, decision, next step, outcome, two examples of rework, then possible changes. */
const activities={
 p01:['Take the enquiry','Check the sites and services','Scope clear?','Agree the dates','Pass to the bid team','Separate questions about sites and dates','Ask again for a confirmed location','Record sites, services and dates at first contact','Send one request for all missing site and service details','Use the recorded location unless the customer changes it'],
 p02:['Receive the opportunity','Read the sales notes','Facts current?','Assess the opportunity','Record the bid decision','Several teams ask Sales for details','Repeat the initial qualification','Record the decision and any open questions','Send one list of open questions to Sales','Reuse the current qualification notes and check gaps only'],
 p03:['Read the tender','Collect requirements','Brief clear?','Prepare a response','Review the bid','Separate queries from bid contributors','Repeat a question already answered','Give each open requirement an owner','Send one list of tender questions to the customer','Reuse valid answers already in the tender response'],
 p04:['Receive the enquiry','Check site availability','Site covered?','Assess the available options','Prepare the quote','Separate site and service queries','Request the same coverage result again','Check availability when the enquiry arrives','Ask for site and service details together','Use an existing coverage check if the site and scope still match'],
 p05:['Receive the brief','Check support needs','Scope clear?','Draft the proposal','Review the offer','Separate questions about hours and owners','Ask again for agreed support hours','Add support hours and responsibilities to the brief','Confirm hours and responsibilities in one discussion','Use the agreed support hours if requirements are unchanged'],
 p06:['Receive the request','Review the contract terms','Terms clear?','Assess exceptions','Record the decision','Separate queries about the same clause','Redo an unchanged terms review','Record the approval date and link the terms','Send one list of queries to the contract owner','Use the previous decision and review changes or exceptions'],
 p07:['Receive the request','Check site, scope and date','Brief ready?','Assign the design team','Confirm the next action','Separate messages about missing details','Request an attached document again','Mark the missing details on the request','Ask for all missing details in one message','Use valid documents already attached to the request'],
 p08:['Receive the design brief','Review support needs','Needs clear?','Draft the design','Confirm responsibilities','Separate queries about support and escalation','Ask again for current contacts','Confirm support needs at the first discussion','Collect support hours and contacts in one review','Reuse current contacts and confirm any changes'],
 p09:['Receive the request','Review site details','Inputs ready?','Assign a designer','Prepare the design','Separate queries from designers','Recollect the same site information','Check site and service details before assigning work','Send one list of missing site and service details','Reuse the confirmed site record unless the scope changes'],
 p10:['Receive the site details','Review supplier quotes','Quote valid?','Compare the options','Pass the costs to Pricing','Several requests to one supplier','Requote the same service and site','Record the quote expiry date and service scope','Group all pricing questions into one supplier request','Use the existing quote if it is valid and covers the same scope'],
 p11:['Collect cost inputs','Review supplier costs','Costs clear?','Agree the price','Complete commercial review','Several reviewers contact one supplier','Request a cost already on file','Record the version and owner of each cost','Send one set of questions through the pricing owner','Use valid cost evidence already supplied for this quote'],
 p12:['Receive the accepted quote','Check the site address','Details match?','Create the order','Confirm the order details','Separate returns for address and quote issues','Request a verified address again','Confirm address and quote reference before creating the order','Return all address and quote discrepancies together','Reuse the verified address if the order matches the quote'],
 p13:['Start the project','Review dependencies','Owners clear?','Plan the work','Track the milestones','Separate status chases for one task','Resend an unchanged progress report','Give each dependency an owner and a date','Ask for open actions in one project update','Refer to the agreed update when the status has not changed'],
 p14:['Receive the order reference','Read the latest update','Status known?','Confirm the delivery date','Update the order','Parallel supplier chases','Ask again for a confirmed date','Record the supplier reference and next update date','Use one contact to request the outstanding order updates','Read the latest confirmed status before chasing the supplier'],
 p15:['Plan the installation','Check the site brief','Brief agreed?','Coordinate the work','Confirm installation','Several versions of site instructions','Ask again for a confirmed access time','Mark the agreed version and site owner','Share one installation brief through the site lead','Use the agreed access time unless the booking has changed'],
 p16:['Schedule the work','Check the device reference','Record valid?','Prepare the configuration','Verify the result','Separate queries for site and device references','Request a confirmed device ID twice','Check the device and site when scheduling','Resolve the site and device questions in one request','Reuse a verified device reference when the site record matches'],
 p17:['Run the service tests','Record the results','Proof ready?','Review the evidence','Confirm acceptance','Separate requests for missing results','Repeat a test with valid evidence','Record each test, its result and the evidence link','Send one list of missing results to the test team','Use valid results and retain all required independent tests'],
 p18:['Receive the service record','Review readiness','Proof ready?','Check open issues','Confirm readiness','Separate requests for acceptance evidence','Ask for results already accepted','Link test evidence to the readiness record','Send one request for all missing acceptance evidence','Reuse accepted test evidence and verify outstanding checks'],
 p19:['Receive asset details','Match assets to sites','IDs match?','Register the assets','Confirm the update','Separate requests for asset and site IDs','Recollect a verified asset number','Record the site and asset reference together','Collect asset and site identifiers in one handover','Reuse verified asset identifiers and investigate mismatches'],
 p20:['Prepare the handover','Check the service record','ID valid?','Review the service','Accept the handover','Separate queries about missing identifiers','Request an attached service record again','Check the service ID before the handover meeting','Ask for all missing inventory details in one request','Use the existing service record when its identifier is current'],
 p21:['Confirm delivery','Review the start date','Date agreed?','Record the service details','Inform Billing','Separate updates about service and date','Request a confirmed start date twice','Record the service ID and start date together','Send Billing one confirmation with the service and start date','Refer to the agreed start date if delivery has not changed'],
 p22:['Receive the handover','Check the billing start date','Dates match?','Validate the first bill','Pass to invoicing','Several requests for billing details','Ask again for the approved date','Link the agreed start date to the billing record','Ask the delivery owner about all date discrepancies together','Use the approved start date and investigate discrepancies'],
 p23:['Collect the invoice items','Review corrections','Items agreed?','Prepare the invoice','Complete invoice approval','Separate corrections to one invoice','Ask twice for the same correction','Record the reference and reason for each correction','Give the invoice owner one list of corrections','Use the latest agreed correction and keep the approval check'],
 p24:['Receive a billing query','Review the welcome details','Date clear?','Explain the first bill','Confirm the answer','Several contacts for one billing query','Ask for the same billing date again','Include the date and contact in the welcome message','Give the customer one reply covering all billing questions','Refer to the agreed start date if it is still valid'],
 p25:['Take the customer call','Record the fault','Details clear?','Confirm the impact','Pass on the ticket','Separate messages to the incident team','Call back for known site details','Capture site, symptoms and impact at first contact','Send one fault summary to the incident team','Use the site details already confirmed during the call'],
 p26:['Log and categorise the incident','Triage the fault and check impact','Details clear?','Assign and investigate','Confirm resolution and close','Separate diagnostic questions','Ask again for results on the ticket','Record the symptom, impact and next action together','Ask for all outstanding diagnostic details in one request','Reuse current results and repeat only missing or required checks'],
 p27:['Receive the ticket','Review the first checks','Results clear?','Assess the fault','Send to the resolver','Separate alerts and test updates','Repeat a valid network check','Mark the time and result of each check','Send alerts, results and open questions in one handover','Use current test results unless another check is required'],
 p28:['Receive the fault','Review the first test results','Proof ready?','Investigate the fault','Confirm resolution','Separate messages about test results','Request the same results again','Attach test results when assigning the fault','Send the specialist one summary of checks and open questions','Use the existing results when they are current and conclusive'],
 p29:['Identify a recurring fault','Find related incidents','Links clear?','Investigate the cause','Agree the next action','Separate requests for incident histories','Rebuild an existing fault timeline','Link incidents and record the next investigation step','Request all missing incident details in one exchange','Use the verified incident history and add only new findings'],
 p30:['Receive a change request','Review risk and test evidence','Evidence valid?','Assess any changes','Confirm the decision','Separate returns for missing evidence','Request approved evidence again','Link each approval to the relevant evidence','Return one list of missing items to the requester','Use valid evidence and check what has changed since approval'],
 p31:['Define the release','Review affected services','List agreed?','Plan the release','Confirm the schedule','Conflicting lists from several teams','Recreate a list that is still valid','Give the service list a named owner and review date','Agree one service list with one owner','Use the agreed service list and check only changes or gaps'],
 p32:['Plan the maintenance window','Check device records','List current?','Resolve discrepancies','Confirm the assets','Separate questions about device records','Request confirmed device IDs again','Check the device list when planning the window','Send one list of discrepancies to the inventory owner','Reuse current identifiers and investigate any mismatches'],
 p33:['Collect the approved scope','Check devices and versions','Lists match?','Review test evidence','Confirm readiness','Separate readiness queries','Rebuild a verified device list','Record devices, versions and evidence in one checklist','Send one list of readiness questions to the owner','Use the verified list for unchanged devices and keep required checks'],
 p34:['Receive the service review','Check transition results','Issues clear?','Agree open actions','Confirm the review outcome','Separate follow-ups about one issue','Repeat an existing service review','Record open issues and their owners together','Agree one list of unresolved issues with Operations','Use the existing review and follow up only on open issues'],
 p35:['Receive a disconnection request','Check the service and date','Date agreed?','Confirm the request','Notify the teams','Separate calls about the end date','Ask again for an agreed date','Link the agreed end date to the service record','Have one owner confirm and share the disconnection date','Reuse the agreed date and retain customer authorisation checks'],
 p36:['Review project milestones','Check delivery records','Proof ready?','Reconcile open items','Confirm project closure','Separate chases for closure evidence','Reopen a task for evidence on file','Check delivery records at each milestone','Send one request for missing closure records','Reuse the evidence already recorded for completed tasks']
};
const mergedStep=Object.fromEntries(Object.entries(activities).map(([id,row])=>[id,row[8]]));
function publicSuggestion(d,m){
  if(d.action===m)return d.change;
  const example=activities[d.id];
  if(m==='Move earlier')return 'At the start of the activity, '+example[1].toLowerCase()+'. Keep the final decision and all required checks.';
  return example[{'Enhance':7,'Merge handoff':8,'Stop repeat':9}[m]]+'.';
}

/* Reuse one live flow in the overview, the focused map and the connections view. */
const flowAction={
  Enhance:{short:'Improve',className:'improve',label:'Improve the step'},
  'Move earlier':{short:'Move earlier',className:'early',label:'Move the check earlier'},
  'Merge handoff':{short:'Merge',className:'merge',label:'Merge handoffs'},
  'Stop repeat':{short:'Remove repeat',className:'stop',label:'Remove a repeat'}
};
let laneFilter=serviceLane(byId[selected]),flowKey='',previewAction=null,keepFilter=false;
function revealActivity(){
  $('activityTitle').focus({preventScroll:true});
  $('activityTitle').scrollIntoView({block:'start'});
}
function pathNode(id){
  const d=byId[id],centre=byId[selected],up=centre.up.includes(id),down=centre.down.includes(id);
  const relation=id===selected?'focus':up&&down?'both':up?'up':down?'down':'other';
  const hint={focus:'Selected',up:'Upstream',down:'Downstream',both:'Upstream and downstream',other:''}[relation];
  const a=id===selected?mode:d.action,meta=flowAction[a];
  return `<button class="sf-box is-${relation}" data-flow-id="${id}" aria-pressed="${id===selected}" title="${esc([d.name,hint,meta.label].filter(Boolean).join(' · '))}"><span>${esc(d.name)}</span><small class="${meta.className}">${icon(actions[a][0])}${meta.short}</small></button>`;
}
function drawRow(row,index,rows){
  const prev=rows[index-1];
  const wraps=prev?.length===5&&byId[prev[4]].down.includes(row[0]);
  const link=wraps?'<span class="sf-bend" aria-hidden="true"><svg preserveAspectRatio="none" viewBox="0 0 500 22"><path d="M500 0 V6 Q500 11 495 11 H5 Q0 11 0 16 V22" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.25"/></svg></span>':'';
  return `<div class="sf-chain">${link}${row.map(pathNode).join(`<span class="sf-between" aria-hidden="true">${icon('arrow')}</span>`)}</div>`;
}
function showServicePaths(){
  all('#serviceFilters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lane===laneFilter));
  const lanes=laneFilter==='All'?Object.keys(servicePaths):[laneFilter];
  $('servicePaths').innerHTML=lanes.map(lane=>`<div class="sf-group" aria-label="${esc(lane)}">${lanes.length===1?'':`<div class="sf-lane-label">${esc(lane)}</div>`}${servicePaths[lane].map(drawRow).join('')}</div>`).join('');
  for(const row of all('.sf-chain',$('servicePaths'))){
    const next=row.querySelector('.is-focus');
    if(next&&row.scrollWidth>row.clientWidth)row.scrollLeft=next.getBoundingClientRect().left-row.getBoundingClientRect().left-(row.clientWidth-next.offsetWidth)/2;
  }
}
function ideaForAction(c,m){
  const d=byId[selected];
  if(c.mode===m&&c.custom.trim())return {text:c.custom.trim(),applied:true,route:c.track};
  const prior=c.track==='small'?otherActions.get(actionKey(m)):drafts[key(selected,'small')];
  if(prior?.mode===m&&prior.custom?.trim())return {text:prior.custom.trim(),existing:prior,route:'small'};
  if(m===d.action)return {text:d.change,route:'small',isDefault:true};
  return {text:publicSuggestion(d,m),route:'small'};
}
function traceButton(m,text,active,number=''){
  const meta=flowAction[m];
  return `<button type="button" class="sf-part sf-activity ${meta.className}" data-suggestion="${m}" aria-pressed="${active===m}" aria-controls="activityChoice"><span class="sf-label">${number?'<span class="sf-seq">'+number+'</span>':''}${icon(actions[m][0])}${meta.short}</span><span>${esc(text)}</span></button>`;
}
function changedPart(label,text,number=''){
  return `<div class="sf-part sf-activity done"><span class="sf-label">${number?'<span class="sf-seq">'+number+'</span>':''}${icon('check')}${label}</span><span>${esc(text)}</span></div>`;
}
function traceStep(no,text){
  return `<div class="sf-part"><span class="sf-seq">${no}</span><span>${esc(text)}</span></div>`;
}
function renderActivity(){
  const c=calc(),d=byId[selected],m=previewAction||c.mode,meta=flowAction[m],idea=ideaForAction(c,m);
  const [start,review,question,pass,end,merge,repeat,better]=activities[selected];
  const first=['Enhance','Move earlier'].includes(m)?m:d.action==='Move earlier'?'Move earlier':'Enhance';
  const future=tabs.diagram==='future';
  const decision=`<div class="sf-question"><svg viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="80,1 159,50 80,99 1,50" fill="#f6f2fe" stroke="#9575c9" stroke-width="1.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span>${esc(question)}</span></div>`;
  let a=traceStep('01',start),b=traceButton(first,review,m,'02'),exceptions=traceButton('Merge handoff',merge,m)+traceButton('Stop repeat',repeat,m);
  if(future){
    const custom=idea.text!==publicSuggestion(d,m);
    b=traceStep('02',review);
    if(m==='Move earlier'){
      a=changedPart('Earlier check',custom?start+' · '+review:better,'01');
      b=traceStep('02','Review any remaining gaps');
    }
    if(m==='Enhance')b=changedPart(idea.route==='tech'?'Assisted':'Improved',custom?review:better,'02');
    if(m==='Merge handoff')exceptions=changedPart('Merged',custom?'One coordinated handover for outstanding items':mergedStep[selected]);
    if(m==='Stop repeat')exceptions=changedPart('Repeat removed',custom?'Follow up only on gaps or required checks':activities[selected][9]);
    if(m==='Enhance'||m==='Move earlier')exceptions=traceStep('If needed','Resolve outstanding questions and check again');
  }
  const cells=[a,b,decision,traceStep('03',pass),traceStep('04',end)];
  $('activityTitle').textContent=d.name;
  $('activityHelp').textContent=future?
    (idea.applied?'Your scenario shows one change. Required checks still apply.':'Preview only. Use this change to update your scenario.'):
    'Select a highlighted step to see how it could change. The return path shows possible rework.';
  $('activityDiagram').innerHTML=`<div class="sf-trace">${cells.map((cell,i)=>`<div class="sf-main" style="--row:${2*i+1}">${cell}${i===4?'':`<span class="sf-wire">${i===2?'<b>Yes</b>':''}</span>`}</div>`).join('')}<span class="sf-no"><b>No</b></span><span class="sf-return" aria-hidden="true"></span><span class="sf-loop-title">${icon('repeat')}${future?'Exceptions':'Possible rework'}</span><div class="sf-loop">${exceptions}</div></div>`;
  const caption=idea.applied?'Your change':idea.existing?'Your draft':'Suggestion';
  const note=idea.applied?'':(idea.route!==track?'Opens in Ways of working. ':'')+(idea.existing?'Open this draft with its time estimates.':idea.isDefault?'Uses the lab’s starting estimates.':'Enter your own time estimates for this suggestion.');
  $('activityChoice').innerHTML=`<div class="sf-choice"><div class="sf-choice-text" role="status"><div class="sf-choice-title sf-activity ${meta.className}">${icon(actions[m][0])}${esc(meta.label)}<span>· ${caption}</span></div><p>${esc(idea.text)}</p>${note?`<small class="note">${note}</small>`:''}</div><button class="mini" data-use-idea="${m}">${idea.applied?'Edit change':idea.existing?'Open draft':'Use this change'} ${icon(idea.applied?'edit':'arrow')}</button></div>`;
  $('activityGuard').textContent=d.guard;
  $('interfaceTitle').textContent=future?'Handovers in your scenario':'Handovers today';
  $('flowEvidence').textContent=`This example shows possible handovers. The highlighted steps are suggestions to review with the process owner.`;
}
function updateServiceFlow(){
  const mapOnly=current==='studio'&&tabs.explore==='map';
  const shown=current==='studio'||(current==='journey'&&tabs.connections==='direct');
  $('flowHome').hidden=!shown||mapOnly;
  if(!shown)return;
  const host=$(mapOnly?'flowFull':'flowHome');
  if($('serviceFlow').parentElement!==host)host.appendChild($('serviceFlow'));
  const d=byId[selected];
  if(flowKey!==key()){
    if(!keepFilter&&laneFilter!=='All')laneFilter=serviceLane(d);
    flowKey=key();previewAction=null;
    $('serviceLinks').open=false;
    if(tabs.diagram==='future')selectTab('diagram','current');
  }
  showServicePaths();
  renderActivity();
  const count=new Set([...d.up,...d.down]).size;
  $('serviceCount').textContent=`All handovers · ${count} linked ${count===1?'process':'processes'}`;
  $('directNames').innerHTML=['up','down'].map(side=>`<div class="sf-direct"><strong>${side==='up'?'Upstream':'Downstream'}</strong>${d[side].map(id=>`<button data-direct-id="${id}">${esc(byId[id].name)}</button>`).join('')||'None recorded'}</div>`).join('');
  if($('serviceLinks').open)drawDiagram();
}
$('goSteps').onclick=revealActivity;
$('serviceLinks').ontoggle=()=>{if($('serviceLinks').open)drawDiagram()};
$('serviceFilters').onclick=e=>{
  const btn=e.target.closest('[data-lane]');
  if(!btn)return;
  laneFilter=btn.dataset.lane;showServicePaths();
};
$('servicePaths').onclick=e=>{
  const btn=e.target.closest('[data-flow-id]');if(!btn)return;
  const id=btn.dataset.flowId;
  if(id!==selected){
    keepFilter=true;
    try{choose(id)}finally{keepFilter=false}
  }
  revealActivity();
};
$('directNames').onclick=e=>{
  const btn=e.target.closest('[data-direct-id]');if(!btn)return;
  choose(btn.dataset.directId);revealActivity();
};
$('activityDiagram').onclick=e=>{
  const btn=e.target.closest('[data-suggestion]');if(!btn)return;
  previewAction=btn.dataset.suggestion;
  renderActivity();
  $('activityDiagram').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  $('activityChoice').querySelector('button').scrollIntoView({block:'nearest'});
};
$('activityChoice').onclick=e=>{
  const btn=e.target.closest('[data-use-idea]');if(!btn)return;
  const m=btn.dataset.useIdea,c=calc(),d=byId[selected],idea=ideaForAction(c,m);
  previewAction=null;
  if(!idea.applied){
    if(track!==idea.route)switchTrack(idea.route);
    const before=snapshot();
    if(before.mode!==m)otherActions.set(actionKey(before.mode),before);
    const next=idea.existing|| (idea.isDefault?defaults(d):{gross:0,added:0,handoff:0,edgeUp:splitTotal(d.up,0),edgeDown:splitTotal(d.down,0)});
    setState({...before,mode:m,custom:idea.text,gross:next.gross,added:next.added,handoff:next.handoff,wait:next.wait||0,edgeUp:next.edgeUp,edgeDown:next.edgeDown});
  }
  navigate('workshop');$('context').open=false;
  if(!idea.applied)toast(idea.existing?'Draft opened.':idea.isDefault?'Check the starting estimates in Time & volume.':'Suggestion loaded. Add estimates in Time & volume.');
};


[...fields,'custom','fh','rate','rel','months','demo'].forEach(k=>$(k).addEventListener('input',update));
initReferences();render();refreshIdeas();navigate(location.hash.slice(1),false,false);


