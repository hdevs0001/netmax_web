export const courseFilters = ['All', 'AI & Data', 'Development', 'Cloud & Security', 'Marketing'] as const
export type CourseFilter = (typeof courseFilters)[number]
