'use client'

/** Below-the-fold sections in their own chunks; still server-rendered for SEO. */
import dynamic from 'next/dynamic'

export const Features = dynamic(() => import('./features').then((m) => m.Features))
export const Why = dynamic(() => import('./why').then((m) => m.Why))
export const Audience = dynamic(() => import('./audience').then((m) => m.Audience))
export const Outcomes = dynamic(() => import('./outcomes').then((m) => m.Outcomes))
export const Projects = dynamic(() => import('./extras').then((m) => m.Projects))
export const Mentors = dynamic(() => import('./extras').then((m) => m.Mentors))
export const Fees = dynamic(() => import('./extras').then((m) => m.Fees))
export const Certification = dynamic(() => import('./certification').then((m) => m.Certification))
export const Gallery = dynamic(() => import('./gallery').then((m) => m.Gallery))
export const Description = dynamic(() => import('./description').then((m) => m.Description))
export const UsedBy = dynamic(() => import('./used-by').then((m) => m.UsedBy))
export const Interview = dynamic(() => import('./interview').then((m) => m.Interview))
export const Faq = dynamic(() => import('./faq').then((m) => m.Faq))
export const Related = dynamic(() => import('./related').then((m) => m.Related))
export const CourseEnquiry = dynamic(() => import('./enquiry').then((m) => m.CourseEnquiry))
