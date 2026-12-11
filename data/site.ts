export const site = {
  name: 'Netmax Technologies',
  url: 'https://netmaxtech.com',
  logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT88BNZSKKTW1x9ojaUe8JVbY90R2qNnimKsxgWJwlSNGO3w-J7MgGNkUA&s=10',
  phone: '+91-8699-644-644',
  phoneHref: 'tel:+918699644644',
  automationPhoneHref: 'tel:9872938883',
  email: 'mail@netmaxtech.com',
  address: 'SCO-112, 1st Floor, Sector 34A, Chandigarh',
  directions: 'https://goo.gl/maps/qYbCJLCtW9Kaizbp8',
  mapEmbed:
    'https://www.google.com/maps?q=SCO+112+Sector+34A+Chandigarh&output=embed',
  geo: { lat: 30.7333, lng: 76.7794 },
  rating: 4.8,
} as const

export const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { name: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'YouTube', href: 'https://www.youtube.com/' },
  { name: 'Pinterest', href: 'https://www.pinterest.com/' },
] as const

export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Courses', href: '/#courses', mega: true },
  { label: 'Automation', href: '/#automation' },
  { label: 'Products', href: '/products' },
  { label: 'Blogs', href: 'https://netmaxtech.com/blogs' },
  { label: 'Contact', href: '/contact-us' },
] as const

export const placementCompanies = [
  'Orion eSolution',
  'Scale Healthcare',
  'Infosys',
  'Tech Mahindra',
  'Wipro',
  'HCL',
  'Quark',
  'Cognizant',
  'Capgemini',
  'Genpact',
  'Accenture',
  'Mphasis',
] as const

export const footerColumns = [
  {
    title: 'Popular courses',
    links: [
      { label: 'Data Science & ML', href: '/#courses' },
      { label: 'Data Analytics', href: '/#courses' },
      { label: 'DevOps', href: '/#courses' },
      { label: 'Full Stack Development', href: '/#courses' },
      { label: 'Cyber Security with CCNA', href: '/#courses' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Products', href: '/products' },
      { label: 'Blogs', href: 'https://netmaxtech.com/blogs' },
      { label: 'Contact', href: '/contact-us' },
    ],
  },
  {
    title: 'Student resources',
    links: [
      { label: 'Tutorials', href: 'https://netmaxtech.com/tutorials' },
      { label: 'Resources', href: 'https://netmaxtech.com/resources' },
      { label: 'Guides', href: 'https://netmaxtech.com/guides' },
    ],
  },
] as const
