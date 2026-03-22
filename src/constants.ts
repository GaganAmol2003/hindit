import { Service, Testimonial, FAQ } from './types';

export const SERVICES: Service[] = [
  {
    id: 'laptop-repair',
    title: 'Laptop & Computer Repair',
    description: 'Expert diagnostics and repair for all major brands. We fix hardware issues, broken screens, and performance lags.',
    icon: 'Monitor',
    details: [
      'Motherboard Repair',
      'Screen Replacement',
      'Battery & Keyboard Replacement',
      'Data Recovery',
      'Performance Tuning'
    ]
  },
  {
    id: 'cctv-installation',
    title: 'CCTV & Security Systems',
    description: 'Complete security solutions for homes and businesses. High-definition surveillance with remote monitoring.',
    icon: 'Camera',
    details: [
      'IP & Analog Camera Setup',
      'DVR/NVR Configuration',
      'Mobile Remote Access',
      'Maintenance & Upgrades',
      'Security Consultation'
    ]
  },
  {
    id: 'networking',
    title: 'Hardware & Networking',
    description: 'Robust networking solutions to keep your business connected. From router setup to complex server configurations.',
    icon: 'Network',
    details: [
      'LAN/WAN Setup',
      'Wi-Fi Optimization',
      'Server Maintenance',
      'Network Security',
      'Structured Cabling'
    ]
  },
  {
    id: 'it-support',
    title: 'Managed IT Support',
    description: 'Dedicated IT assistance for businesses. We act as your off-site IT department, ensuring zero downtime.',
    icon: 'Headset',
    details: [
      'Remote Troubleshooting',
      'On-site Support',
      'System Health Monitoring',
      'IT Asset Management',
      'Backup Solutions'
    ]
  },
  {
    id: 'software',
    title: 'Software Solutions',
    description: 'Installation and troubleshooting of essential software, OS, and specialized business applications.',
    icon: 'Cpu',
    details: [
      'OS Installation (Windows/Linux)',
      'Antivirus & Security Software',
      'Office Productivity Suites',
      'Custom Software Setup',
      'Driver Updates'
    ]
  },
  {
    id: 'sales',
    title: 'Sales of IT Products',
    description: 'Genuine hardware and accessories at competitive prices. We help you choose the right tech for your needs.',
    icon: 'ShoppingBag',
    details: [
      'Laptops & Desktops',
      'Peripherals & Accessories',
      'Networking Hardware',
      'CCTV Equipment',
      'Custom PC Builds'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Amit Sharma',
    rating: 5,
    text: 'Excellent service, very polite staff. They fixed my laptop screen in just 2 hours. Highly recommended!',
    date: '2 months ago'
  },
  {
    id: '2',
    name: 'Priya Thakur',
    rating: 5,
    text: 'Quick solutions and reliable support. Best place for CCTV and computer services in Una.',
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Very professional approach. Their networking solutions helped my office run smoothly without any lag.',
    date: '3 weeks ago'
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'What are your working hours?',
    answer: 'We are open Monday to Saturday from 9:00 AM to 7:00 PM. We are closed on Sundays.'
  },
  {
    question: 'Do you provide on-site repair services?',
    answer: 'Yes, we provide on-site services for CCTV installation, networking, and minor computer repairs. For major hardware issues, we may need to bring the device to our service center.'
  },
  {
    question: 'How long does a typical laptop repair take?',
    answer: 'Most software issues and minor hardware replacements (like RAM or SSD) are done within the same day. Major motherboard repairs may take 2-3 business days.'
  },
  {
    question: 'Do you sell genuine software licenses?',
    answer: 'Absolutely. We only deal in genuine software and hardware to ensure the longevity and security of your systems.'
  }
];

export const CONTACT_INFO = {
  address: 'Sharma Building, PG College, opposite Govt, Professor Colony, Una, Himachal Pradesh 174303, India',
  phone: '09318504216',
  email: 'info@hinditindia.in',
  whatsapp: '9318504216',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3415.7538561434!2d76.2694!3d31.4722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391adb0000000001%3A0x0!2zMzHCsDI4JzE5LjkiTiA3NsKwMTYnMDkuOCJF!5e0!3m2!1sen!2sin!4v1711000000000!5m2!1sen!2sin'
};
