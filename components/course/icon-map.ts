import {
  Award, BadgeCheck, Briefcase, CalendarDays, Clock, Code2, FileText, GraduationCap, Layers, Radio, RefreshCw,
  Sparkles, Star, Target, TrendingUp, UserCheck, Video, Wallet, Webhook,
} from 'lucide-react'
import { DiHeroku } from 'react-icons/di'
import { FaAws, FaCss3Alt } from 'react-icons/fa6'
import {
  SiBootstrap, SiDjango, SiExpress, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb, SiMysql,
  SiNodedotjs, SiPython, SiReact,
} from 'react-icons/si'

export const courseIcons = {
  award: Award,
  badge: BadgeCheck,
  briefcase: Briefcase,
  calendar: CalendarDays,
  clock: Clock,
  code: Code2,
  file: FileText,
  graduation: GraduationCap,
  layers: Layers,
  live: Radio,
  mentor: UserCheck,
  refresh: RefreshCw,
  sparkles: Sparkles,
  star: Star,
  target: Target,
  trending: TrendingUp,
  video: Video,
  wallet: Wallet,
}
export type CourseIcon = keyof typeof courseIcons

/** Simple Icons has no AWS, Heroku or CSS3 mark, so those come from other react-icons sets. */
export const toolIcons = {
  api: Webhook,
  aws: FaAws,
  bootstrap: SiBootstrap,
  css3: FaCss3Alt,
  django: SiDjango,
  express: SiExpress,
  firebase: SiFirebase,
  git: SiGit,
  github: SiGithub,
  heroku: DiHeroku,
  html5: SiHtml5,
  javascript: SiJavascript,
  mongodb: SiMongodb,
  mysql: SiMysql,
  node: SiNodedotjs,
  python: SiPython,
  react: SiReact,
}
export type ToolIcon = keyof typeof toolIcons
