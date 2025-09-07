export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  link?: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "AI Development",
    description: "New artificial intelligence solutions including machine learning, natural language processing, and smart automation to change your business processes.",
    icon: "ai",
    link: "/services/ai-development"
  },
  {
    id: 2,
    title: "IT Consulting",
    description: "Expert IT advice to improve your technology setup and business processes with AI-powered ideas.",
    icon: "consulting",
    link: "/services/it-consulting"
  },
  {
    id: 3,
    title: "Web Development",
    description: "Your website is the key part of your company's marketing plan. We build custom web solutions using new technologies.",
    icon: "web",
    link: "/services/web-development"
  },
  {
    id: 4,
    title: "Software Development",
    description: "Custom software solutions made for your business needs, including AI-powered apps and smart systems.",
    icon: "software",
    link: "/services/software-development"
  },
  {
    id: 5,
    title: "QA & Testing",
    description: "Full quality checks and testing services to make sure your software is top-notch, including AI-driven testing automation.",
    icon: "qa",
    link: "/services/qa-testing"
  },
  {
    id: 6,
    title: "Graphic Designing",
    description: "Creative design services to improve your brand look and visual messages.",
    icon: "design",
    link: "/services/graphic-designing"
  },
  {
    id: 7,
    title: "Digital Marketing",
    description: "Smart digital marketing solutions to increase your online presence and grow your business, using AI analytics and automation.",
    icon: "marketing",
    link: "/services/digital-marketing"
  },
  {
    id: 8,
    title: "Staffing",
    description: "Professional staffing services including short-term contracts, trial hires, and permanent jobs for IT experts.",
    icon: "staffing",
    link: "/services/staffing"
  }
];

export default servicesData;
