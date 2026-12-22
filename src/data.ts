// All portfolio content lives here. Add a project by appending to `projects`.
// Fields left out are simply not rendered, so nothing is invented.

export const profile = {
  name: 'Shifa Tabassum',
  short: 'ST.',
  title: 'Agentic AI Developer',
  roles: ['Agentic AI Developer', 'AI/ML Developer', 'Full-Stack Developer'],
  location: 'Hyderabad, India',
  timezone: 'Asia/Kolkata',
  email: 'shifatabassummd@gmail.com',
  github: 'https://github.com/shifatabassum418',
  githubUser: 'shifatabassum418',
  linkedin: 'https://linkedin.com/in/shifa-tabassum',
  site: 'https://shifatabassum418.github.io/portfolio/',
  status: 'Open to Agentic AI and AI/ML roles in Hyderabad',
  focus: 'Multi-agent systems, RAG and full-stack AI products',
  intro:
    'I build AI agents and the products around them: multi-agent research systems, voice agents, RAG pipelines and the React and FastAPI interfaces that make them usable.',
}

export type Category =
  | 'AI Agents'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Full Stack'
  | 'Web Development'
  | 'UI/UX'
  | 'Automation'

export const allCategories: Category[] = [
  'AI Agents',
  'Artificial Intelligence',
  'Machine Learning',
  'Full Stack',
  'Web Development',
  'UI/UX',
  'Automation',
]

export interface Project {
  id: string
  name: string
  tagline: string
  summary: string
  categories: Category[]
  featured?: boolean
  tech: string[] // skill ids
  features?: string[]
  problem?: string
  role?: string
  solution?: string
  future?: string[]
  flow: string[] // short pipeline shown on previews
  live?: string
  repo?: string // owner/name
  arch?: string // key into architectures
}

export const projects: Project[] = [
  {
    id: 'recallops-ai',
    name: 'RecallOps AI',
    tagline: 'A product-recall command room with human approval',
    summary:
      'Product-recall command room that brings evidence, traceability, human approval and proof into one workflow. AI agents help gather evidence, calculate, draft and recommend, while the final recall action stays with a named human approver.',
    categories: ['AI Agents', 'Artificial Intelligence'],
    featured: true,
    tech: [],
    problem:
      'When a company finds that a product may be unsafe, the team has to answer urgent questions fast: which product is affected, which lot, how many units shipped, where they went, what is missing, and whether the case is ready for approval.',
    solution:
      'One workflow that collects evidence and lot traceability, lets AI agents gather, calculate, draft and recommend, then hands the decision to a named human approver and produces a verifiable audit packet.',
    features: [
      'Evidence and lot traceability in one place',
      'AI agents that gather evidence, calculate, draft and recommend',
      'Named human approver owns the final recall action',
      'Verifiable audit packet as proof',
    ],
    flow: ['Recall trigger', 'Evidence', 'Traceability', 'AI agents', 'Human approval', 'Audit packet'],
    live: 'https://recallops-ai-qx62.onrender.com/',
    arch: 'recallops',
  },
  {
    id: 'deep-research-agent',
    name: 'Deep Research Agent',
    tagline: 'Multi-agent research with citation-backed reports',
    summary:
      'A multi-agent research system that plans a query, searches and reads sources, checks evidence and conflicts, then writes a cited report.',
    categories: ['AI Agents', 'Artificial Intelligence', 'Full Stack'],
    featured: true,
    tech: ['python', 'fastapi', 'react', 'typescript', 'tailwind', 'vite', 'sqlite', 'multi-agent'],
    features: [
      'Planner, search and reader agents',
      'Evidence, fact-check and conflict-detection agents',
      'Synthesis, citation and report agents',
      'FastAPI backend with a React, Vite and Tailwind interface',
    ],
    flow: ['Query', 'Planner', 'Search + Reader', 'Evidence checks', 'Synthesis', 'Cited report'],
    live: 'https://deep-research-agent-22a8.onrender.com',
    repo: 'shifatabassum418/Deep-Research-Agent',
    arch: 'deep-research',
  },
  {
    id: 'pharma-complaints',
    name: 'Pharma Complaint Management System',
    tagline: 'LangGraph agent workflow for pharma complaints',
    summary:
      'A complaint management system for pharma that runs complaints through a LangGraph agent workflow backed by a Groq LLM, with a React and Redux interface over FastAPI and PostgreSQL.',
    categories: ['AI Agents', 'Artificial Intelligence', 'Full Stack'],
    featured: true,
    tech: ['langgraph', 'groq', 'fastapi', 'react', 'redux', 'postgresql', 'docker', 'python'],
    features: [
      'LangGraph agent workflow for complaint handling',
      'Groq-hosted LLM',
      'React and Redux front end',
      'FastAPI service with PostgreSQL storage',
    ],
    flow: ['Complaint', 'React + Redux', 'FastAPI', 'LangGraph agents', 'Groq LLM', 'PostgreSQL'],
    live: 'https://aivoa-complaint-management-system-3.onrender.com',
    repo: 'shifatabassum418/aivoa-complaint-management-system',
    arch: 'pharma',
  },
  {
    id: 'ai-phone-receptionist',
    name: 'AI Phone Receptionist',
    tagline: 'Voice agent that books appointments',
    summary:
      'A voice agent that answers for a business and books appointments, with a live dashboard, swappable speech and language providers and a calendar layer.',
    categories: ['AI Agents', 'Artificial Intelligence', 'Full Stack', 'Automation'],
    featured: true,
    tech: ['python', 'fastapi', 'react', 'typescript', 'tailwind', 'vite', 'sqlite', 'websocket'],
    features: [
      'Provider abstractions for speech-to-text, LLM and text-to-speech',
      'Calendar abstraction with a local mock calendar',
      'WebSocket-driven React dashboard',
      'FastAPI backend with SQLite',
    ],
    future: ['Google Calendar integration'],
    flow: ['Caller', 'Speech-to-text', 'LLM', 'Calendar', 'Text-to-speech', 'Dashboard'],
    live: 'https://ai-phone-receptionist-k4tq.onrender.com',
    repo: 'shifatabassum418/ai-phone-receptionist',
    arch: 'receptionist',
  },
  {
    id: 'ai-research-assistant',
    name: 'AI Research Assistant',
    tagline: 'Agent built on LangChain, MCP and RAG',
    summary:
      'A research assistant agent using LangChain, MCP, retrieval-augmented generation and multi-agent orchestration.',
    categories: ['AI Agents', 'Artificial Intelligence'],
    tech: ['langchain', 'mcp', 'rag', 'multi-agent'],
    flow: ['Question', 'Retrieval', 'Agents', 'MCP tools', 'Answer'],
    repo: 'shifatabassum418/ai_research_assistant',
  },
  {
    id: 'omnisight',
    name: 'OmniSight',
    tagline: 'Browser automation module for a UI self-healing RPA agent',
    summary:
      'Team project: Multimodal UI Self-Healing and RPA Agent. I own the browser automation module: a Python and Playwright flow that drives a mock e-commerce checkout and captures screenshots at desktop, tablet and mobile sizes.',
    categories: ['Automation', 'AI Agents'],
    tech: ['python', 'playwright', 'pytest'],
    role: 'Member 1 of 4: Python and Playwright browser automation, with pytest tests.',
    features: [
      'Playwright script that clicks through a simulated checkout',
      'Responsive screenshots at 1280×720, 768×1024 and 375×667',
      'Reusable module for integration with the team’s AI and backend parts',
    ],
    flow: ['Mock shop', 'Playwright', 'Checkout flow', 'Screenshots', 'Team agent'],
    repo: 'BoogeMan-lab/OmniSight',
  },
  {
    id: 'brain-tumor-cnn',
    name: 'Brain Tumor Detection CNN',
    tagline: 'Convolutional network for brain tumor detection',
    summary: 'A convolutional neural network for brain tumor detection built with TensorFlow and Keras.',
    categories: ['Machine Learning', 'Artificial Intelligence'],
    tech: ['tensorflow'],
    flow: ['Scan images', 'Preprocess', 'CNN', 'Prediction'],
    repo: 'shifatabassum418/Brain-tumor-cnn',
  },
  {
    id: 'polygen',
    name: 'PolyGen',
    tagline: 'Text-to-3D asset pipeline',
    summary: 'Generative text-to-3D asset pipeline, my month-2 project at Infotact Solutions.',
    categories: ['Artificial Intelligence'],
    tech: [],
    flow: ['Text prompt', 'Generation pipeline', '3D asset'],
    repo: 'shifatabassum418/PolyGen-Text-to-3D-Asset-Pipeline',
  },
  {
    id: 'interviewai',
    name: 'InterviewAI',
    tagline: 'RAG interview assistant with ATS optimization',
    summary: 'A RAG-based interview assistant with ATS optimization and a Gradio interface, using ChromaDB for retrieval.',
    categories: ['Artificial Intelligence'],
    tech: ['rag', 'chromadb', 'gradio'],
    flow: ['Resume + role', 'ChromaDB retrieval', 'LLM', 'Gradio UI'],
  },
]

// ---------- Skills ----------

export type SkillGroup =
  | 'AI Engineering'
  | 'Agentic AI'
  | 'Machine Learning'
  | 'Python Development'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Databases'
  | 'Cloud and Deployment'
  | 'Developer Tools'

export interface Skill {
  id: string
  name: string
  group: SkillGroup
  about: string
}

export const skills: Skill[] = [
  { id: 'rag', name: 'RAG', group: 'AI Engineering', about: 'Retrieval-augmented generation: ground model answers in retrieved documents.' },
  { id: 'groq', name: 'Groq LLM', group: 'AI Engineering', about: 'Hosted LLM inference through the Groq API.' },
  { id: 'mcp', name: 'MCP', group: 'Agentic AI', about: 'Model Context Protocol for giving agents access to tools and data.' },
  { id: 'langchain', name: 'LangChain', group: 'Agentic AI', about: 'Framework for chaining LLM calls, retrieval and tools.' },
  { id: 'langgraph', name: 'LangGraph', group: 'Agentic AI', about: 'Graph-based orchestration of stateful agent workflows.' },
  { id: 'multi-agent', name: 'Multi-agent systems', group: 'Agentic AI', about: 'Specialised agents that hand work to each other.' },
  { id: 'crewai', name: 'CrewAI', group: 'Agentic AI', about: 'Role-based multi-agent framework, covered in my Agentic AI bootcamp.' },
  { id: 'autogen', name: 'AutoGen', group: 'Agentic AI', about: 'Conversational multi-agent framework, covered in my Agentic AI bootcamp.' },
  { id: 'tensorflow', name: 'TensorFlow / Keras', group: 'Machine Learning', about: 'Deep learning library used to build and train CNNs.' },
  { id: 'python', name: 'Python', group: 'Python Development', about: 'Primary language for agents, APIs and automation.' },
  { id: 'playwright', name: 'Playwright', group: 'Python Development', about: 'Browser automation and screenshot capture.' },
  { id: 'pytest', name: 'pytest', group: 'Python Development', about: 'Test runner for the automation module.' },
  { id: 'gradio', name: 'Gradio', group: 'Python Development', about: 'Quick Python UIs for AI demos.' },
  { id: 'react', name: 'React', group: 'Frontend Development', about: 'UI library for dashboards and product interfaces.' },
  { id: 'typescript', name: 'TypeScript', group: 'Frontend Development', about: 'Typed JavaScript for larger front ends.' },
  { id: 'redux', name: 'Redux', group: 'Frontend Development', about: 'Client state management.' },
  { id: 'tailwind', name: 'Tailwind CSS', group: 'Frontend Development', about: 'Utility-first styling.' },
  { id: 'vite', name: 'Vite', group: 'Frontend Development', about: 'Fast dev server and bundler.' },
  { id: 'threejs', name: 'Three.js', group: 'Frontend Development', about: '3D in the browser, used for a 3D furniture visualizer assignment.' },
  { id: 'fastapi', name: 'FastAPI', group: 'Backend Development', about: 'Python web framework for async APIs.' },
  { id: 'websocket', name: 'WebSocket', group: 'Backend Development', about: 'Live two-way updates between server and dashboard.' },
  { id: 'nodejs', name: 'Node.js', group: 'Backend Development', about: 'JavaScript backends, used in MERN and Express work.' },
  { id: 'springboot', name: 'Spring Boot', group: 'Backend Development', about: 'Backend framework from my earlier full-stack work.' },
  { id: 'postgresql', name: 'PostgreSQL', group: 'Databases', about: 'Relational database.' },
  { id: 'sqlite', name: 'SQLite', group: 'Databases', about: 'Embedded relational database.' },
  { id: 'chromadb', name: 'ChromaDB', group: 'Databases', about: 'Vector database for retrieval.' },
  { id: 'mongodb', name: 'MongoDB', group: 'Databases', about: 'Document database, used in MERN work.' },
  { id: 'docker', name: 'Docker', group: 'Cloud and Deployment', about: 'Containers for local and deployed environments.' },
  { id: 'render', name: 'Render', group: 'Cloud and Deployment', about: 'Hosts my live project backends and apps.' },
  { id: 'vercel', name: 'Vercel', group: 'Cloud and Deployment', about: 'Front-end hosting.' },
  { id: 'ghpages', name: 'GitHub Pages', group: 'Cloud and Deployment', about: 'Hosts this portfolio.' },
  { id: 'git', name: 'Git and GitHub', group: 'Developer Tools', about: 'Version control and collaboration.' },
  { id: 'cursor', name: 'Cursor and Copilot', group: 'Developer Tools', about: 'AI-assisted development tools I work with.' },
  { id: 'jupyter', name: 'Jupyter', group: 'Developer Tools', about: 'Notebook-based experiments.' },
]

export const skillGroups: SkillGroup[] = [
  'AI Engineering',
  'Agentic AI',
  'Machine Learning',
  'Python Development',
  'Frontend Development',
  'Backend Development',
  'Databases',
  'Cloud and Deployment',
  'Developer Tools',
]

// Render is where the live links are hosted, so derive it from project data.
export const projectsUsing = (skillId: string) =>
  projects.filter(
    (p) => p.tech.includes(skillId) || (skillId === 'render' && p.live?.includes('onrender.com')),
  )

// ---------- Architectures ----------

export interface ArchNode {
  id: string
  label: string
  kind: 'ui' | 'api' | 'agent' | 'model' | 'data' | 'io'
  detail: string
  x: number
  y: number
}
export interface Architecture {
  title: string
  note: string
  nodes: ArchNode[]
  edges: [string, string][]
}

export const architectures: Record<string, Architecture> = {
  recallops: {
    title: 'RecallOps AI',
    note: 'Workflow as described in the project overview. The implementation stack is not yet documented here.',
    nodes: [
      { id: 'trigger', label: 'Unsafe product found', kind: 'io', detail: 'The starting point: a product may be unsafe and the team needs answers fast.', x: 0, y: 120 },
      { id: 'evidence', label: 'Evidence', kind: 'data', detail: 'Evidence about the affected product and lot is collected in one place.', x: 230, y: 20 },
      { id: 'trace', label: 'Lot traceability', kind: 'data', detail: 'Which lot, how many units shipped, where they went and what is missing.', x: 230, y: 220 },
      { id: 'agents', label: 'AI agents', kind: 'agent', detail: 'Agents gather evidence, calculate, draft and recommend. They do not own the final action.', x: 470, y: 120 },
      { id: 'human', label: 'Human approver', kind: 'ui', detail: 'A named person owns the final recall action and approves readiness.', x: 710, y: 120 },
      { id: 'audit', label: 'Audit packet', kind: 'io', detail: 'A verifiable audit packet that serves as proof of the decision.', x: 940, y: 120 },
    ],
    edges: [['trigger', 'evidence'], ['trigger', 'trace'], ['evidence', 'agents'], ['trace', 'agents'], ['agents', 'human'], ['human', 'audit']],
  },
  'deep-research': {
    title: 'Deep Research Agent',
    note: 'Based on the project’s agent design: FastAPI backend, React interface, SQLite storage.',
    nodes: [
      { id: 'ui', label: 'React interface', kind: 'ui', detail: 'Vite, TypeScript and Tailwind front end where a research question is submitted and the report is read.', x: 0, y: 120 },
      { id: 'api', label: 'FastAPI', kind: 'api', detail: 'Backend that receives the query and coordinates the agents.', x: 220, y: 120 },
      { id: 'planner', label: 'Planner agent', kind: 'agent', detail: 'Plans the research for the query.', x: 440, y: 120 },
      { id: 'search', label: 'Search + reader agents', kind: 'agent', detail: 'Find sources and read them.', x: 660, y: 20 },
      { id: 'checks', label: 'Evidence, fact-check, conflict agents', kind: 'agent', detail: 'Check evidence, verify claims and surface conflicts between sources.', x: 660, y: 220 },
      { id: 'synth', label: 'Synthesis + citation agents', kind: 'agent', detail: 'Combine findings and attach citations.', x: 900, y: 120 },
      { id: 'report', label: 'Report agent', kind: 'io', detail: 'Writes the final citation-backed report.', x: 1130, y: 120 },
      { id: 'db', label: 'SQLite', kind: 'data', detail: 'Persists research runs and results.', x: 440, y: 300 },
    ],
    edges: [['ui', 'api'], ['api', 'planner'], ['planner', 'search'], ['planner', 'checks'], ['search', 'synth'], ['checks', 'synth'], ['synth', 'report'], ['api', 'db']],
  },
  pharma: {
    title: 'Pharma Complaint Management System',
    note: 'Based on the project’s stack: React and Redux, FastAPI, LangGraph, Groq and PostgreSQL.',
    nodes: [
      { id: 'ui', label: 'React + Redux', kind: 'ui', detail: 'Interface for submitting and tracking complaints, with Redux client state.', x: 0, y: 120 },
      { id: 'api', label: 'FastAPI', kind: 'api', detail: 'API layer between the interface, the agent workflow and the database.', x: 240, y: 120 },
      { id: 'graph', label: 'LangGraph workflow', kind: 'agent', detail: 'Stateful agent workflow that processes each complaint step by step.', x: 480, y: 120 },
      { id: 'llm', label: 'Groq LLM', kind: 'model', detail: 'Language model used by the workflow, served through Groq.', x: 720, y: 20 },
      { id: 'db', label: 'PostgreSQL', kind: 'data', detail: 'Stores complaints and workflow results.', x: 720, y: 220 },
    ],
    edges: [['ui', 'api'], ['api', 'graph'], ['graph', 'llm'], ['graph', 'db'], ['api', 'db']],
  },
  receptionist: {
    title: 'AI Phone Receptionist',
    note: 'Based on the project’s design: provider abstractions, a calendar abstraction with a mock calendar, FastAPI, WebSocket and SQLite.',
    nodes: [
      { id: 'caller', label: 'Caller audio', kind: 'io', detail: 'Incoming speech from the caller.', x: 0, y: 120 },
      { id: 'stt', label: 'Speech-to-text', kind: 'model', detail: 'Provider abstraction so the speech recognizer can be swapped.', x: 220, y: 120 },
      { id: 'llm', label: 'LLM', kind: 'model', detail: 'Provider abstraction for the language model that decides the reply and the booking.', x: 440, y: 120 },
      { id: 'cal', label: 'Calendar', kind: 'api', detail: 'Calendar abstraction. A local mock calendar today, with Google Calendar planned.', x: 660, y: 20 },
      { id: 'tts', label: 'Text-to-speech', kind: 'model', detail: 'Provider abstraction that speaks the reply back to the caller.', x: 660, y: 220 },
      { id: 'api', label: 'FastAPI + SQLite', kind: 'api', detail: 'Backend that runs the call flow and stores data in SQLite.', x: 440, y: 320 },
      { id: 'dash', label: 'React dashboard', kind: 'ui', detail: 'Live dashboard fed over WebSocket.', x: 900, y: 320 },
    ],
    edges: [['caller', 'stt'], ['stt', 'llm'], ['llm', 'cal'], ['llm', 'tts'], ['llm', 'api'], ['api', 'dash']],
  },
}

// ---------- About ----------

export interface Entry { org: string; role: string; when: string; meta?: string; text?: string; logo: 'infotact' | 'fsa' | 'istudio' | 'osmania' }

export const experience: Entry[] = [
  { org: 'Infotact Solutions', role: 'Generative AI Intern', when: 'Oct 2026 · 1 mo', meta: 'Full-time · Remote', text: 'Engineering on multimodal Generative AI agents.', logo: 'infotact' },
  { org: 'Full Stack Academy', role: 'Intern', when: 'Aug 2026 – Oct 2026 · 3 mos', meta: 'Internship · Hyderabad, Telangana, India', logo: 'fsa' },
  { org: 'Internship Studio', role: 'Web Development Intern', when: 'Jan 2024 – Feb 2024 · 2 mos', text: 'Developed responsive web interfaces using React.js and JavaScript.', logo: 'istudio' },
]

export const courses: Entry[] = [
  { org: 'Full Stack Academy', role: 'AI Specialist Program', when: 'Apr 2026 – Jul 2026', text: 'Completed with a Certificate of Excellence.', logo: 'fsa' },
]

export const education: Entry[] = [
  { org: 'Osmania University, Hyderabad', role: 'Master of Computer Applications', when: 'Oct 2023 – Sep 2025', text: 'First Division with Distinction.', logo: 'osmania' },
]

// ---------- Playground ----------

export const sampleTasks = [
  'Research the latest developments in AI agents',
  'Compare RAG and fine-tuning for a support chatbot',
  'Book a dentist appointment for Tuesday morning',
]
