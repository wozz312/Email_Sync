import { Company } from '../types';

export const companies: Company[] = [
  {
    id: '1',
    name: 'Skyline Properties',
    logo: 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'Commercial property management specializing in office spaces and retail locations across London and Manchester.',
    tags: ['property management', 'commercial real estate', 'office spaces', 'retail locations'],
    location: {
      city: 'London',
      region: 'Greater London'
    },
    size: 'medium',
    industry: 'Real Estate',
    founded: 2005,
    website: 'https://skylineproperties.example.com',
    contactEmail: 'contact@skylineproperties.example.com'
  },
  {
    id: '2',
    name: 'WattWorks Electrical',
    logo: 'https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'Certified electrical contractors providing commercial and industrial electrical services with focus on energy efficiency.',
    tags: ['electrical services', 'commercial', 'industrial', 'energy efficiency', 'installation'],
    location: {
      city: 'Birmingham',
      region: 'West Midlands'
    },
    size: 'small',
    industry: 'Construction & Services',
    founded: 2010,
    website: 'https://wattworks.example.com',
    contactEmail: 'info@wattworks.example.com'
  },
  {
    id: '3',
    name: 'CleanTech Solutions',
    logo: 'https://images.pexels.com/photos/3821385/pexels-photo-3821385.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'Commercial cleaning services for offices, retail spaces and industrial facilities with eco-friendly practices.',
    tags: ['cleaning services', 'commercial cleaning', 'eco-friendly', 'facilities management'],
    location: {
      city: 'Manchester',
      region: 'Greater Manchester'
    },
    size: 'medium',
    industry: 'Facilities Services',
    founded: 2012,
    website: 'https://cleantechsolutions.example.com',
    contactEmail: 'hello@cleantechsolutions.example.com'
  },
  {
    id: '4',
    name: 'NetSphere IT',
    logo: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'IT infrastructure and networking services for businesses of all sizes, specializing in secure cloud solutions.',
    tags: ['IT services', 'networking', 'cloud solutions', 'cybersecurity', 'tech support'],
    location: {
      city: 'Leeds',
      region: 'West Yorkshire'
    },
    size: 'small',
    industry: 'Information Technology',
    founded: 2015,
    website: 'https://netsphere.example.com',
    contactEmail: 'support@netsphere.example.com'
  },
  {
    id: '5',
    name: 'GreenScape Landscaping',
    logo: 'https://images.pexels.com/photos/589/garden-gardening-grass-hands.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'Commercial landscaping and grounds maintenance for corporate campuses, retail parks and public spaces.',
    tags: ['landscaping', 'grounds maintenance', 'commercial gardens', 'outdoor spaces'],
    location: {
      city: 'Bristol',
      region: 'South West England'
    },
    size: 'small',
    industry: 'Landscaping & Maintenance',
    founded: 2008,
    website: 'https://greenscape.example.com',
    contactEmail: 'info@greenscape.example.com'
  },
  {
    id: '6',
    name: 'SecureForce Systems',
    logo: 'https://images.pexels.com/photos/1552617/pexels-photo-1552617.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'Commercial security services including surveillance systems, access control and on-site security personnel.',
    tags: ['security services', 'surveillance', 'access control', 'commercial security'],
    location: {
      city: 'Liverpool',
      region: 'Merseyside'
    },
    size: 'medium',
    industry: 'Security Services',
    founded: 2007,
    website: 'https://secureforce.example.com',
    contactEmail: 'contact@secureforce.example.com'
  },
  {
    id: '7',
    name: 'InnoVent HVAC',
    logo: 'https://images.pexels.com/photos/4489794/pexels-photo-4489794.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'HVAC installation, maintenance and repair for commercial buildings with focus on energy-efficient systems.',
    tags: ['HVAC', 'heating', 'ventilation', 'air conditioning', 'energy efficiency'],
    location: {
      city: 'Glasgow',
      region: 'Scotland'
    },
    size: 'small',
    industry: 'HVAC Services',
    founded: 2011,
    website: 'https://innovent.example.com',
    contactEmail: 'service@innovent.example.com'
  },
  {
    id: '8',
    name: 'Craft Interior Design',
    logo: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summary: 'Commercial interior design studio specializing in office spaces, hospitality venues and retail environments.',
    tags: ['interior design', 'commercial spaces', 'office design', 'retail design'],
    location: {
      city: 'Edinburgh',
      region: 'Scotland'
    },
    size: 'small',
    industry: 'Design Services',
    founded: 2013,
    website: 'https://craftinterior.example.com',
    contactEmail: 'studio@craftinterior.example.com'
  }
];

export const currentUserCompany: Company = companies[0];

export const matchCompanies = (company: Company): Company[] => {
  // Simple matching algorithm based on complementary services
  const complementaryTags = {
    'property management': ['electrical services', 'cleaning services', 'HVAC', 'security services', 'interior design', 'landscaping'],
    'commercial real estate': ['electrical services', 'cleaning services', 'HVAC', 'security services', 'interior design', 'IT services'],
    'office spaces': ['electrical services', 'cleaning services', 'HVAC', 'security services', 'interior design', 'IT services']
  };
  
  const relevantTags: string[] = [];
  
  company.tags.forEach(tag => {
    if (complementaryTags[tag as keyof typeof complementaryTags]) {
      relevantTags.push(...complementaryTags[tag as keyof typeof complementaryTags]);
    }
  });
  
  // Filter companies that have at least one of the relevant tags and is not the current company
  return companies.filter(c => 
    c.id !== company.id && 
    c.tags.some(tag => relevantTags.includes(tag))
  );
};