import { LayoutDashboard, FolderKanban, Bot, Network, Sparkles, GitBranch, User, Mail } from 'lucide-react'

export const nav = [
  { page: 'overview', label: 'Overview', icon: LayoutDashboard },
  { page: 'projects', label: 'Projects', icon: FolderKanban },
  { page: 'playground', label: 'AI Playground', icon: Bot },
  { page: 'architecture', label: 'Architecture Lab', icon: Network },
  { page: 'skills', label: 'Skills & Technologies', icon: Sparkles },
  { page: 'github', label: 'GitHub / Open Source', icon: GitBranch },
  { page: 'about', label: 'About Me', icon: User },
  { page: 'contact', label: 'Contact', icon: Mail },
]
