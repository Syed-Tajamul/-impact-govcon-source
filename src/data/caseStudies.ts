export interface CaseStudy {
	number: string;
	title: string;
	industry: string;
	service: string;
	market: string;
	challenge: string;
	solution: string[];
	impact: string[];
	pdfUrl: string;
}

export const caseStudies: CaseStudy[] = [
	{
		number: "Case Study 01",
		title: "Strengthening Federal Proposal Competitiveness",
		industry: "Information Technology",
		service: "Federal Proposal Development",
		market: "Federal Government Contracting",
		challenge:
			"An IT services contractor seeking to expand its federal contracting portfolio faces complex solicitation requirements, limited internal proposal resources, and tight submission deadlines.",
		solution: [
			"Detailed RFP and solicitation analysis.",
			"Compliance matrix development.",
			"Technical and management proposal writing.",
			"Alignment with Section L and Section M requirements, where applicable.",
			"Proposal review and quality assurance.",
			"Submission readiness support.",
		],
		impact: [
			"Improved proposal quality and compliance.",
			"Reduced internal workload.",
			"Stronger competitive positioning.",
			"More efficient proposal development.",
		],
		pdfUrl: "/case/Impact_GovCon_Proposal_Case_Study.pdf",
	},
	{
		number: "Case Study 02",
		title: "Expanding Growth Through Strategic Teaming",
		industry: "Healthcare",
		service: "Strategic Teaming & Subcontracting",
		market: "Federal and SLED Contracting",
		challenge:
			"A growing healthcare services provider seeks to enter the government marketplace but lacks established relationships with prime contractors and visibility into relevant subcontracting opportunities.",
		solution: [
			"Identifying relevant prime contractors.",
			"Analyzing historical government contract awards.",
			"Evaluating potential teaming partners based on capabilities.",
			"Developing targeted outreach strategies.",
			"Supporting subcontracting and partnership discussions.",
		],
		impact: [
			"Access to relevant prime contractor networks.",
			"Increased visibility within the government marketplace.",
			"Stronger strategic partnership opportunities.",
			"A structured business development pipeline.",
		],
		pdfUrl: "/case/Impact_GovCon_Strategic_Teaming_Case_Study.pdf",
	},
	{
		number: "Case Study 03",
		title: "Building a Government-Ready Business",
		industry: "Professional Services",
		service: "Government Contracting Readiness",
		market: "Federal and SLED Contracting",
		challenge:
			"An established commercial business wants to diversify its revenue through government contracting but lacks familiarity with registration requirements, procurement regulations, and opportunity identification.",
		solution: [
			"SAM.gov registration assistance.",
			"Relevant NAICS code identification.",
			"Capability statement development support.",
			"Federal and SLED market research.",
			"Procurement compliance guidance.",
			"Government market entry strategy.",
		],
		impact: [
			"Improved government contracting readiness.",
			"Better understanding of procurement requirements.",
			"Identification of relevant contracting opportunities.",
			"A structured roadmap for entering the government marketplace.",
		],
		pdfUrl: "/case/Impact_GovCon_Government_Readiness_Case_Study.pdf",
	},
	{
		number: "Case Study 04",
		title: "Developing a Competitive Capture Strategy",
		industry: "Technology & Professional Services",
		service: "Capture Management & Bid Strategy",
		market: "Federal Government Contracting",
		challenge:
			"A government contractor struggles to identify opportunities early, assess competitive positioning, and allocate resources effectively across multiple contract pursuits.",
		solution: [
			"Pre-RFP opportunity identification.",
			"Government agency and procurement research.",
			"Historical contract award analysis.",
			"Competitor and incumbent analysis.",
			"Bid/no-bid assessments.",
			"Strategic capture and proposal planning.",
		],
		impact: [
			"Earlier visibility into potential opportunities.",
			"Better-informed pursuit decisions.",
			"Improved allocation of business development resources.",
			"Stronger competitive positioning.",
		],
		pdfUrl: "/case/Impact_GovCon_Capture_Strategy_Book_Meeting.pdf",
	},
];

