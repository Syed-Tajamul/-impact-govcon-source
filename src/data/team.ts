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
		role: "Independent Consulting Partner",
		bio: "Founder of Polster Consulting LLC and Independent Consulting Partner with nearly 30 years of experience in business development, capture management, and proposal strategy. His track record includes more than $600 million in contract awards and a 63% proposal win rate. He specializes in using AI and publicly available government data to identify funded programs before RFPs are released, uncover agency problems, and position contractors using his proprietary Find–Shape–Win methodology. Holds a D.Sc. in Operations Research from George Washington University and a master's degree from UC Berkeley.",
		shortBio:
			"Founder of Polster Consulting LLC (~30 yrs GovCon, $600M+ awards, 63% win rate). Uses AI & Find–Shape–Win methodology to shape pre-RFP opportunities. D.Sc. GWU • UC Berkeley.",
		highlights: ["$600M+ Contract Awards", "63% Win Rate", "Find–Shape–Win"],
		img: "/team/robert-polster.jpg",
	},
];
