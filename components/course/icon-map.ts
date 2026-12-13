import {
  AppWindow, Award, BadgeCheck, Briefcase, CalendarDays, ChartLine, Clock, Code2, FileText, GraduationCap, Layers, Radio, RefreshCw,
  Sparkles, Star, Target, TrendingUp, UserCheck, Video, Wallet, Webhook,
} from 'lucide-react'
import { DiHeroku } from 'react-icons/di'
import { FaAws, FaCss3Alt } from 'react-icons/fa6'
import {
  SiBootstrap, SiDjango, SiExpress, SiFirebase, SiFlask, SiGit, SiGithub, SiHtml5, SiJavascript, SiJupyter, SiMongodb,
  SiMysql, SiNodedotjs, SiNumpy, SiPandas, SiPycharm, SiPython, SiReact,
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
  flask: SiFlask,
  git: SiGit,
  github: SiGithub,
  heroku: DiHeroku,
  html5: SiHtml5,
  javascript: SiJavascript,
  jupyter: SiJupyter,
  /** No brand icons exist for Matplotlib or Tkinter, so these are neutral lucide fallbacks. */
  matplotlib: ChartLine,
  mongodb: SiMongodb,
  mysql: SiMysql,
  node: SiNodedotjs,
  numpy: SiNumpy,
  pandas: SiPandas,
  pycharm: SiPycharm,
  python: SiPython,
  react: SiReact,
  tkinter: AppWindow,
}
export type ToolIcon = keyof typeof toolIcons
