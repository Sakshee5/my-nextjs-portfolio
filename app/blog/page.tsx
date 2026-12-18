import { FiArrowUpRight } from "react-icons/fi";
import { getBlogPosts } from "app/lib/posts";

export const metadata = { title: "Writing" };

export default function Writing() {
  return (
    <section className="subpage narrow">
      <h1>Writing</h1>
      <div className="rows">
        {getBlogPosts().map(({ slug, metadata }) => (
          <a key={slug} href={"/blog/" + slug}>
            <span>{metadata.publishedAt}</span>
            <div>
              {metadata.title}
              <small>{metadata.summary}</small>
            </div>
            <FiArrowUpRight />
          </a>
        ))}
        {timelineItems.map((item) => (
          <a key={item.link} href={item.link}>
            <span>{item.date}</span>
            <div>
              {item.title}
              <small>{item.subtitle}</small>
            </div>
            <FiArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
const timelineItems = [
  {
    title: "Are Current State-of-the-Art (SOTA) LLMs Intelligent?",
    subtitle: "A thought piece…",
    extra: "Medium publication by Sakshee Patil",
    date: "Jan 2025",
    link: "https://saksheepatil05.medium.com/are-current-state-of-the-art-sota-llms-intelligent-5db2cdc95b0b",
  },
  {
    title: "POV: My First Week exploring Mechanistic Interpretability",
    subtitle:
      "Interpreting Attention Patterns, Ablation, Residual Streams using TransformerLens, and what I learned along the way",
    extra: "Medium publication by Sakshee Patil",
    date: "Nov 2024",
    link: "https://saksheepatil05.medium.com/pov-my-first-week-exploring-mechanistic-interpretability-f1d3e4a6f01a",
  },
  {
    title: "Cracking the Code: How Adversarial Attacks Manipulate AI Language Models",
    subtitle:
      "Paper Overview: Adversarial Attacks and Defenses in Large Language Models: Old and New Threats",
    extra: "Medium publication by Sakshee Patil",
    date: "Sept 2024",
    link: "https://saksheepatil05.medium.com/cracking-the-code-how-adversarial-attacks-manipulate-ai-language-models-239620395e58",
  },
  {
    title: "Demystifying LangGraph: A Beginner-Friendly Dive into LangGraph Concepts",
    subtitle: "Medium publication by Sakshee Patil",
    date: "May 2024",
    link: "https://saksheepatil05.medium.com/demystifying-langgraph-a-beginner-friendly-dive-into-langgraph-concepts-5ffe890ddac0",
  },
  {
    title: "Deep learning-based methods for detecting surface defects in steel plates",
    subtitle:
      "Book Chapter, Smart Electrical and Mechanical Systems: An Application of AI and ML, Elsevier",
    extra: "Sakshee Patil, et al.",
    date: "June 2022",
    link: "https://www.sciencedirect.com/science/article/pii/B9780323907897000014",
  },
  {
    title:
      "Paper Overview and Code Analysis - ImVoteNet: Boosting 3D Object Detection in Point Clouds with Image Votes",
    subtitle: "CodeX publication by Sakshee Patil",
    date: "July 2021",
    link: "https://medium.com/codex/imvotenet-paper-review-and-code-analysis-bf103117b32e",
  },
  {
    title: "Classification of Peck Damaged Rice Grains using Unsupervised Segmentation",
    subtitle: "Journal Paper, Computers and Electronics in Agriculture, Elsevier",
    extra: "Sakshee Patil, et al.",
    date: "Submitted",
    link: "https://drive.google.com/drive/folders/1Zj8FODrQZ28_UUHMtTjT-vnnxOufIv9t?usp=sharing",
  },
  {
    title: "Design of Rolling Capsule-type Miniature Robot (RCMR) for Pipe Inspection",
    subtitle: "Book Chapter, Assistive Robotics, CRC Press: Taylor & Francis Group, USA",
    extra: "Sakshee Patil, et al.",
    date: "Submitted",
    link: "https://drive.google.com/drive/folders/1SeUJt5s16n4aFpP1cEXWcC-AxzqBd5T0?usp=sharing",
  },
];
