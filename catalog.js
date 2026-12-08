/* Educational S/4HANA scenarios; examples are synthetic, not system integrations. */
const MODULES=[['FI','Financial Accounting','◈','#54d5bb'],['CO','Controlling / FI-CO','◉','#a78bfa'],['SD','Sales & Distribution','◆','#ffb86b'],['RAR','Revenue Accounting','✦','#f792c4'],['MIG','S/4HANA Migration','⬡','#74b9ff'],['ACT','Implementation & Activate','▰','#f9dc78'],['X','Cross-functional ERP','▦','#91d992']];
const INDUSTRIES=[{name:'Automotive & Fleet',icon:'🚙',company:'Velocity Fleet',customer:'Orion Mobility',supplier:'Atlas Components',product:'Fleet vehicle',service:'Maintenance plan',asset:'Service vehicle',plant:'Detroit assembly hub',currency:'USD'},{name:'Manufacturing',icon:'🏭',company:'Forge Industries',customer:'Summit Equipment',supplier:'Precision Metals',product:'Industrial motor',service:'Installation package',asset:'CNC machine',plant:'Production plant',currency:'USD'},{name:'Retail & Consumer',icon:'🛍',company:'Evergreen Retail',customer:'Harbor Stores',supplier:'Northstar Wholesale',product:'Coffee machine',service:'Extended warranty',asset:'Store fixtures',plant:'Distribution center',currency:'USD'},{name:'High Tech & SaaS',icon:'💻',company:'Nimbus Digital',customer:'Apex Systems',supplier:'Circuit Works',product:'Edge gateway',service:'Annual software subscription',asset:'Server rack',plant:'Fulfillment hub',currency:'USD'},{name:'Professional Services',icon:'🧑‍💼',company:'Meridian Advisory',customer:'Cobalt Group',supplier:'Vertex Partners',product:'Workstation kit',service:'Support retainer',asset:'Office equipment',plant:'Service delivery center',currency:'USD'},{name:'Energy & Utilities',icon:'⚡',company:'Solstice Energy',customer:'Metro Infrastructure',supplier:'Grid Solutions',product:'Power inverter',service:'Maintenance agreement',asset:'Transformer',plant:'Regional operations hub',currency:'USD'},{name:'Life Sciences',icon:'🧬',company:'Helix Health',customer:'Pioneer Clinics',supplier:'BioSource Labs',product:'Diagnostic kit',service:'Calibration service',asset:'Lab analyzer',plant:'Validated production site',currency:'USD'}];
// Process header: module|title|business objective|scenario|outcome. Stage: title~department~persona~business event~evidence~technical objects~checkpoint.
const RAW=`
FI|Procure to Pay (FI-AP)|Pay suppliers accurately after receipt and invoice verification.|Buy 10 {product} units from {supplier} for $10,000, excluding tax.|Supplier liability cleared; bank and GR/IR reconciled.
Purchase order~Procurement~Buyer~Approve a PO for 10 units at $1,000 each.~PO 4500001001~EKKO, EKPO; ME21N / Manage Purchase Orders~Approved vendor, price and account assignment.
Goods receipt~Warehouse~Receiving clerk~Receive all 10 units. Inventory increases and GR/IR is credited $10,000.~Material document 5000001001~MATDOC, ACDOCA; MIGO~Quantity and movement type 101 verified.
Invoice verification~Accounts payable~AP accountant~Match invoice to PO and receipt; debit GR/IR and credit supplier $10,000.~Supplier invoice 5100001001~RBKP, RSEG, BKPF, ACDOCA; MIRO~Three-way match and tax checks.
Payment proposal~Treasury~Payment analyst~Select due items and validate payment method and bank details.~Payment proposal RUN-01~REGUH, REGUP; F110~Review exceptions, blocks and approvals.
Payment & clearing~Banking~Treasurer~Release payment, debit supplier and credit bank clearing; reconcile bank statement.~Payment 2000001001~BKPF, ACDOCA, REGUH, REGUP, FEBKO, FEBEP~Confirm bank settlement and clearing.
FI|Non-PO supplier invoice|Control expense invoices without a purchase order.|{supplier} bills $2,400 for {service}.|Expense recorded and supplier paid.
Capture invoice~Accounts payable~AP clerk~Capture supplier, expense and invoice reference.~Invoice draft~BKPF, BSEG; FB60 / Create Supplier Invoice (app availability varies)~Duplicate and supplier checks.
Approve & post~Finance~Approver~Approve cost center; debit expense and credit supplier $2,400.~FI invoice~BKPF, ACDOCA, BSEG; workflow~Approval and tax validation.
Pay supplier~Treasury~Payment analyst~Settle the due liability through payment run.~Payment document~REGUH, REGUP, ACDOCA; F110~Payment and clearing verified.
FI|Accounts Receivable & Collections|Collect open customer receivables.|{customer} owes $12,000 for {product}.|Cash applied and outstanding balance cleared.
Create receivable~Billing~Billing clerk~Post an invoice: debit customer and credit revenue, excluding tax.~Customer invoice 9000001001~BKPF, BSEG, ACDOCA; FB70 or SD billing~Customer and payment terms checked.
Monitor aging~Credit office~Collections analyst~Prioritize overdue items and contact customer.~Aging worklist~ACDOCA, BSID compatibility view; AR apps~Disputes and promises reviewed.
Receive cash~Banking~Cash application analyst~Match $12,000 receipt to open invoice.~Bank receipt~FEBKO, FEBEP; F-28 / bank statement apps~Reference and amount match.
Clear account~Finance~AR accountant~Clear customer item and reconcile receivables.~Clearing document~BKPF, BSEG, ACDOCA~No residual balance in this example.
FI|Record to Report / General Ledger|Produce controlled financial statements.|{company} closes its monthly books.|Trial balance and financial statements ready.
Journal posting~Finance~GL accountant~Post operational and manual journals to the ledger.~Journal entry~BKPF, ACDOCA, BSEG; FB50 / Post General Journal Entries~Balanced debits and credits.
Adjustments~Finance~Controller~Post accruals, depreciation, foreign currency adjustments as applicable.~Adjustment batch~ACDOCA; period-end apps~Review reversals and ledger scope.
Reconcile~Audit~Financial controller~Reconcile subledgers, bank, intercompany and GR/IR.~Reconciliation pack~ACDOCA, ACDOCP (plan where applicable)~Investigate unexplained balances.
Report & lock~Reporting~Chief accountant~Review statements and close posting period.~Trial balance / statements~ACDOCA; FSV; OB52 in supported deployments~Signoff and restricted periods.
FI|Bank Accounting & Statement Reconciliation|Match cash movements with ERP postings.|Bank confirms a $10,000 supplier payment.|Bank clearing balance resolved.
Import statement~Banking~Bank analyst~Load electronic bank statement from bank channel.~Bank statement~FEBKO, FEBEP; bank statement apps~Opening and closing balances.
Interpret & match~Treasury~Cash analyst~Apply posting rules and match payment reference.~Matched bank item~FEBCL where applicable; posting rules~Check exceptions and duplicates.
Post & reconcile~Finance~GL accountant~Clear bank clearing and reconcile actual cash.~Bank journal~BKPF, ACDOCA~Bank balance ties to statement.
FI|Asset Acquisition to Retirement|Manage asset lifecycle and depreciation.|Acquire {asset} for $60,000; illustrative five-year straight-line life.|Asset is capitalized, depreciated and ultimately retired.
Create asset~Asset office~Asset accountant~Create asset master with class and depreciation terms.~Asset master~ANLA, ANLB; AS01 / Manage Fixed Assets~Useful life and account determination.
Capitalize~Procurement~AP accountant~Post acquisition with asset account assignment.~Acquisition document~ACDOCA, ANLA; asset acquisition apps~Capitalization date verified.
Depreciate~Finance~Asset accountant~Run periodic depreciation; $1,000 per month in simplified example.~Depreciation posting~ACDOCA; AFAB / depreciation job~Depreciation areas and ledger checks.
Retire~Asset office~Asset manager~Post sale or scrapping at end of use; recognize gain/loss if applicable.~Retirement document~ACDOCA; asset retirement apps~Remove net book value correctly.
FI|Dunning|Escalate overdue customer balances.|{customer} has an overdue $5,000 invoice.|Dunning notices issued with auditable levels.
Select items~Credit office~AR analyst~Identify overdue open items and dunning eligibility.~Dunning proposal~MHNK, MHND; F150~Grace periods and blocks.
Review proposal~Finance~AR supervisor~Exclude disputed items and approve notice level.~Approved proposal~Dunning procedure, customer company-code data~Charges and communication reviewed.
Send notice~Customer service~Collections specialist~Send notice and update dunning history.~Dunning notice~MHNK, MHND; output management~Track subsequent payment.
FI|Foreign Currency Valuation|Remeasure open foreign currency items at close.|A EUR receivable is valued in USD at period end.|Unrealized FX difference posted according to policy.
Select balances~Finance~GL accountant~Identify foreign currency open items and accounts.~Valuation scope~ACDOCA, BSEG, TCURR~Rates and valuation method.
Simulate~Reporting~Controller~Calculate unrealized gain or loss for key date.~Valuation preview~Foreign currency valuation app / FAGL_FCV where applicable~Review ledger and valuation area.
Post & reverse~Finance~GL accountant~Post valuation and reverse if configured.~FX journal~BKPF, ACDOCA~Reconcile valuation results.
FI|Tax Accounting & Withholding|Record and reconcile tax liabilities.|{supplier} submits a taxable invoice; rates depend on jurisdiction.|Tax ledger and reporting evidence available.
Determine tax~Accounts payable~Tax analyst~Determine tax code, base and applicable withholding.~Tax calculation~T007A, WITH_ITEM where applicable~Jurisdiction and exemption validation.
Post invoice~Finance~AP accountant~Post expense, supplier and tax lines.~Tax journal~BSET, WITH_ITEM, ACDOCA~Reconcile tax base and amounts.
Report & remit~Tax office~Tax manager~Prepare statutory reporting and settle liabilities.~Tax report~Country-specific reporting / SAP DRC~Local statutory rules verified.
FI|Intercompany Accounting|Reconcile trading-partner balances.|{company} charges an affiliate $8,000 for shared services.|Both entities agree on intercompany balances.
Initiate charge~Finance~IC accountant~Identify legal entities and transfer-price basis.~Intercompany request~Company codes, trading partner master settings~Policy and agreement reviewed.
Post both sides~Finance~GL accountant~Record receivable and payable with partner identifiers.~Mirror journals~BKPF, ACDOCA; intercompany accounts~Amounts and currencies aligned.
Match & reconcile~Audit~IC controller~Investigate timing and currency differences.~IC reconciliation~ICMR / ACDOCA where supported~Balances matched before group close.
FI|Accruals & Deferrals|Recognize expenses and revenue in correct periods.|$12,000 annual service expense is spread across 12 months.|Monthly expense reflects service consumption.
Capture obligation~Finance~GL accountant~Create accrual or prepaid expense basis.~Accrual object~Accrual Engine / relevant accrual app~Start/end dates and account policy.
Calculate periodic amount~Reporting~Controller~Calculate $1,000 monthly in simplified example.~Accrual calculation~Accrual Engine; ledger settings~Review schedule and adjustments.
Post & reconcile~Finance~GL accountant~Post period amount; reconcile remaining balance.~Accrual journal~BKPF, ACDOCA~Correct period and reversal handling.
FI|GR/IR Reconciliation|Resolve unmatched receipt and invoice balances.|10 units received but only 8 invoiced.|Unmatched $2,000 explained or resolved.
Identify mismatch~Finance~GR/IR analyst~Review receipt vs invoice history for PO items.~Open GR/IR list~EKBE, MATDOC, RBKP, RSEG, ACDOCA~Check quantities and currency.
Resolve exception~Procurement~Buyer~Request missing invoice or correct receipt after investigation.~Resolution task~PO history; MR11 where applicable~Do not write off valid liabilities.
Reconcile close~Finance~GL accountant~Confirm residual balances and authorized adjustments.~GR/IR reconciliation~ACDOCA; GR/IR apps~Aged exceptions documented.
FI|Payment Medium & Positive Pay|Generate authorized bank payment files.|Pay {supplier} $10,000 by configured bank payment method.|Payment file transmitted and bank control confirmed.
Proposal~Accounts payable~Payment analyst~Select approved due items.~Payment proposal~REGUH, REGUP; F110~Bank and payment block checks.
Generate file~Treasury~Payment specialist~Generate configured payment medium after payment run.~Payment XML / check file~Payment Medium Workbench, DMEE/DMEEX, FPAYH, FPAYP structures~Validate bank format and totals.
Transmit & acknowledge~Banking~Treasurer~Transfer file securely; positive pay if check banking requires it.~Bank acknowledgment~Bank communication / BCM where used~Dual approval, duplicate prevention.
FI|Credit Memo & Refund|Correct an overbilling or supplier overcharge.|A $500 overcharge is confirmed.|Original balance corrected and refund or offset cleared.
Identify correction~Customer service~AR analyst~Validate original invoice and reason.~Credit request~Original FI or billing reference~Approval and tax treatment.
Post credit~Finance~Accountant~Post authorized credit memo referencing original document.~Credit memo~BKPF, BSEG, ACDOCA; billing if SD-originated~Correct sign, reference and account.
Settle~Banking~Cash analyst~Offset open invoice or refund according to policy.~Clearing / refund~ACDOCA; payment and clearing apps~No duplicate refund.
CO|Cost Center Accounting|Track and allocate departmental operating costs.|{company} records $20,000 operating expense in a service cost center.|Actual cost by responsibility center visible.
Maintain master~Controlling~CO analyst~Create cost center and assign hierarchy, validity and company code.~Cost center~CSKS, CSKT; KS01 / Manage Cost Centers~Validity and controlling area.
Post actuals~Finance~GL accountant~Post expense with cost center assignment.~Cost journal~ACDOCA, cost center field RCNTR~Account assignment required.
Allocate & analyze~Controlling~Controller~Allocate shared cost and review plan vs actual.~Cost center report~ACDOCA, ACDOCP; allocation apps~Sender credits equal receiver debits.
CO|Profit Center Accounting|Measure profit by organizational responsibility.|{company} tracks a product division's revenue and cost.|Profit center P&L available.
Maintain profit center~Controlling~CO analyst~Maintain hierarchy and assign relevant master data.~Profit center~CEPC, CEPCT; Manage Profit Centers~Validity and segment alignment.
Derive on postings~Finance~GL accountant~Derive profit center on revenue and expense journals.~Journal lines~ACDOCA-PRCTR~Check derivation and document splitting if used.
Review profitability~Reporting~Business controller~Analyze revenue, cost and margins by profit center.~Profit center P&L~ACDOCA; analytical CDS~Reconcile totals to ledger.
CO|Internal Order Lifecycle|Collect and settle costs for a temporary initiative.|Run a $15,000 launch campaign.|Order costs settled to authorized receiver.
Create order~Controlling~Project controller~Create order, assign responsible cost center and budget if used.~Internal order~AUFK; KO01~Order type and settlement profile.
Collect costs~Finance~Accountant~Post campaign expenses to order.~Actual order cost~ACDOCA-AUFNR~Budget and status checks.
Settle & close~Controlling~CO analyst~Settle costs to configured receiver and close order.~Settlement journal~COBRA, COBRB, ACDOCA; KO88~Review residual cost and settlement rule.
CO|Product Cost Planning|Estimate standard manufacturing cost.|Cost one {product} using material and activity inputs.|Approved standard cost available for valuation.
Build cost structure~Production~Cost engineer~Maintain BOM, routing and activity rates.~Cost inputs~STKO, STPO, PLKO, PLPO, material master~Quantity structure and costing lot size.
Calculate estimate~Controlling~Product cost analyst~Roll up component and overhead costs.~Cost estimate~KEKO, KEPH; CK11N / CK40N~Check costing errors and cost components.
Mark & release~Finance~Cost controller~Approve and release standard cost in permitted period.~Released standard price~MBEW where applicable; CK24~Review inventory valuation impact.
CO|Production Order Cost & Variance|Analyze actual manufacturing cost against standard.|Produce a batch of 10 {product} units.|WIP, variance and settlement accounted for as applicable.
Plan production~Production~Planner~Create order with planned quantity and cost.~Production order~AUFK, AFKO, AFPO~Routing and BOM validated.
Consume & confirm~Warehouse~Production supervisor~Issue components, confirm activity and receive finished goods.~Material / activity documents~MATDOC, AFRU, ACDOCA~Check yield and scrap.
Calculate close~Controlling~Cost analyst~Calculate WIP/variance or event-based postings depending on setup.~Variance report~ACDOCA; period-end or event-based costing~Review actual vs target costs.
Settle order~Finance~Controller~Settle remaining costs to appropriate receiver.~Settlement journal~ACDOCA, COBRB~Order balances and status checked.
CO|Margin Analysis (CO-PA)|Explain contribution margin by market segment.|Sell {product} for $12,000 with $8,000 cost.|Illustrative gross margin $4,000 before other costs.
Derive characteristics~Sales~Sales analyst~Determine customer, product and market segment.~Profitability segment~ACDOCA profitability fields, derivation rules~Check characteristic derivation.
Post revenue & COGS~Finance~GL accountant~Capture revenue and cost in universal journal.~Margin journal~ACDOCA; SD account determination~Revenue and COGS reconciled.
Analyze contribution~Reporting~Business controller~Slice margin by customer, product and region.~Margin analysis report~ACDOCA; analytical CDS queries~Distinguish gross margin from contribution margin.
CO|Allocations & Assessments|Distribute shared service costs to receivers.|Allocate $9,000 IT costs by agreed usage factors.|Receiver costs reflect allocation drivers.
Define drivers~Controlling~CO analyst~Define sender, receiver and tracing factors.~Allocation cycle~Universal Allocation or classic cycle apps~Check driver totals and segments.
Simulate allocation~Reporting~Controller~Preview allocation and exception list.~Simulation result~Allocation run context, ACDOCA actuals~Check sender and receiver scope.
Execute & reconcile~Finance~CO accountant~Post allocation entries and review balance.~Allocation journal~ACDOCA; applicable allocation apps~Total debit equals credit.
CO|Activity Type Planning & Allocation|Value internal work performed for other cost objects.|Workshop provides 40 hours at $75 per hour.|$3,000 allocated to receiver cost object.
Plan activity~Controlling~CO planner~Maintain activity type, quantity and rate.~Activity plan~CSLA, CSKS, KP26 in classic setup~Rate unit and period.
Confirm activity~Production~Supervisor~Record actual 40 hours against receiver.~Activity confirmation~AFRU where production-related; allocation app~Receiver and quantity approved.
Post & analyze~Finance~CO accountant~Allocate $3,000 and analyze actual activity cost.~Allocation journal~ACDOCA; activity allocation~Check sender/receiver balances.
CO|Material Ledger & Actual Costing|Calculate actual material cost at period end.|Actual component costs differ from standard price.|Actual price and inventory/consumption adjustments if configured.
Collect movements~Warehouse~Cost analyst~Collect receipts, issues and price differences.~Material ledger data~MATDOC, ACDOCA, CKMLHD~Reconcile movements and values.
Calculate actual price~Controlling~ML accountant~Run actual costing for selected materials and period.~Actual costing run~CKMLCP where available; ML documents~Review multilevel variances and errors.
Post closing~Finance~Cost controller~Post configured revaluation and close material ledger period.~Closing journal~ACDOCA, ML records~Inventory and consumption reconciliation.
CO|Planning & Budget Control|Compare planned spend with actual and enforce controls where supported.|Approve a $100,000 annual operating plan.|Plan-versus-actual visibility and budget exceptions.
Build plan~Controlling~FP&A analyst~Create cost center and account plans.~Plan version~ACDOCP; planning integration~Planning dimensions and version.
Monitor actuals~Finance~Controller~Compare postings to planned values.~Variance dashboard~ACDOCA, ACDOCP~Distinguish plan from hard budget availability control.
Review exceptions~Reporting~Budget owner~Investigate overspend or use configured budget control on relevant objects.~Action plan~Budget/AVC configuration by object and deployment~Approved corrective action.
SD|Order to Cash|Sell, ship, bill and collect customer payment.|{customer} orders 10 {product} units at $1,200 each; $800 unit cost, no tax.|$12,000 cash collected; $4,000 illustrative gross margin.
Customer inquiry~Sales~Sales representative~Capture demand and confirm product and customer requirements.~Inquiry / quotation~VBAK, VBAP; VA11 / VA21 where supported~Price validity and customer master.
Sales order~Sales~Order specialist~Create order for $12,000; check availability and credit if configured.~Sales order 5000001001~VBAK, VBAP, VBEP, PRCD_ELEMENTS; VA01~ATP, pricing and credit status.
Delivery & picking~Warehouse~Warehouse operator~Create outbound delivery, pick 10 units and prepare shipment.~Delivery 8000001001~LIKP, LIPS; VL01N / EWM if used~Picking quantity and batch checks.
Post goods issue~Dispatch~Shipping clerk~Ship goods; debit COGS $8,000 and credit inventory $8,000.~Material document 4900001001~MATDOC, ACDOCA, LIKP; PGI~Movement and accounting status.
Billing~Billing~Billing specialist~Bill $12,000; debit receivables and credit revenue.~Billing 9000001001~VBRK, VBRP, BKPF, ACDOCA; VF01~Billing relevance and account determination.
Cash receipt~Banking~AR accountant~Receive $12,000 and clear customer receivable.~Clearing 2000001001~FEBKO, FEBEP, BKPF, ACDOCA; F-28~Document flow and clearing verified.
SD|Quotation to Order|Convert approved offers into customer commitments.|Quote {customer} for {product}.|Sales order references accepted quotation.
Prepare quote~Sales~Sales representative~Create quotation with validity and price.~Quotation~VBAK, VBAP, PRCD_ELEMENTS; VA21~Check conditions and validity.
Negotiate & approve~Sales~Account manager~Confirm agreed quantities, terms and discounts.~Accepted offer~Sales document status and approval workflow~Discount authorization.
Create order~Sales~Order specialist~Reference quotation in order and check schedule lines.~Sales order~VBAK, VBAP, VBEP, VBFA; VA01~Copy control and document flow.
SD|Pricing & Condition Technique|Determine accurate order price and discounts.|List price $1,200, approved discount 10%, net $1,080 before tax.|Correct net value and pricing trace.
Maintain conditions~Sales~Pricing specialist~Set condition records and access keys.~Condition record~KONH, KONP, generated A-tables; VK11~Validity and currency.
Determine price~Sales~Order specialist~Determine pricing procedure and apply condition sequence.~Order pricing~PRCD_ELEMENTS, VBAK, VBAP~Review exclusion, scales and manual conditions.
Review billing price~Billing~Billing specialist~Check pricing type and copy control on billing.~Billing pricing~VBRK, VBRP, PRCD_ELEMENTS~Net price matches policy.
SD|Availability & Backorder Processing|Promise realistic delivery dates.|Only 6 of 10 requested units are available now.|Confirmed quantities and delivery dates updated.
Check demand~Sales~Order specialist~Request 10 units with desired date.~Schedule line~VBEP; ATP check~Plant, scope and check rule.
Confirm supply~Planning~Supply planner~Confirm 6 now and remaining 4 on future supply if possible.~Confirmation schedule~VBEP; aATP where licensed/configured~Avoid overcommitment.
Reprioritize~Planning~ATP analyst~Run backorder processing when appropriate and communicate new dates.~Updated confirmation~aATP BOP apps where supported~Priority and customer commitments reviewed.
SD|Shipping & Transportation|Move finished goods to customer.|Ship 10 units of {product} to {customer}.|Delivery shipped and goods issue recorded.
Plan delivery~Warehouse~Shipping planner~Create delivery and determine shipping point.~Outbound delivery~LIKP, LIPS; VL01N~Route and delivery due dates.
Pick & pack~Warehouse~Warehouse operator~Pick stock and pack handling units if used.~Picking / packing evidence~LIKP, LIPS, VEPO, VEKP where applicable~Quantity and packaging verified.
Dispatch~Dispatch~Shipping clerk~Post goods issue and hand over shipment to carrier.~Shipment / PGI~MATDOC, ACDOCA; TM freight order if integrated~Shipment status and inventory reduction.
SD|Billing & FI Integration|Convert fulfilled sales into financial postings.|Bill {customer} $12,000 excluding tax.|Billing and FI documents linked.
Select billable item~Billing~Billing clerk~Select order or delivery according to billing relevance.~Billing due list~VBAK, VBAP, LIKP, LIPS~Billing block and completeness.
Create billing~Billing~Billing specialist~Create billing document with pricing and tax.~Billing document~VBRK, VBRP, PRCD_ELEMENTS; VF01~Copy control and billing type.
Transfer to FI~Finance~GL accountant~Determine accounts; post receivable and revenue.~Accounting document~BKPF, ACDOCA; VKOA in supported deployments~Accounting status and account determination.
SD|Returns & Refunds|Reverse sales for accepted returned goods.|Customer returns 2 of 10 sold units.|Stock and credit adjusted according to inspection and policy.
Authorize return~Customer service~Returns specialist~Create return order referencing original sale.~Return order~VBAK, VBAP, VBFA~Return reason and eligibility.
Receive & inspect~Warehouse~Quality inspector~Receive and determine stock disposition.~Return delivery~LIKP, LIPS, MATDOC; inspection if configured~Condition and quantity.
Credit customer~Billing~Billing specialist~Create credit memo for accepted refund quantity.~Credit billing~VBRK, VBRP, ACDOCA~Credit amount and original reference.
SD|Credit Management|Control credit risk before fulfilling orders.|{customer} places an order exceeding its credit limit.|Order released or blocked by authorized credit manager.
Maintain exposure~Credit office~Credit analyst~Maintain business partner credit segment and limit.~Credit master~UKMBP_CMS, UKMBP_CMS_SGM; UKM_BP where supported~Risk class and limit.
Check order~Sales~Order specialist~Check exposure and order amount.~Credit check result~Sales document status; FSCM credit management~Relevant check rule.
Review & release~Credit office~Credit manager~Review blocked document and approve or reject.~Credit decision~Documented credit decision apps~Segregation of duties.
SD|Third-party Sales|Fulfill customer order through external supplier.|{supplier} ships {product} directly to {customer}.|Supplier invoice and customer billing reconciled.
Create sales order~Sales~Order specialist~Use configured third-party item category and schedule line.~Sales order / purchase requisition~VBAK, VBAP, VBEP, EBAN~Third-party determination.
Procure externally~Procurement~Buyer~Convert requisition to PO and supplier fulfills order.~Purchase order~EKKO, EKPO, EKBE~Supplier delivery confirmation.
Verify & bill~Billing~Billing specialist~Post supplier invoice and create customer billing per configuration.~Supplier / customer invoices~RBKP, RSEG, VBRK, VBRP, ACDOCA~Billing quantity basis verified.
SD|Intercompany Sales|Fulfill sales across legal entities.|Selling company sells goods shipped by affiliate plant.|Customer invoice and intercompany charges posted.
Create order~Sales~Order specialist~Create order with supplying plant in another company code.~Sales order~VBAK, VBAP; enterprise structure~Selling and delivering entities confirmed.
Deliver goods~Dispatch~Shipping clerk~Supplying company ships to customer and posts goods issue.~Delivery~LIKP, LIPS, MATDOC, ACDOCA~Plant and legal ownership.
Bill both relationships~Billing~Billing specialist~Create customer invoice and applicable intercompany billing.~Billing documents~VBRK, VBRP, ACDOCA; process-specific setup~Reconcile both companies; advanced variants differ.
SD|Consignment|Manage customer-held stock until consumption.|Stock 10 units at customer; customer consumes 4.|Consumed goods billed, remaining stock tracked.
Fill-up~Warehouse~Shipping clerk~Transfer goods to customer consignment stock.~Consignment fill-up~VBAK, LIKP, MATDOC~Stock ownership retained.
Issue~Sales~Order specialist~Record customer consumption of 4 units.~Consignment issue~VBAK, LIKP, MATDOC~Consumption confirmed.
Bill & reconcile~Billing~Billing specialist~Bill consumed quantity and review remaining stock.~Billing document~VBRK, VBRP, ACDOCA~Six units remain in simplified scenario.
SD|Sales Contracts & Scheduling Agreements|Manage long-term customer commitments.|{customer} agrees to buy 100 units over a year.|Call-offs and remaining commitments visible.
Create agreement~Sales~Account manager~Maintain quantity/value or scheduling agreement with validity.~Outline agreement~VBAK, VBAP, VBEP; VA41 / VA31~Target quantity and dates.
Release demand~Planning~Order specialist~Create release order or schedule lines depending on agreement type.~Release / schedule~VBFA, VBAK, VBEP~Cumulative quantities.
Fulfill & monitor~Dispatch~Sales analyst~Deliver, bill and monitor remaining agreement commitments.~Consumption report~LIKP, VBRK, VBFA~Do not confuse contract call-offs with scheduling agreement releases.
SD|Debit / Credit Memo Processing|Adjust commercial charges after billing.|A $500 billing adjustment is approved.|Corrected customer receivable and revenue.
Request adjustment~Customer service~Account manager~Create debit or credit memo request with reason and reference.~Memo request~VBAK, VBAP, VBFA~Approval and billing block.
Approve & bill~Billing~Billing specialist~Release request and create appropriate memo.~Billing memo~VBRK, VBRP; VF01~Correct pricing and sign.
Post to FI~Finance~AR accountant~Transfer correction and reconcile customer balance.~FI journal~ACDOCA, BKPF~Original invoice and memo linked.
SD|Free-of-Charge Delivery|Deliver authorized replacement or sample stock.|Send one approved sample of {product}.|Stock reduced; no customer revenue for free item.
Authorize sample~Sales~Sales representative~Create free-of-charge order with reason.~Free order~VBAK, VBAP; item category setup~Approval and pricing relevance.
Deliver~Warehouse~Shipping clerk~Pick and post goods issue.~Delivery / material document~LIKP, LIPS, MATDOC~Quantity and stock verified.
Review accounting~Finance~Controller~Check inventory expense and any tax treatment.~Cost journal~ACDOCA; account determination~No unintended billing.
RAR|Contract to Revenue Recognition|Separate billing from earned revenue under applicable policy.|{customer} buys a $12,000 bundle: product SSP $10,000 and 12-month service SSP $5,000.|Allocate $8,000 to product and $4,000 to service; recognize on fulfillment.
Capture order RAI~Sales~Order specialist~Send operational order revenue accounting item (RAI) to revenue accounting.~Order RAI~RAR inbound processing; Manage Revenue Accounting Items~Validate source identifiers and accounting principle.
Create contract & POBs~Revenue office~Revenue accountant~Identify distinct product and service performance obligations (POBs).~Revenue accounting contract~RAR contract management; FARR* objects vary by release~Review distinct obligations and contract criteria.
Allocate price~Revenue office~Revenue analyst~Allocate $12,000 by relative SSP: $8,000 product and $4,000 service.~Allocation schedule~RAR SSP determination / BRFplus where configured~SSP basis and allocation exceptions.
Fulfillment~Dispatch~Service manager~Recognize product upon control transfer and service over time as appropriate.~Fulfillment RAI / schedule~RAR fulfillment processing; operational delivery events~Evidence of satisfaction.
Billing & contract balance~Billing~Billing specialist~Ingest $12,000 billing event; distinguish invoiced from recognized amount.~Invoice RAI~RAR invoice inbound; VBRK, VBRP if SD source~Reconcile billing with contract.
Post period revenue~Finance~Revenue accountant~Post revenue and contract asset/liability movements; service $333.33 per month with rounding adjustment.~Revenue posting~RAR posting runs, BKPF, ACDOCA~Reconcile postings and contract balances.
RAR|Inbound Revenue Accounting Items|Validate and process operational events.|An order, invoice and fulfillment event arrive from source system.|RAIs processed or routed for correction.
Receive events~Integration~Integration analyst~Receive source events with stable references and item categories.~RAI inbound queue~RAR inbound interfaces; RAI classes~Mandatory fields and uniqueness.
Validate & enrich~Revenue office~Revenue analyst~Validate and derive relevant revenue attributes.~Validated RAIs~Manage Revenue Accounting Items; BRFplus where used~Error items reviewed.
Create/update contract~Revenue office~Revenue accountant~Process valid events in contract management.~Contract update~RAR contract/POB objects; release-specific~Reconcile processed items to contract.
RAR|Standalone Selling Price Allocation|Allocate contract consideration to distinct obligations.|SSPs $10,000 and $5,000; transaction price $12,000.|Relative allocation $8,000 and $4,000.
Determine SSP~Revenue office~Pricing analyst~Determine observable or estimated SSP for each obligation.~SSP evidence~RAR SSP rules / BRFplus where configured~Approved methodology.
Allocate~Revenue office~Revenue accountant~Apply relative SSP or authorized policy exception.~Allocation result~RAR allocation engine and contract details~Total allocation equals transaction price.
Review~Audit~Revenue controller~Validate allocation and exception documentation.~Allocation signoff~Revenue accounting contract UI~Accounting policy approval.
RAR|Point-in-Time Recognition|Recognize revenue when control transfers.|Deliver a {product} allocated $8,000.|$8,000 revenue recognized when criteria met.
Identify obligation~Revenue office~Revenue accountant~Set fulfillment type based on approved policy.~POB~RAR POB type and fulfillment configuration~Control transfer criteria.
Receive fulfillment~Dispatch~Shipping clerk~Record delivery/acceptance event supporting satisfaction.~Fulfillment event~Fulfillment RAI; LIKP/LIPS if SD source~Evidence and date.
Recognize & post~Finance~Revenue accountant~Calculate and post satisfied obligation revenue.~Revenue journal~RAR posting run, ACDOCA~Recognized amount and period.
RAR|Over-Time Recognition|Recognize service revenue over delivery period.|$4,000 service obligation over 12 months.|Revenue recognized over time with rounding reconciliation.
Set schedule~Revenue office~Revenue accountant~Define start/end date and measure of progress.~Revenue schedule~RAR time-based fulfillment settings~Policy and service period.
Update progress~Customer service~Service manager~Record elapsed time or progress evidence according to method.~Progress update~RAR fulfillment/schedule processing~Verify service provided.
Post periodic amount~Finance~Revenue accountant~Recognize monthly amount; adjust final period for rounding.~Monthly revenue journal~RAR posting run, ACDOCA~Cumulative recognized amount capped appropriately.
RAR|Contract Modification|Reassess accounting after changed scope or price.|Customer adds service to an existing bundle.|Modification treated according to applicable accounting policy.
Capture change~Sales~Account manager~Record amendment with effective date and consideration.~Changed order RAI~RAR inbound; source contract references~Preserve original history.
Assess treatment~Revenue office~Revenue controller~Determine separate contract, prospective treatment or cumulative catch-up as appropriate.~Modification decision~RAR contract change processing~Policy review, not automatic assumption.
Recalculate & post~Finance~Revenue accountant~Update allocations and revenue schedule; post required differences.~Adjustment posting~RAR contract, ACDOCA~Review cumulative and future revenue.
RAR|Contract Assets & Liabilities|Reconcile recognized revenue against invoicing.|$12,000 billed before full service is provided.|Unearned balance reported as applicable contract liability.
Capture billing~Billing~Billing specialist~Send billing event for $12,000.~Invoice RAI~RAR invoice processing; source billing document~Billing completeness.
Compare recognition~Revenue office~Revenue accountant~Compare cumulative recognized revenue and billing under policy.~Contract balance~RAR contract asset/liability calculation~Separate unconditional receivables where appropriate.
Post & reconcile~Finance~Revenue controller~Post contract-balance movements and reconcile GL.~Revenue journal~RAR posting, ACDOCA~Contract balances tie to financial reporting.
RAR|Period-End Revenue Close|Complete controlled revenue accounting close.|Close monthly contracts and exceptions for {company}.|Revenue postings and reconciliation signed off.
Resolve inbound errors~Integration~Revenue analyst~Review unprocessed RAIs and contract errors.~Exception worklist~Manage Revenue Accounting Items; contract reprocessing~No material missing events.
Calculate revenue~Revenue office~Revenue accountant~Run period calculations and review schedules/balances.~Revenue calculation~RAR revenue processing jobs~Check accounting principles and cutoff.
Post & reconcile~Finance~Revenue controller~Transfer posting results to GL and reconcile contract totals.~Reconciliation pack~RAR reconciliation apps, ACDOCA~Signoff and period controls.
RAR|Revenue Reversal & Cancellation|Correct canceled order, fulfillment or invoice events.|Customer cancels an unfulfilled obligation.|Revenue and contract position adjusted without duplicate events.
Capture cancellation~Sales~Order specialist~Send cancellation referencing original event.~Cancellation RAI~RAR inbound source references~Ensure correct event type.
Reassess contract~Revenue office~Revenue accountant~Update affected obligations and allocations.~Revised contract~RAR contract modification / cancellation processing~Policy and fulfillment status.
Post correction~Finance~Revenue controller~Post applicable reversal or catch-up and reconcile.~Correction journal~RAR posting, ACDOCA~No double reversal.
MIG|Greenfield Data Migration|Load clean business data into a new S/4HANA system.|Migrate {company} masters, open items and balances.|Validated productive opening position.
Scope & extract~Legacy systems~Migration lead~Define in-scope objects, owners and extraction cutoff.~Migration inventory~Migration Cockpit object list; legacy extraction tools~Ownership and retention policy.
Cleanse & map~Data factory~Data steward~Deduplicate and map legacy values to target structures.~Mapping workbook~Migration object templates, mapping tasks~Business owner signoff.
Simulate & load~SAP core~Migration consultant~Execute mock loads in dependency order and correct errors.~Load log~SAP S/4HANA Migration Cockpit / staging or direct transfer where available~No unexplained rejected records.
Reconcile~Audit~Finance lead~Compare counts, balances and sampled document values.~Reconciliation pack~Target master data, ACDOCA, migration logs~Tie totals to approved source.
Cutover~Command center~Cutover manager~Freeze sources, load final delta and obtain go/no-go.~Cutover checklist~Migration Cockpit and project runbook~Rollback and business approval.
MIG|Brownfield System Conversion|Convert an eligible ECC system to S/4HANA.|Convert {company} while retaining supported business history.|Converted, reconciled system ready for operations.
Assess~Legacy systems~Solution architect~Run readiness and simplification analysis; assess add-ons and sizing.~Readiness report~SAP Readiness Check, Maintenance Planner, simplification item checks~Compatibility and approach approved.
Remediate~Development~ABAP lead~Adapt custom code and resolve required data/config prerequisites.~Remediation backlog~ATC, CVI checks, simplification items~No blocking findings.
Convert~SAP core~Basis lead~Rehearse and execute SUM conversion with DMO if appropriate.~Conversion log~SUM, DMO where applicable~Downtime and checkpoints controlled.
Validate~Audit~Test lead~Run regression, reconcile finance and approve system release.~Conversion validation~ACDOCA, business reports, SUM logs~No critical defects or differences.
MIG|Selective Data Transition|Move selected business data with controlled transformation.|Retain required history and selected company codes.|Target data scope reconciled; source retained as required.
Select scope~Legacy systems~Transformation lead~Agree historical periods, entities and retention rules.~Scope matrix~Transition tooling depends on supported approach~Legal and reporting constraints.
Transform~Data factory~Migration architect~Map structures and document relationships with chosen toolset.~Transformation rules~SAP/partner selective transition tooling~Referential integrity.
Rehearse transfer~SAP core~Migration consultant~Execute repeated test cycles and validate timings.~Mock run~Tool-specific logs and target reports~No broken document chains.
Reconcile & switch~Command center~Cutover manager~Execute final transition and business verification.~Go-live signoff~Target reports and control totals~Approved fallback strategy.
MIG|Business Partner / CVI|Harmonize customer and supplier master data.|Convert legacy customer and vendor records into BP model.|Consistent BP roles and linked customer/vendor numbers.
Profile data~Legacy systems~Data steward~Identify duplicates and mandatory-field gaps.~Data quality report~KNA1, LFA1; CVI checks~Number ranges and grouping strategy.
Configure mapping~SAP core~BP consultant~Map account groups to BP groupings and roles.~CVI mapping~BUT000, CVI configuration, CVI_CUST_LINK, CVI_VEND_LINK~Role and number range consistency.
Synchronize & verify~Data factory~Master data lead~Execute supported synchronization or migration and correct errors.~BP records~BUT000, BUT020, KNA1, LFA1; CVI tools~Reconcile links and business roles.
MIG|Finance Opening Balances & Open Items|Establish reconciled financial opening position.|Load approved GL balances and AP/AR open items.|Opening trial balance ties to legacy without double counting.
Prepare balances~Legacy systems~Finance lead~Extract signed-off trial balance and open item details.~Source control totals~Legacy finance reports~Cutoff and currency reconciliation.
Map accounts~Data factory~FI consultant~Map GL, company code and reconciliation accounts.~Mapping rules~Target GL master, BP mapping~Avoid duplicate reconciliation balances.
Load & reconcile~SAP core~Migration consultant~Load in approved sequence and compare totals by currency and ledger.~Opening journal / open items~Migration Cockpit, BKPF, ACDOCA~Zero unexplained reconciliation differences.
MIG|Material & Inventory Migration|Establish accurate opening stock quantities and values.|Migrate 100 units of {product} plus material master.|Stock and valuation match agreed opening position.
Prepare master~Data factory~MM consultant~Map material units, plants and valuation data.~Material load file~MARA, MARC, MBEW~Units, valuation class and material type.
Load stock~Warehouse~Migration consultant~Load opening stock by location, batch and special stock if in scope.~Opening stock documents~MATDOC; migration objects~Physical count and ownership.
Reconcile~Finance~Inventory controller~Compare quantity and inventory value to signed source totals.~Inventory reconciliation~Stock reports, ACDOCA~No unexplained quantity/value differences.
MIG|Fixed Asset Migration|Transfer asset master and takeover values.|Migrate {asset} with acquisition and accumulated depreciation.|Net book value and future depreciation consistent.
Extract register~Legacy systems~Asset accountant~Extract asset history and takeover values.~Asset register~Legacy asset reports~Cutoff and depreciation areas.
Map & load~Data factory~FI-AA consultant~Load master and applicable legacy values through supported migration objects.~Asset master / values~ANLA, ANLB, ACDOCA~Transfer date and transaction type.
Validate depreciation~Finance~Asset controller~Reconcile APC, accumulated depreciation and future forecast.~Asset reconciliation~Asset history sheet, ACDOCA~Net book values match.
MIG|Custom Code & Integration Remediation|Adapt custom developments and interfaces to S/4HANA.|Assess ABAP reports and external feeds.|Remediated and regression-tested integration landscape.
Inventory~Development~ABAP architect~Identify used custom objects and interface dependencies.~Custom code inventory~ATC, usage data where available~Business owner for each object.
Remediate~Development~Developer~Adapt incompatible APIs, data access and extension patterns.~Transport / pull request~ADT, ATC, released APIs/CDS where applicable~Clean-core and security review.
Test & deploy~QA lab~Test lead~Run regression and interface contracts before promotion.~Test evidence~ATC results, integration logs, transport management~No blocking regressions.
MIG|Mock Cutover & Reconciliation|Prove migration can finish inside downtime window.|Run full rehearsal for {company}.|Timed runbook with signed reconciliation and fallback.
Plan sequence~Command center~Cutover manager~Schedule freeze, extraction, loads and validation dependencies.~Cutover runbook~Project task tracker~Owners and time estimates approved.
Execute mock~SAP core~Migration lead~Run representative full-volume rehearsal.~Mock run log~Migration Cockpit/SUM/transition tools as applicable~Measure errors and runtime.
Reconcile & refine~Audit~Business lead~Compare results and improve runbook; rehearse rollback criteria.~Mock signoff~Control totals, defect tracker~Go-live readiness criteria satisfied.
ACT|S/4HANA Implementation: Discover to Hypercare|Deliver a governed S/4HANA transformation.|{company} implements finance, logistics and integrations.|Production live, business stabilized, support ownership transferred.
Discover~Strategy office~Executive sponsor~Define business case, scope, deployment model and success measures.~Business case~SAP Activate roadmap; SAP Digital Discovery Assessment where relevant~Approve value and feasibility.
Prepare~Command center~Project manager~Mobilize team, environments, governance, plan and delivery cadence.~Project charter / RACI~SAP Cloud ALM or project tooling~Kickoff and readiness gate.
Explore~Workshop~Solution architect~Run fit-to-standard workshops, identify gaps and prioritize backlog.~Fit-to-standard backlog~SAP Best Practices, process models~Design decisions signed off.
Realize~Development~Delivery lead~Configure, build extensions, integrate and test in iterations.~Configured solution / RICEFW inventory~Transport tools, ADT, BTP, test management~SIT, UAT and defect readiness.
Deploy~Command center~Cutover manager~Execute cutover, migration, user enablement and go/no-go.~Cutover runbook~Migration tools, Cloud ALM where used~Business go-live approval.
Run & hypercare~Support center~Service manager~Monitor transactions, triage defects and transition to steady-state support.~Hypercare dashboard / handover~Cloud ALM operations or chosen monitoring tools~Exit criteria and ownership accepted.
ACT|Fit-to-Standard & Solution Design|Translate business needs into fit-to-standard scope.|Design order-to-cash for {company}.|Approved process design and prioritized backlog.
Demonstrate standard~Workshop~Functional consultant~Show standard process with sample transaction data.~Workshop record~SAP Best Practices / SAP Signavio content where used~Business participation.
Identify deltas~Workshop~Business process owner~Capture statutory, integration and critical business gaps.~Delta backlog~Cloud ALM requirements or project tracker~Avoid unnecessary customization.
Decide & approve~Strategy office~Solution architect~Evaluate standard, configuration and extension options.~Design decision / backlog~Architecture decision records, FSD/TSD as project uses~Scope and owner approved.
ACT|RICEFW Delivery Lifecycle|Build and govern required custom objects.|Develop an approved supplier payment interface.|Tested and documented object promoted through landscape.
Specify~Workshop~Functional consultant~Define requirement, acceptance criteria and mapping.~FSD / requirement~RICEFW inventory; Cloud ALM or chosen tracker~Business signoff.
Design & build~Development~Technical consultant~Create technical design and implement approved solution.~TSD / development object~ADT, BTP, transport tools~Code review and clean-core assessment.
Test~QA lab~Test analyst~Unit test, integration test and resolve defects.~Test evidence~Test management, ATC, interface monitor~Acceptance criteria met.
Promote~SAP core~Release manager~Move approved transport and verify target settings/deployment.~Release record~CTS/gCTS/Cloud Transport Management where relevant~Dependencies and configuration verified.
ACT|Testing: Unit, SIT, UAT & Regression|Prove business processes and integrations work.|Test procurement, sales and finance end to end.|Approved test evidence and defect disposition.
Prepare tests~QA lab~Test lead~Define test cases, data and traceability.~Test plan~Cloud ALM test management or equivalent~Coverage and roles.
Execute unit & SIT~Development~Test analyst~Test components and integrated business journeys.~Execution evidence~Unit tests, integration logs, test cases~Defects recorded and retested.
Run UAT & regression~QA lab~Business process owner~Validate user scenarios and impacted existing processes.~UAT signoff~Test management, defect backlog~Critical defects resolved or accepted.
ACT|Security Roles & Authorization|Provide least-privilege access to business users.|Enable AP clerk and approver with separated duties.|Approved roles and access validated.
Design roles~Strategy office~Security architect~Map business roles to tasks and SoD requirements.~Role matrix~PFCG for supported systems; business roles/catalogs~Least privilege and SoD.
Build & provision~SAP core~Security consultant~Create roles and assign test users.~Role assignment~AGR* tables in ABAP role model; IAM apps in public cloud~Approved assignment.
Test & approve~QA lab~Business owner~Test positive and negative authorization cases.~Access signoff~SU53 / authorization traces where available~No unauthorized sensitive activity.
ACT|Cutover & Go-Live Governance|Switch business operations with controlled risk.|Move {company} to productive S/4HANA.|Authorized go-live or controlled fallback.
Prepare runbook~Command center~Cutover manager~Sequence freezes, imports, migration and validation.~Integrated runbook~Task tracker, migration and transport plans~Dependencies and fallback reviewed.
Execute cutover~SAP core~Basis lead~Freeze, deploy, migrate and verify technical readiness.~Execution log~Transport tools, migration logs, monitoring~Checkpoints and incident escalation.
Go/no-go~Strategy office~Executive sponsor~Review reconciliations, defects and business readiness.~Decision record~Go-live checklist~Authorized decision and communication.
ACT|Hypercare & Support Transition|Stabilize production after go-live.|Monitor the first weeks of business transactions.|Support ownership and exit criteria signed off.
Monitor~Support center~Support analyst~Track business transactions, interfaces and job failures.~Hypercare dashboard~Cloud ALM operations / application logs~Critical monitoring and SLA.
Triage & resolve~Development~Incident manager~Prioritize incidents, fix safely and verify business outcomes.~Incident / fix evidence~Ticketing, transports, regression tests~No uncontrolled production changes.
Hand over~Support center~Service manager~Transfer documentation, known issues, ownership and SLAs.~Support handover~Runbook, knowledge base~Business accepts exit criteria.
ACT|Change Management & User Enablement|Prepare people for the new business processes.|Train AP, sales and warehouse teams.|Users ready for go-live and support channels known.
Assess impact~Strategy office~Change lead~Map roles, process changes and stakeholder impacts.~Impact assessment~Change management plan~Business champions assigned.
Train & practice~Workshop~Trainer~Deliver role-based scenarios and guided practice.~Training completion~Training system, process guides~Competency and access verified.
Measure readiness~Command center~Change manager~Assess readiness, communicate cutover and support paths.~Readiness signoff~Readiness dashboard~Escalate material gaps.
X|Purchase Requisition to Purchase Order|Convert approved demand into supplier commitments.|Request 10 {product} units from {supplier}.|Approved purchase order issued.
Request~Procurement~Requester~Create purchase requisition with quantity and need date.~Purchase requisition~EBAN; ME51N / Fiori apps~Account assignment and budget.
Source & approve~Procurement~Buyer~Select supplier and obtain approval.~Approved requisition~Source list/info records; workflow~Supplier and price policy.
Order~Procurement~Buyer~Create and transmit purchase order.~Purchase order~EKKO, EKPO; ME21N~Output and terms verified.
X|Inventory Transfer & Physical Inventory|Keep stock location and counted quantities accurate.|Transfer 10 units between locations and count remaining stock.|Stock balances reflect authorized movements and counts.
Transfer stock~Warehouse~Inventory clerk~Post transfer using configured movement type.~Material document~MATDOC; MIGO / stock transfer apps~Plant and location validity.
Count stock~Warehouse~Inventory counter~Create physical inventory document and enter count.~Count document~IKPF, ISEG; inventory apps~Independent count and cutoff.
Post difference~Finance~Inventory controller~Approve and post count difference.~Adjustment journal~MATDOC, ACDOCA~Variance approval and reconciliation.
X|Plan to Produce|Turn demand into manufactured inventory.|Manufacture 10 {product} units at {plant}.|Finished goods received and production cost captured.
Plan demand~Planning~MRP planner~Run planning to generate supply proposals.~Planned order~PLAF, MD04 / MRP Live~Material availability and lead time.
Release production~Production~Production planner~Convert planned order, schedule and release production order.~Production order~AUFK, AFKO, AFPO~BOM and routing checks.
Issue & confirm~Production~Shop supervisor~Consume material and confirm operations.~Material/confirmation records~MATDOC, AFRU~Yield and scrap reviewed.
Receive & settle~Warehouse~Cost controller~Receive finished stock and perform applicable cost closing.~Goods receipt / cost journal~MATDOC, ACDOCA~Quantity and cost reconciliation.
X|Quality Inspection|Decide disposition of received or produced goods.|Inspect incoming {product} batch.|Stock released or rejected with inspection evidence.
Create inspection lot~Warehouse~Quality technician~Trigger inspection based on configured inspection type.~Inspection lot~QALS~Sampling and inspection plan.
Record results~Quality lab~Inspector~Record characteristics and defects.~Results~QAMR, QASE where applicable~Specification limits.
Usage decision~Quality lab~Quality manager~Accept or reject and post stock movement if required.~Usage decision~QAVE, MATDOC~Traceability and authorization.
X|Maintenance Order to Completion|Plan and execute equipment maintenance.|Service {asset} to avoid downtime.|Equipment restored and maintenance cost captured.
Notify~Maintenance~Operator~Create maintenance notification for identified issue.~Notification~QMEL; maintenance apps~Priority and equipment reference.
Plan order~Maintenance~Maintenance planner~Plan labor, materials and release order.~Maintenance order~AUFK, AFIH, AFVC~Safety and resource readiness.
Execute & settle~Production~Technician~Confirm work, consume materials and close/settle order.~Confirmation / cost journal~AFRU, MATDOC, ACDOCA~Technical completion and cost review.
X|Project System / WBS Cost Control|Plan and monitor project delivery cost.|Deliver a facility upgrade at {plant}.|Project milestones and actual cost tracked.
Structure project~Strategy office~Project manager~Create project and WBS elements with responsibility.~Project structure~PROJ, PRPS; CJ20N where available~Hierarchy and dates.
Plan & execute~Procurement~Project controller~Assign procurement and costs to relevant WBS.~Commitments / actuals~EKKO, EKPO, ACDOCA~Budget and milestone review.
Settle & close~Finance~Project controller~Settle eligible costs and close completed project elements.~Settlement journal~COBRA, COBRB, ACDOCA~Approved receiver and final balances.
X|Warehouse Inbound to Outbound|Manage physical warehouse flow.|Receive and ship {product} in a warehouse using EWM if deployed.|Inventory, warehouse tasks and ERP delivery status aligned.
Inbound receiving~Warehouse~Receiving clerk~Receive inbound delivery and create warehouse tasks.~Inbound delivery / task~ERP LIKP, LIPS; EWM /SCWM/* objects by deployment~Quantity and handling unit checks.
Putaway & picking~Warehouse~Warehouse operator~Confirm putaway, then pick outbound demand.~Warehouse task confirmation~EWM warehouse monitor; /SCWM/ORDIM_C where applicable~Bin and stock accuracy.
Goods issue~Dispatch~Shipping supervisor~Pack, stage and post goods issue integrated to ERP.~Outbound delivery / material document~LIKP, LIPS, MATDOC~ERP/EWM synchronization.
FI|Parallel Ledgers & Accounting Principles|Report transactions under different accounting principles.|{company} reports local GAAP and group reporting requirements.|Ledger-specific adjustments reflected in financial statements.
Define ledger scope~Finance~FI architect~Determine leading and non-leading ledger requirements and accounting principles.~Ledger design~Ledger and company code settings; ACDOCA-RLDNR~Currency and principle alignment.
Post operational entries~Finance~GL accountant~Post shared transactions and ledger-specific adjustments where required.~Journal documents~BKPF, ACDOCA; ledger group posting apps~Check ledger group and accounting treatment.
Reconcile & report~Reporting~Controller~Compare ledger balances and explain accounting differences.~Ledger comparison~ACDOCA; financial statement apps~No unexplained differences.
FI|Document Splitting & Segment Reporting|Produce balanced reporting by configured dimensions.|Post a supplier invoice allocated to two profit centers.|Balanced segment/profit-center postings where configured.
Define dimensions~Finance~FI architect~Configure relevant splitting characteristics, business transactions and rules.~Splitting design~Document splitting configuration~Check mandatory and zero-balance characteristics.
Post invoice~Accounts payable~AP accountant~Post multi-assignment expense and supplier lines.~Accounting document~BKPF, ACDOCA, BSEG~Verify inherited and split assignments.
Analyze result~Reporting~Controller~Review journal by configured segment or profit center.~Split journal~ACDOCA-PRCTR, SEGMENT~Verify balance and clearing behavior.
FI|Special G/L & Down Payments|Manage customer or supplier advances separately.|Pay {supplier} a $2,000 advance against future delivery.|Advance cleared against authorized invoice.
Request advance~Procurement~Buyer~Create approved down payment request where used.~Down payment request~Special G/L configuration; BSEG-UMSKZ~Approval and reference.
Post advance~Treasury~AP accountant~Post actual down payment using appropriate special G/L indicator.~Advance journal~BKPF, BSEG, ACDOCA; F-48 where supported~Alternative reconciliation account.
Clear against invoice~Finance~AP accountant~Post final invoice and clear advance according to process.~Clearing document~ACDOCA; F-54 where supported~Avoid double payment.
FI|Dispute Management|Resolve customer deduction or disputed receivable.|{customer} disputes $500 of a $5,000 invoice.|Approved resolution and correct open receivable.
Identify deduction~Banking~Cash application analyst~Match partial payment and identify disputed amount.~Residual item / deduction~AR open items, ACDOCA~Reason code and references.
Create case~Customer service~Dispute specialist~Open dispute and assign investigation owner.~Dispute case~FSCM Dispute Management apps where available~Reason and evidence.
Resolve & clear~Finance~AR accountant~Obtain payment or approve credit adjustment and clear eligible item.~Case resolution~Dispute case; BKPF, ACDOCA~Approval and remaining balance.
FI|Cash Management & Liquidity Forecast|Anticipate short-term cash needs.|Forecast expected receipts and supplier payments for {company}.|Liquidity outlook and funding decision.
Gather flows~Treasury~Cash analyst~Collect forecast-relevant bank, AR, AP and other flows.~Cash flow dataset~One Exposure from Operations; FQM_FLOW where applicable~Source completeness and dates.
Analyze positions~Reporting~Treasury analyst~Compare cash position and forecast by currency and bank account.~Liquidity forecast~Cash Management apps~Distinguish actual cash from planned flows.
Decide funding~Treasury~Treasurer~Identify potential funding gap and plan action.~Funding decision~Treasury workflow / cash planning~Authorization and risk checks.
FI|Recurring Journal Entries|Automate predictable accounting postings.|Post $1,000 rent every month.|Recurring postings generated and reconciled.
Define template~Finance~GL accountant~Maintain recurring posting data and schedule.~Recurring journal template~Recurring journal entry apps / FBD1 where supported~Account, validity and dates.
Execute scheduled run~Finance~GL accountant~Generate due recurring journal entries.~Posted journals~BKPF, ACDOCA; recurring execution job~Prevent duplicates and review failures.
Reconcile~Audit~Controller~Review expected postings against actual periods.~Recurring posting report~ACDOCA; application logs~Correct frequency and completeness.
FI|Group Reporting & Consolidation|Consolidate legal-entity financial results.|{company} consolidates two subsidiaries.|Consolidated group statements with eliminations.
Collect reported data~Reporting~Consolidation accountant~Release or import reported financial data and map consolidation units and FS items.~Reported data~ACDOCU; Group Reporting data collection / release tasks~Data completeness and mapping.
Consolidate~Finance~Group controller~Translate currencies, execute validations and relevant eliminations.~Consolidation task log~Group Reporting data and consolidation monitors~Intercompany and equity controls.
Publish~Reporting~Group accountant~Review consolidated statements and approve reporting package.~Consolidated statements~ACDOCU; group reporting apps~Consolidation group and version verified.
CO|Cost Object Settlement & WIP|Close production or project costs under configured costing method.|A cost object has unfinished production and incurred costs.|WIP or settlement posted based on process and policy.
Collect actual costs~Production~Cost accountant~Review materials, activity and overhead costs on object.~Actual cost list~AUFK, ACDOCA~Completeness and status.
Determine WIP / variance~Controlling~CO analyst~Calculate WIP or variance using applicable costing approach.~Closing calculation~Period-end or event-based production costing tools~Verify status, results analysis and rules.
Settle & reconcile~Finance~Controller~Post applicable settlement and reconcile remaining balance.~Settlement journal~COBRA, COBRB, ACDOCA~Approved receiver and ledger effects.
SD|Make-to-Order Sales|Produce a customer-specific product against a sales order.|{customer} requests a configured {product}.|Customer-specific demand fulfilled and billed.
Create order~Sales~Order specialist~Capture customer specifications and relevant requirements type.~Sales order~VBAK, VBAP, VBEP~Item category and requirements class.
Plan & manufacture~Production~Planner~Plan and produce against customer demand where configured.~Production order~PLAF, AUFK, AFKO, MATDOC~Sales order stock and account assignment.
Deliver & bill~Billing~Billing specialist~Deliver completed product and invoice customer.~Delivery / invoice~LIKP, LIPS, VBRK, VBRP, ACDOCA~Check fulfillment and cost flow.
SD|Export Sales & Trade Compliance|Fulfill export order with required trade controls.|{company} exports {product} to an overseas customer.|Approved export shipment and billing evidence.
Capture order~Sales~Export specialist~Record destination, incoterms and customer details.~Export order~VBAK, VBAP; partner and trade data~Commercial terms reviewed.
Screen & document~Dispatch~Trade compliance specialist~Perform applicable trade checks and prepare customs documents.~Compliance decision~International Trade / SAP GTS if integrated~Country-specific requirements and release.
Ship & bill~Billing~Billing specialist~Post goods issue and bill using appropriate tax treatment.~Export invoice~LIKP, LIPS, VBRK, VBRP, ACDOCA~Export evidence and tax policy.
SD|Service Order to Billing|Deliver and bill service work under configured service model.|{customer} requests {service}.|Service confirmed and billable charges invoiced.
Accept request~Customer service~Service coordinator~Capture scope, service product and agreement terms.~Service request / order~S/4HANA Service objects and apps by edition~Entitlement and pricing.
Execute service~Maintenance~Service technician~Perform work and confirm labor and material consumption.~Service confirmation~Service confirmation apps; ACDOCA where posted~Accepted work and quantities.
Bill service~Billing~Billing specialist~Generate billing from eligible service transactions.~Billing document~VBRK, VBRP, ACDOCA where SD billing applies~Billing relevance and acceptance.
RAR|RAR Contract Combination|Determine whether operational contracts should be combined for revenue accounting.|Two related agreements are signed with {customer}.|Revenue accounting contract structure reflects approved policy.
Collect contracts~Sales~Account manager~Capture related operational orders and relationship information.~Order RAIs~RAR inbound reference and source context~Check related parties and timing.
Assess combination~Revenue office~Revenue controller~Evaluate contract combination criteria and configured determination.~Combination decision~RAR contract management and determination rules~Document accounting judgment.
Validate POB structure~Revenue office~Revenue accountant~Review combined contract obligations and allocation if appropriate.~Revenue contract~RAR contract UI~Avoid duplication and reconcile source items.
RAR|RAR Transition & Opening Position|Transition eligible contracts to revenue accounting with reconciled opening balances.|{company} introduces RAR for existing contracts.|Opening RAR position reconciled to approved legacy balances.
Assess population~Legacy systems~Revenue lead~Identify contracts, fulfillment, billing and recognized revenue to transition.~Transition inventory~Source systems and RAR transition scope~Policy and cutoff approved.
Prepare & migrate~Data factory~RAR consultant~Load supported transition data and establish contract/POB state.~Transition results~Release-specific RAR migration/transition tooling~Check historical and remaining values.
Reconcile~Finance~Revenue controller~Compare contract balances and GL opening position; approve transition.~Opening reconciliation~RAR reports, ACDOCA~No double recognition or unexplained differences.
MIG|Open Sales & Purchase Document Migration|Preserve in-flight obligations without duplicating history.|Transfer unfulfilled customer orders and open supplier POs.|Open quantities and commitments match approved source scope.
Extract open documents~Legacy systems~Migration analyst~Select remaining quantities and open values at cutoff.~Open document inventory~Legacy VBAK/VBAP and EKKO/EKPO or source equivalents~Exclude closed quantities.
Map & load~Data factory~Migration consultant~Load supported sales and purchasing objects after master dependencies.~Target documents~Migration Cockpit; VBAK, VBAP, EKKO, EKPO~Status and reference mapping.
Validate operational readiness~SAP core~Business lead~Check open quantities, schedules and subsequent fulfillment.~Reconciliation results~Sales/purchasing reports; VBEP, EKET~No duplicate obligations.
MIG|Data Archiving & Retention Readiness|Manage history and data retention before transition.|Assess historical transactions at {company}.|Agreed retained/archived data and accessible audit evidence.
Assess history~Legacy systems~Data owner~Identify retention requirements and historical data usage.~Retention matrix~Archiving and ILM capabilities as applicable~Legal and audit requirements.
Plan treatment~Data factory~Migration architect~Choose retained, archived or migrated history by object.~Data treatment plan~SAP archiving/ILM and transition tooling~Referential and access requirements.
Validate access~Audit~Compliance lead~Test authorized retrieval and audit reporting.~Retention signoff~Archive information and audit reports~Evidence remains available.
ACT|Integration Architecture & End-to-End Interfaces|Connect business processes with governed external interfaces.|Integrate customer orders and payments with {company}.|Interfaces tested, monitored and owned.
Design interfaces~Workshop~Integration architect~Define system boundaries, contracts and integration patterns.~Interface inventory~SAP Integration Suite / released APIs where applicable~Security and data ownership.
Build & validate~Development~Integration developer~Implement mappings, routing, authentication and error handling.~iFlow / API contract~Cloud Integration, API Management, SAP communication setup~Test replay and idempotency.
Operate & monitor~Support center~Operations analyst~Deploy approved artifacts and monitor business acknowledgments.~Interface monitor~Message monitoring, Cloud ALM or chosen tooling~Environment-specific settings and escalation.
ACT|Landscape & Transport Governance|Promote controlled configuration and development changes.|Move a tested change from DEV to QA and production.|Authorized deployment with verified environment settings.
Plan release~Command center~Release manager~Group transports and dependencies; agree window.~Release plan~CTS, Cloud Transport Management or edition-specific tooling~Approvals and sequencing.
Validate QA~QA lab~Test lead~Import and test target system; verify configuration and deployed artifacts.~QA evidence~Transport logs, test management~No missing dependencies.
Deploy & verify~SAP core~Basis lead~Promote approved release, verify target configuration and smoke tests.~Production release record~Transport/deployment logs, monitoring~Fallback and business signoff.
`;
const CATALOG=[];let cur;for(const line of RAW.trim().split('\n')){if(!line.trim())continue;if(!line.includes('~')){const [module,title,goal,scenario,outcome]=line.split('|');cur={id:module.toLowerCase()+'-'+(CATALOG.filter(p=>p.module===module).length+1),module,title,goal,scenario,outcome,steps:[]};CATALOG.push(cur)}else{const [title,dept,role,action,doc,tech,control]=line.split('~');cur.steps.push({title,dept,role,action,doc,tech,control})}}
