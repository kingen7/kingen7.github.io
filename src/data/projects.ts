import { projectTech } from "@/data/tech";
import type { TechItem } from "@/data/tech";

export interface Project {
  name: string;
  imgSrc?: string;
  description: string;
  techStack: TechItem[];
  liveLink?: string;
  githubLink?: string;
  about?: string;
  features?: string[];
}

export const projects: Project[] = [
  {
    name: "DevFlow-AI",
    imgSrc: "/projects/devflow-ai.png",
    description: "面向 GitHub 研发协作的 AI 助手，协助分析 Issue、审查 PR 和排查 CI 失败。",
    about: "结合 GitHub 仓库、项目知识库和工作区代码，整理上下文并生成结构化建议。后端使用 Python 和 FastAPI，前端使用 Next.js 和 TypeScript。",
    features: [
      "对 Issue 分类、评估优先级并梳理待办事项",
      "总结 PR 变更并提供审查和测试建议",
      "分析 CI 日志并整理可能原因和排查步骤",
    ],
    techStack: [projectTech.react, projectTech.typescript, projectTech.postgresql, projectTech.docker],
    githubLink: "https://github.com/kingen7/DevFlow-AI",
  },
  {
    name: "Listing文案自动化",
    imgSrc: "/projects/listing-automation.png",
    description: "一个把「关键词表 + 产品参数」变成「可直接送审的 Amazon 美国站英文 Listing」的最小可运行工具。",
    techStack: [],
  },
  {
    name: "Globex 智能选购 Agent",
    imgSrc: "/projects/globex-agent.png",
    description: "面向跨境电商场景的对话式购物 Agent，理解自然语言需求，检索商品并比较真实到手价。",
    about: "买家输入预算、用途、收货地等需求后，系统按硬约束检索商品，计算含运费和关税的到手价，生成带选购理由的清单，并支持确认后在本地账本创建订单。",
    features: [
      "自然语言理解预算、用途和收货地等购物需求",
      "按硬约束检索商品并进行多商品比较",
      "计算包含运费和关税的真实到手价",
      "确认后在本地账本创建订单",
    ],
    techStack: [projectTech.react, projectTech.sqlite, projectTech.redis],
    githubLink: "https://github.com/kingen7/globex-agent",
  },
  {
    name: "MEWHELP-python",
    description: "使用 Python 开发的个人项目，源码暂不公开。",
    techStack: [],
  },
  {
    name: "Stargazer",
    imgSrc: "/projects/stargazer.png",
    description:
      "A client-side developer tool that transforms GitHub stargazers and repository milestones into 1600×900 social cards and 60fps MP4 celebration loops - powered by WebCodecs, HTML5 Canvas, and Astro.",
    about:
      "A privacy-first web application designed for open-source maintainers. Stargazer queries live contributor metadata directly from the GitHub REST API, renders deterministic 1600×900 canvas frames, and encodes native MP4 video loops frame-by-frame in-browser using WebCodecs - eliminating backend rendering queues and server tracking.",
    features: [
      "In-browser WebCodecs & mp4-muxer pipeline encodes true 60fps MP4 video loops with hardware acceleration and zero backend dependencies",
      "100% client-side architecture keeps GitHub Personal Access Tokens strictly in transient React state with zero server tracking or databases",
      "8 curated 2D canvas animation engines (Spotlight, Hyperdrive, Orbit, Milestone, etc.) with sub-millisecond deterministic frame drawing",
      "Interactive Framer Motion studio preview stage with live theme switching between Obsidian dark and Warm Stone light variants",
    ],
    techStack: [
      projectTech.astro,
      projectTech.react,
      projectTech.typescript,
      projectTech.tailwindcss,
      projectTech.webcodecs,
      projectTech.framermotion,
    ],
    liveLink: "https://stargazer.charanmunur.in",
    githubLink: "https://github.com/CharanMunur/stargazer",
  },
];

// End of projects data
