export interface TeamMemberType {
	name: string;
	role: string;
	bio: string;
	shortBio?: string;
	leadershipVision?: string;
	highlights?: string[];
	img: string;
	linkedin?: string;
	email?: string;
}

export const teamMembers: TeamMemberType[] = [
	{
		name: "Mudassar Malik",
		role: "CEO",
		bio: `Mudassar Malik is a strategic business leader with over 15 years of professional experience in the financial sector, bringing extensive expertise in financial management, business strategy, operational leadership, and organizational development.

His professional journey includes serving as a Finance Manager in the healthcare industry, where he developed strong capabilities in financial planning, budgeting, risk management, financial analysis, and operational efficiency. This experience has shaped his ability to navigate complex business challenges and make informed, strategic decisions.

As CEO of Impact GovCon Solutions LLC, Mudassar leads the company's overall vision, strategic direction, and business development initiatives. He oversees strategic partnerships, client relationships, and market development, with a focus on helping businesses identify government contracting opportunities, strengthen their competitive positioning, and navigate the complexities of the U.S. public procurement landscape.

His expertise spans capture management, opportunity qualification, proposal strategy, market intelligence, targeted lead generation, vendor sourcing, and strategic partnerships.

Driven by a commitment to integrity, transparency, and operational excellence, Mudassar is focused on building meaningful business relationships and delivering strategic support that creates long-term value for clients and partners.`,
		shortBio:
			"With over 15 years of experience in finance, Mudassar leads the company’s strategy, business development, and partnerships in the U.S. government contracting market.",
		leadershipVision:
			"To establish Impact GovCon Solutions LLC as a trusted strategic partner in the U.S. government contracting marketplace, helping businesses navigate opportunities, build stronger market positions, and pursue sustainable growth.",
		highlights: ["Federal Capture & BD", "Proposal Strategy", "Teaming & Partnerships"],
		img: "/team/mudassar.jpg",
		linkedin: "https://www.linkedin.com/in/mudassar-malik-b8006498",
	},
	{
		name: "Mudasir Hafiz",
		role: "Managing Director",
		bio: `Mudasir Hafiz serves as Managing Director at Impact GovCon Solutions LLC, where he plays a key role in leading technical operations, overseeing service delivery, and strengthening the company's operational capabilities. He focuses on aligning technology solutions with business objectives while ensuring efficient execution, dependable delivery, and long-term client value.

With a strong understanding of enterprise technology and IT service delivery, Mudasir specializes in Cloud Solutions, ServiceNow, and Cybersecurity. His approach combines technical direction with operational planning, helping build scalable delivery models and reliable technology capabilities that address evolving business and client requirements.

At Impact GovCon Solutions LLC, he works closely with technical teams, clients, and strategic partners to coordinate resources, enhance delivery processes, and support the successful execution of technology initiatives. He emphasizes structured project management, operational efficiency, service quality, and continuous improvement across the company's technical functions.

Through his leadership and commitment to technical excellence, Mudasir contributes to strengthening the company's technology capabilities and building dependable partnerships that support business growth and successful project delivery.`,
		shortBio:
			"Mudasir leads technical operations and service delivery, with expertise in Cloud Solutions, ServiceNow, and Cybersecurity.",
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
