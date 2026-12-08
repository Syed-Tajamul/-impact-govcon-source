export interface TeamMemberType {
	name: string;
	role: string;
	bio: string;
	shortBio?: string;
	highlights?: string[];
	img: string;
	linkedin?: string;
	email?: string;
}

export const teamMembers: TeamMemberType[] = [
	{
		name: "Mudassar Malik",
		role: "Founder",
		bio: "Mudassar Malik is the Founder of Impact GovCon Solutions LLC, where he helps businesses pursue, compete, and grow in the U.S. government contracting market. His work focuses on federal opportunity research, capture strategy, proposal support, lead generation, teaming, and subcontracting support. With experience across finance, RFP support, and cloud computing, Mudassar brings a practical, business-focused approach to helping contractors move forward with confidence.",
		shortBio:
			"Leads federal opportunity research, capture strategy, proposal support, and strategic teaming—helping contractors compete and grow with confidence.",
		highlights: ["Federal Capture & BD", "Proposal Strategy", "Teaming & Partnerships"],
		img: "/team/mudassar.jpg",
		linkedin: "https://www.linkedin.com/in/mudassar-malik-b8006498",
	},
	{
		name: "Mudasir Hafiz",
		role: "Co-Founder",
		bio: "Mudasir Hafiz leads the technical delivery and operational readiness teams, specializing in Cloud, ServiceNow, and Cybersecurity solutions. His focus on structured delivery ensures partners maintain high standards while benefiting from scalable, reliable capacity.",
		shortBio:
			"Leads operational readiness and technology-driven delivery across Cloud, ServiceNow, and Cybersecurity solutions for public-sector contractors.",
		highlights: ["Cloud & ServiceNow", "Cybersecurity Readiness", "Scalable Delivery"],
		img: "/team/mudasir.jpg",
		linkedin: "https://www.linkedin.com/in/mudasir-hafiz-5430223b0",
	},
	{
		name: "Robert Polster, D.Sc., APMP CF",
		role: "Independent Consultant",
		bio: "Robert Polster is a government contracting growth strategist with <strong class=\"font-bold text-navy\">30+ years</strong> of experience in business development, capture management, and proposal strategy. His track record includes more than $600 million in contract awards and a 63% proposal win rate.\n\nHe specializes in using artificial intelligence and publicly available government information to identify funded government programs before RFPs are released, uncover significant government problems, and position contractors to shape requirements and win contracts before their competitors become aware of the opportunities.\n\nHis proprietary Find–Shape–Win methodology helps government contractors build stronger pipelines, reduce wasted bid and proposal expenditures, improve win rates, and accelerate revenue growth.\n\nRobert holds a Doctor of Science in Operations Research from George Washington University and a master's degree from the University of California, Berkeley.",
		shortBio:
			"Robert Polster is a government contracting growth strategist with <strong class=\"font-bold text-navy\">30+ years</strong> of experience in business development, capture management, and proposal strategy. His track record includes more than $600 million in contract awards and a 63% proposal win rate.",
		highlights: ["$600M+ Contract Awards", "63% Win Rate", "Find–Shape–Win"],
		img: "/team/robert-polster.jpg",
		linkedin: "https://www.linkedin.com/in/wingovernmentcontracts",
	},
];
