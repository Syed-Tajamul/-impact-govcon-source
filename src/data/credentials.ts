import aseanHeadBadge from "../assets/asean-head-badge.png";
import cyberReadinessBadge from "../assets/cyber-readiness-badge.png";
import dcsaTrainingBadge from "../assets/dcsa-training-badge.png";
import ibmSkillsBadge from "../assets/ibm-skills-badge.png";
import jetkingBadge from "../assets/jetking-badge.png";
import pythonCertificatePreview from "../assets/python-101-for-data-science-preview.png";

export interface Credential {
	title: string;
	issuer: string;
	description: string;
	credentialId?: string;
	fileUrl: string;
	previewImg?: string;
	badgeImg?: string;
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
		badgeImg: cyberReadinessBadge.src,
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
		badgeImg: dcsaTrainingBadge.src,
	},
	{
		title: "Python 101 for Data Science",
		issuer: "Cognitive Class",
		description:
			"Introductory Python for data science (PY0101EN), powered by IBM Developer Skills Network. Earned by Junaid Ahmad Jue on February 23, 2020.",
		fileUrl: "/Certifications/python-101-for-data-science.pdf",
		previewImg: pythonCertificatePreview.src,
		badgeImg: ibmSkillsBadge.src,
	},
	{
		title: "Marking Special Categories of Classified Information",
		issuer: "Defense Counterintelligence and Security Agency (CDSE)",
		description:
			"Security classification and information marking awareness.",
		fileUrl:
			"/Certifications/Marking%20Special%20Categories%20of%20Classified%20Information.pdf",
		previewImg: "/Certifications/marking-classified-preview.png",
		badgeImg: dcsaTrainingBadge.src,
	},
	{
		title: "AI Career Readiness Training",
		issuer: "ASEAN Foundation | Supported by LinkedIn",
		description: "AI awareness and digital workforce readiness.",
		fileUrl: "/Certifications/certificate_ai-career-readiness.png",
		previewImg: "/Certifications/certificate_ai-career-readiness.png",
		badgeImg: aseanHeadBadge.src,
	},
	{
		title: "Masters in Network Administration",
		issuer: "Jetking — Computer Hardware & Networking Institute",
		description:
			"Enterprise networking, hardware architecture, and IT infrastructure administration (1st Division).",
		credentialId: "Certificate No: J1535",
		fileUrl: "/Certifications/mudasir-network-administration.jpg",
		previewImg: "/Certifications/mudasir-network-administration.jpg",
		badgeImg: jetkingBadge.src,
	},
];
