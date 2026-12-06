export interface Credential {
	title: string;
	issuer: string;
	description: string;
	credentialId?: string;
	fileUrl: string;
	previewImg?: string;
	plaqueTitle?: string;
	plaqueSubtitle?: string;
}

export const credentials: Credential[] = [
	{
		title: "Cyber Readiness Program",
		issuer: "Cyber Readiness Institute",
		description:
			"Organizational cybersecurity readiness and secure business practices.",
		credentialId: "Credential ID: 28945749701689",
		fileUrl: "/Certifications/28945749701689.pdf",
		previewImg: "/Certifications/cyber-readiness-preview.png",
	},
	{
		title: "DoD Mandatory CUI Training",
		issuer: "Defense Counterintelligence and Security Agency (DCSA)",
		description:
			"Controlled Unclassified Information awareness and safeguarding.",
		fileUrl:
			"/Certifications/DOD%20Mandatory%20Controlled%20Unclassified%20Information%20(CUI)%20Training_page-0001%20(1).jpg.jpeg",
		previewImg:
			"/Certifications/DOD%20Mandatory%20Controlled%20Unclassified%20Information%20(CUI)%20Training_page-0001%20(1).jpg.jpeg",
	},
	{
		title: "Marking Special Categories of Classified Information",
		issuer: "Defense Counterintelligence and Security Agency (CDSE)",
		description:
			"Security classification and information marking awareness.",
		fileUrl:
			"/Certifications/Marking%20Special%20Categories%20of%20Classified%20Information.pdf",
		previewImg: "/Certifications/marking-classified-preview.png",
	},
	{
		title: "AI Career Readiness Training",
		issuer: "ASEAN Foundation | Supported by LinkedIn",
		description: "AI awareness and digital workforce readiness.",
		fileUrl: "/Certifications/certificate_ai-career-readiness.png",
		previewImg: "/Certifications/certificate_ai-career-readiness.png",
	},
	{
		title: "Masters in Network Administration",
		issuer: "Jetking — Computer Hardware & Networking Institute",
		description:
			"Enterprise networking, hardware architecture, and IT infrastructure administration (1st Division).",
		credentialId: "Certificate No: J1535",
		fileUrl: "/Certifications/mudasir-network-administration.jpg",
		previewImg: "/Certifications/mudasir-network-administration.jpg",
	},
];
