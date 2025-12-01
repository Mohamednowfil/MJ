import React from 'react';
import { Briefcase, Code, Globe, Users, FileText, CheckCircle, HeartPulse, HardHat, Cpu, Coffee, Flame, Factory, ShoppingBag, Car, Sprout, Plane, Terminal, Monitor, DollarSign, Calendar } from 'lucide-react';
import { Service, Testimonial, Industry } from './types';

export const COMPANY_NAME = "MJ Global Together";

export const SERVICES: Service[] = [
  {
    id: 'domestic-recruitment',
    title: 'Domestic Recruitment',
    shortDescription: 'Connecting top local talent with leading enterprises.',
    fullDescription: 'Our domestic recruitment service focuses on identifying high-caliber candidates within the country. We specialize in executive search, permanent staffing, and temporary placement solutions tailored to your industry needs.',
    icon: <Users className="w-8 h-8 text-orange-500" />,
    image: 'https://assets.thehansindia.com/h-upload/2022/06/26/1299787-tourism.jpg', // Meeting/Handshake
    features: ['Executive Search', 'Technical Staffing', 'Culture Fit Analysis']
  },
  {
    id: 'international-placement',
    title: 'International Job Placement',
    shortDescription: 'Bridging the gap between global opportunities and skilled professionals.',
    fullDescription: 'We open doors to global careers. Our international placement team handles everything from visa processing guidance to pre-departure orientation, ensuring a smooth transition for candidates and compliance for employers.',
    icon: <Globe className="w-8 h-8 text-blue-600" />,
    image: 'https://media.istockphoto.com/id/577966074/photo/background-of-different-colorful-national-flags-of-the-world-collage.jpg?s=612x612&w=0&k=20&c=vU3QA66xbDw5u_uyYjc2DFYrikLM--QDEksDdlMy8qQ=', // Diverse Collection of International Flags
    features: ['Visa Assistance', 'Global Network', 'Relocation Support'],
    insights: {
      title: "Global Opportunity Landscape",
      description: "Current market analysis shows a surge in demand for skilled workers across North America, Europe, and the Middle East.",
      stats: [
        { label: "Visa Success", value: "98%" },
        { label: "Avg Processing", value: "60 Days" },
        { label: "Partner Companies", value: "200+" }
      ],
      trendingList: [
        "Healthcare Professionals in UK (NHS)",
        "Tech Specialists in Canada",
        "Construction Managers in UAE",
        "Mechanical Engineers in Germany"
      ]
    }
  },
  {
    id: 'it-training',
    title: 'Advanced IT Training',
    shortDescription: 'Upskilling professionals with industry-ready tech skills.',
    fullDescription: 'Our IT Coaching division offers intensive training programs in Full Stack Development, Data Science, AI/ML, and Cloud Computing. We provide hands-on coding experience, real-world projects, and placement assistance for aspiring tech professionals.',
    icon: <Code className="w-8 h-8 text-green-600" />,
    image: 'https://3.imimg.com/data3/HK/TC/MY-9958184/computer-it-training-net-sql-server-android-database-500x500.jpg', // Coding Team
    features: ['Live Coding Sessions', 'Real-time Projects', 'Certification Support'],
    insights: {
      title: "Tech Skill Demand",
      description: "The tech industry is evolving rapidly. Our curriculum is constantly updated to match the latest frameworks and industry requirements.",
      stats: [
        { label: "Trainees Placed", value: "85%" },
        { label: "Courses Offered", value: "15+" },
        { label: "Avg Salary Hike", value: "40%" }
      ],
      trendingList: [
        "MERN Stack Development",
        "Python for Data Science",
        "AWS Cloud Architect",
        "DevOps Automation"
      ]
    }
  },
  {
    id: 'hr-outsourcing',
    title: 'HR Outsourcing',
    shortDescription: 'Streamlining your HR operations for maximum efficiency.',
    fullDescription: 'Focus on your core business while we handle your HR functions. Our outsourcing services cover payroll management, compliance, employee relations, and performance management systems.',
    icon: <Briefcase className="w-8 h-8 text-purple-600" />,
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop', // Office Discussion
    features: ['Payroll Management', 'Compliance Audit', 'Employee Relations']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "HR Director, TechFlow",
    text: "MJ Global Together transformed our hiring process. Their understanding of the international talent pool is unmatched.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&q=80"
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Java Developer",
    text: "The Full Stack Java course at MJ Global was a game-changer. The practical training helped me crack an interview with a top MNC in Bangalore.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80"
  },
  {
    id: 3,
    name: "Amara Patel",
    role: "Operations Manager",
    text: "Professional, efficient, and genuinely caring. They found me a role that perfectly aligned with my career goals.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&q=80"
  },
  {
    id: 4,
    name: "David Okonjo",
    role: "Software Engineer",
    text: "The relocation support was incredible. From visa processing to finding accommodation, MJ Global made my move to Canada seamless.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&q=80"
  },
  {
    id: 5,
    name: "Karthik Sundaram",
    role: "Data Analyst",
    text: "I was struggling to switch domains. The Data Science bootcamp gave me the confidence and skills I needed to pivot my career successfully.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80"
  },
  {
    id: 6,
    name: "Dr. James Wilson",
    role: "Recruitment Head, UK",
    text: "We love working with MJ Global. Their candidates are always well-prepared and their documentation is impeccable.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80"
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'healthcare',
    title: 'Healthcare & Medical',
    description: 'Recruiting top-tier medical professionals including doctors, nurses, and allied health staff for hospitals globally.',
    fullDescription: 'The healthcare sector demands precision, qualification, and empathy. At MJ Global, we specialize in sourcing licensed medical professionals who meet the rigorous standards of international healthcare facilities. From locum tenens to permanent staffing for major hospitals, our database includes highly qualified personnel ready to deploy.',
    keyRoles: ['Specialist Doctors', 'Registered Nurses (RN/LPN)', 'Radiology Technicians', 'Hospital Administrators', 'Caregivers'],
    icon: <HeartPulse className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'construction',
    title: 'Construction & Engineering',
    description: 'Providing skilled manpower for infrastructure projects, from civil engineers to general laborers.',
    fullDescription: 'Mega-projects require massive, reliable workforces. We have years of experience deploying thousands of skilled and semi-skilled workers for infrastructure, residential, and commercial projects. We handle the vetting of technical skills to ensure safety and efficiency on site.',
    keyRoles: ['Civil Engineers', 'Project Managers', 'Electricians & Plumbers', 'Heavy Machinery Operators', 'Safety Officers'],
    icon: <HardHat className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'it',
    title: 'Information Technology',
    description: 'Connecting tech companies with developers, system admins, and cybersecurity experts.',
    fullDescription: 'In the fast-paced world of IT, finding the right technical stack match is crucial. We recruit global talent for software development, IT infrastructure, and emerging technologies like AI and Blockchain. We assess not just coding skills, but problem-solving abilities.',
    keyRoles: ['Full Stack Developers', 'DevOps Engineers', 'Data Scientists', 'Cybersecurity Analysts', 'IT Support Specialists'],
    icon: <Cpu className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'hospitality',
    title: 'Hospitality & Tourism',
    description: 'Staffing for 5-star hotels, resorts, and restaurants with experienced chefs and service personnel.',
    fullDescription: 'Hospitality is about experience. We source personnel who combine professional skills with the right attitude and language proficiency. Our candidates are placed in luxury hotels, cruise lines, and fine dining establishments around the world.',
    keyRoles: ['Executive Chefs', 'Front Desk Managers', 'Housekeeping Supervisors', 'F&B Managers', 'Event Coordinators'],
    icon: <Coffee className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    description: 'Specialized recruitment for the energy sector, ensuring safety compliance and technical expertise.',
    fullDescription: 'The energy sector operates in challenging environments requiring highly specialized certifications. We understand the nuances of upstream, midstream, and downstream operations and provide vetted professionals for offshore and onshore projects.',
    keyRoles: ['Petroleum Engineers', 'Drilling Supervisors', 'Geologists', 'HSE Advisors', 'Pipeline Technicians'],
    icon: <Flame className="w-10 h-10 text-mj-500" />,
    image: 'https://www.getac.com/content/dam/uploads/2021/12/oilandgas_cover.png'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Logistics',
    description: 'Supply chain management, factory operations, and transport logistics staffing solutions.',
    fullDescription: 'Efficiency is the key to manufacturing. We provide workforce solutions that keep production lines moving and supply chains flowing. From factory floor workers to logistics managers, we cover the entire industrial spectrum.',
    keyRoles: ['Plant Managers', 'Quality Control Inspectors', 'Supply Chain Analysts', 'Warehouse Supervisors', 'Machine Operators'],
    icon: <Factory className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'retail',
    title: 'Retail & FMCG',
    description: 'Staffing solutions for retail chains, supermarkets, and consumer goods distribution.',
    fullDescription: 'The retail landscape requires energetic and customer-focused individuals. We recruit for multinational retail chains and FMCG distributors, ensuring your sales targets are met by a motivated workforce.',
    keyRoles: ['Store Managers', 'Sales Associates', 'Visual Merchandisers', 'Inventory Controllers', 'Regional Managers'],
    icon: <ShoppingBag className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'automotive',
    title: 'Automotive',
    description: 'Engineers, mechanics, and assembly line workers for the automotive industry.',
    fullDescription: 'From manufacturing plants to service centers, the automotive industry needs precision. We source certified mechanics, design engineers, and assembly line specialists for major automotive brands.',
    keyRoles: ['Automotive Engineers', 'Service Technicians', 'Designers', 'Assembly Line Workers', 'Quality Assurance'],
    icon: <Car className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Seasonal and permanent staffing for modern farming and agricultural processing.',
    fullDescription: 'We support the agricultural sector by providing reliable manpower for harvesting, processing, and farm management. We understand the seasonal nature of the industry and provide flexible staffing solutions.',
    keyRoles: ['Agronomists', 'Farm Managers', 'Harvesting Staff', 'Machinery Operators', 'Food Processing Staff'],
    icon: <Sprout className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: 'aviation',
    title: 'Aviation & Aerospace',
    description: 'Cabin crew, ground staff, and maintenance technicians for airlines and airports.',
    fullDescription: 'Safety and service are paramount in aviation. We recruit for airlines and airport operators, finding candidates who meet strict security and safety protocols while delivering exceptional passenger experiences.',
    keyRoles: ['Cabin Crew', 'Ground Handling Staff', 'Aircraft Maintenance Engineers', 'Air Traffic Control Support', 'Customer Service Agents'],
    icon: <Plane className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=2074&auto=format&fit=crop'
  },
  {
    id: 'finance-marketing',
    title: 'Financial & Marketing',
    description: 'Experts in banking, financial analysis, digital marketing, and brand strategy.',
    fullDescription: 'In a data-driven economy, having sharp financial minds and creative marketing strategists is non-negotiable. We source top-tier talent for banking institutions, investment firms, and marketing agencies, covering roles from Financial Analysts to Digital Marketing Managers.',
    keyRoles: ['Financial Analysts', 'Marketing Managers', 'Accountants', 'SEO Specialists', 'Investment Bankers'],
    icon: <DollarSign className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'event-planning',
    title: 'Event Planning',
    description: 'Creative and logistical professionals for corporate events, weddings, and conferences.',
    fullDescription: 'Creating memorable experiences requires meticulous planning and flawless execution. We recruit experienced event planners, coordinators, and production staff who thrive under pressure and have an eye for detail, ensuring your events run smoothly from concept to completion.',
    keyRoles: ['Event Managers', 'Wedding Planners', 'Logistics Coordinators', 'Stage Managers', 'Corporate Event Specialists'],
    icon: <Calendar className="w-10 h-10 text-mj-500" />,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop'
  }
];

export const PARTNERS = [
  // Healthcare
  { id: 1, name: 'MediCare Global', type: 'Healthcare', logo: 'https://ui-avatars.com/api/?name=MG&background=e11d48&color=fff&size=256&rounded=true' },
  { id: 10, name: 'CareFirst', type: 'Healthcare', logo: 'https://ui-avatars.com/api/?name=CF&background=db2777&color=fff&size=256&rounded=true' },
  { id: 15, name: 'SafeHands', type: 'Healthcare', logo: 'https://ui-avatars.com/api/?name=SH&background=059669&color=fff&size=256&rounded=true' },
  { id: 25, name: 'HealthPlus', type: 'Healthcare', logo: 'https://ui-avatars.com/api/?name=HP&background=ef4444&color=fff&size=256&rounded=true' },
  { id: 26, name: 'City Hospital', type: 'Healthcare', logo: 'https://ui-avatars.com/api/?name=CH&background=3b82f6&color=fff&size=256&rounded=true' },
  
  // Construction
  { id: 2, name: 'BuildRight Infra', type: 'Construction', logo: 'https://ui-avatars.com/api/?name=BI&background=d97706&color=fff&size=256&rounded=true' },
  { id: 9, name: 'Summit Groups', type: 'Construction', logo: 'https://ui-avatars.com/api/?name=SG&background=1d4ed8&color=fff&size=256&rounded=true' },
  { id: 16, name: 'BuildMasters', type: 'Construction', logo: 'https://ui-avatars.com/api/?name=BM&background=b45309&color=fff&size=256&rounded=true' },
  { id: 27, name: 'Skyline Corp', type: 'Construction', logo: 'https://ui-avatars.com/api/?name=SC&background=64748b&color=fff&size=256&rounded=true' },
  { id: 28, name: 'Urban Builders', type: 'Construction', logo: 'https://ui-avatars.com/api/?name=UB&background=78716c&color=fff&size=256&rounded=true' },

  // Technology
  { id: 3, name: 'TechNexus', type: 'Technology', logo: 'https://ui-avatars.com/api/?name=TN&background=0D8ABC&color=fff&size=256&rounded=true' },
  { id: 11, name: 'DataFlow', type: 'Technology', logo: 'https://ui-avatars.com/api/?name=DF&background=0891b2&color=fff&size=256&rounded=true' },
  { id: 17, name: 'CloudSystems', type: 'Technology', logo: 'https://ui-avatars.com/api/?name=CS&background=2563eb&color=fff&size=256&rounded=true' },
  { id: 29, name: 'CyberCore', type: 'Technology', logo: 'https://ui-avatars.com/api/?name=CC&background=4f46e5&color=fff&size=256&rounded=true' },
  { id: 30, name: 'Innovate AI', type: 'Technology', logo: 'https://ui-avatars.com/api/?name=IA&background=8b5cf6&color=fff&size=256&rounded=true' },

  // Hospitality
  { id: 4, name: 'Royal Stays', type: 'Hospitality', logo: 'https://ui-avatars.com/api/?name=RS&background=7c3aed&color=fff&size=256&rounded=true' },
  { id: 12, name: 'Urban Eat', type: 'Hospitality', logo: 'https://ui-avatars.com/api/?name=UE&background=ea580c&color=fff&size=256&rounded=true' },
  { id: 18, name: 'EcoFoods', type: 'Hospitality', logo: 'https://ui-avatars.com/api/?name=EF&background=16a34a&color=fff&size=256&rounded=true' },
  { id: 31, name: 'Grand Hotels', type: 'Hospitality', logo: 'https://ui-avatars.com/api/?name=GH&background=fbbf24&color=fff&size=256&rounded=true' },
  { id: 32, name: 'Ocean Resorts', type: 'Hospitality', logo: 'https://ui-avatars.com/api/?name=OR&background=06b6d4&color=fff&size=256&rounded=true' },

  // Energy / Oil & Gas
  { id: 5, name: 'PetroEnergy', type: 'Energy', logo: 'https://ui-avatars.com/api/?name=PE&background=4b5563&color=fff&size=256&rounded=true' },
  { id: 13, name: 'PowerGen', type: 'Energy', logo: 'https://ui-avatars.com/api/?name=PG&background=ca8a04&color=fff&size=256&rounded=true' },
  { id: 19, name: 'DrillCorp', type: 'Energy', logo: 'https://ui-avatars.com/api/?name=DC&background=57534e&color=fff&size=256&rounded=true' },
  { id: 33, name: 'Solaris', type: 'Energy', logo: 'https://ui-avatars.com/api/?name=SO&background=facc15&color=fff&size=256&rounded=true' },
  { id: 34, name: 'WindPower', type: 'Energy', logo: 'https://ui-avatars.com/api/?name=WP&background=a3e635&color=fff&size=256&rounded=true' },

  // Training & Certification Partners (Replaces Education)
  { id: 6, name: 'CodeAcademy Pro', type: 'Training', logo: 'https://ui-avatars.com/api/?name=CA&background=65a30d&color=fff&size=256&rounded=true' },
  { id: 14, name: 'DevSkills Global', type: 'Training', logo: 'https://ui-avatars.com/api/?name=DS&background=4f46e5&color=fff&size=256&rounded=true' },
  { id: 20, name: 'CloudCertify', type: 'Training', logo: 'https://ui-avatars.com/api/?name=CC&background=9333ea&color=fff&size=256&rounded=true' },
  { id: 35, name: 'AI Institute', type: 'Training', logo: 'https://ui-avatars.com/api/?name=AI&background=db2777&color=fff&size=256&rounded=true' },
  { id: 36, name: 'Future Tech', type: 'Training', logo: 'https://ui-avatars.com/api/?name=FT&background=2563eb&color=fff&size=256&rounded=true' },

  // Logistics / Manufacturing
  { id: 7, name: 'Global Logistics', type: 'Logistics', logo: 'https://ui-avatars.com/api/?name=GL&background=0f766e&color=fff&size=256&rounded=true' },
  { id: 37, name: 'FastTrack', type: 'Logistics', logo: 'https://ui-avatars.com/api/?name=FT&background=ef4444&color=fff&size=256&rounded=true' },
  { id: 38, name: 'ShipMaster', type: 'Logistics', logo: 'https://ui-avatars.com/api/?name=SM&background=3b82f6&color=fff&size=256&rounded=true' },
  { id: 39, name: 'FactoryOne', type: 'Logistics', logo: 'https://ui-avatars.com/api/?name=FO&background=64748b&color=fff&size=256&rounded=true' },

  // Finance & Marketing
  { id: 8, name: 'Future Finance', type: 'Financial & Marketing', logo: 'https://ui-avatars.com/api/?name=FF&background=be185d&color=fff&size=256&rounded=true' },
  { id: 40, name: 'SecureBank', type: 'Financial & Marketing', logo: 'https://ui-avatars.com/api/?name=SB&background=047857&color=fff&size=256&rounded=true' },
  { id: 41, name: 'WealthCorp', type: 'Financial & Marketing', logo: 'https://ui-avatars.com/api/?name=WC&background=b45309&color=fff&size=256&rounded=true' },
  { id: 48, name: 'BrandBoost', type: 'Financial & Marketing', logo: 'https://ui-avatars.com/api/?name=BB&background=db2777&color=fff&size=256&rounded=true' },
  { id: 49, name: 'MarketPro', type: 'Financial & Marketing', logo: 'https://ui-avatars.com/api/?name=MP&background=7c3aed&color=fff&size=256&rounded=true' },

  // Automotive
  { id: 21, name: 'AutoMotive Global', type: 'Automotive', logo: 'https://ui-avatars.com/api/?name=AG&background=ef4444&color=fff&size=256&rounded=true' },
  { id: 42, name: 'GearWorks', type: 'Automotive', logo: 'https://ui-avatars.com/api/?name=GW&background=525252&color=fff&size=256&rounded=true' },
  { id: 43, name: 'SpeedMotors', type: 'Automotive', logo: 'https://ui-avatars.com/api/?name=SM&background=dc2626&color=fff&size=256&rounded=true' },

  // Agriculture
  { id: 22, name: 'AgriTech Solutions', type: 'Agriculture', logo: 'https://ui-avatars.com/api/?name=AS&background=65a30d&color=fff&size=256&rounded=true' },
  { id: 44, name: 'GreenFields', type: 'Agriculture', logo: 'https://ui-avatars.com/api/?name=GF&background=16a34a&color=fff&size=256&rounded=true' },
  { id: 45, name: 'HarvestPro', type: 'Agriculture', logo: 'https://ui-avatars.com/api/?name=HP&background=facc15&color=fff&size=256&rounded=true' },

  // Aviation
  { id: 23, name: 'SkyHigh Aviation', type: 'Aviation', logo: 'https://ui-avatars.com/api/?name=SA&background=0ea5e9&color=fff&size=256&rounded=true' },
  { id: 46, name: 'AeroDynamics', type: 'Aviation', logo: 'https://ui-avatars.com/api/?name=AD&background=2563eb&color=fff&size=256&rounded=true' },
  { id: 47, name: 'FlightCrew', type: 'Aviation', logo: 'https://ui-avatars.com/api/?name=FC&background=0284c7&color=fff&size=256&rounded=true' },

  // Event Planning
  { id: 50, name: 'Elite Events', type: 'Event Planning', logo: 'https://ui-avatars.com/api/?name=EE&background=d946ef&color=fff&size=256&rounded=true' },
  { id: 51, name: 'Grand Gatherings', type: 'Event Planning', logo: 'https://ui-avatars.com/api/?name=GG&background=8b5cf6&color=fff&size=256&rounded=true' },
  { id: 52, name: 'StageSetters', type: 'Event Planning', logo: 'https://ui-avatars.com/api/?name=SS&background=ec4899&color=fff&size=256&rounded=true' }
];