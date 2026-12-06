export type Review = {
  name: string
  course: string
  company: string
  text: string
  avatar: string
}

// Placeholder reviews — replace with real Google reviews.
export const reviews: Review[] = [
  {
    name: 'Shivam',
    course: 'Data Science & ML',
    company: 'Orion eSolution',
    text: 'The faculty explained every concept with live examples. Building real projects gave me the confidence to clear interviews and land my first job.',
    avatar: '/images/portrait-1.png',
  },
  {
    name: 'Rajat Rana',
    course: 'Data Analytics',
    company: 'Scale Healthcare',
    text: 'Doubt-clearing sessions were a huge help. The Python and SQL training was practical, and the placement team prepared me well.',
    avatar: '/images/portrait-3.png',
  },
  {
    name: 'Shushant',
    course: 'Full Stack Development',
    company: 'Orion eSolution',
    text: 'Every module ended with a project. I moved from basics to deploying a complete web app within six months.',
    avatar: '/images/portrait-1.png',
  },
  {
    name: 'Abhishek',
    course: 'DevOps',
    company: 'Orion eSolution',
    text: 'Labs with AWS, Docker and Kubernetes felt like real work. The mock tests made certification prep easy.',
    avatar: '/images/portrait-3.png',
  },
  {
    name: 'Abhinav',
    course: 'Cyber Security with CCNA',
    company: 'Orion eSolution',
    text: 'Trainers with industry experience, great labs and steady placement support. Best decision for my career.',
    avatar: '/images/portrait-1.png',
  },
  {
    name: 'Simran Kaur',
    course: 'Digital Marketing',
    company: 'Placement in progress',
    text: 'Practical campaigns on real budgets taught me more than any theory could. The trainers are patient and approachable.',
    avatar: '/images/portrait-2.png',
  },
  {
    name: 'Priya Sharma',
    course: 'Data Science & ML',
    company: 'Placement in progress',
    text: 'The 20-project approach is brilliant. My portfolio spoke for me in every interview.',
    avatar: '/images/portrait-4.png',
  },
]
