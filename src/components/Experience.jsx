import { motion as Motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import Section from './Section'
import { Stagger, staggerItem } from './motion/MotionPrimitives'

export default function Experience() {
  return <Section id="experience" eyebrow="01 / Journey" title="Experience">
    <Stagger className="timeline">
      <Motion.article variants={staggerItem} className="timeline-item">
        <div className="item-top"><h3>Newgen Software Technologies Limited</h3><span className="meta-pill">June 2026 – September 2026</span></div>
        <div className="role-line"><strong>AI Engineer Intern</strong><span><MapPin size={12} /> India · Remote</span></div>
        <ul className="experience-points">
          <li>Built Contexta, an enterprise semantic search engine that returns ranked, source-attributed passages from PDF, DOCX, and TXT files for natural-language queries.</li>
          <li>Designed asynchronous ingestion with boundary-aware chunking, local all-MiniLM-L6-v2 embeddings, and MongoDB Atlas Vector Search, avoiding third-party embedding API costs.</li>
          <li>Eliminated upload timeouts by moving embedding generation out of the request path and added fallback retrieval, context inspection, and regression tests.</li>
        </ul>
      </Motion.article>
      <Motion.article variants={staggerItem} className="timeline-item">
        <div className="item-top"><h3>AirDawg Labs</h3><span className="meta-pill">April 2026 – May 2026</span></div>
        <div className="role-line"><strong>AI Systems Evaluation Intern</strong><span><MapPin size={12} /> India · Remote</span></div>
        <ul className="experience-points">
          <li>Designed Docker-based CLI benchmark tasks to evaluate AI coding agents on real-world software engineering workflows, ensuring reproducible execution and consistent results.</li>
          <li>Built reference solutions, automated test suites, and evaluation pipelines using Docker, Cursor, and AI-assisted development workflows to verify correctness and reproducibility.</li>
          <li>Improved benchmark reliability through structured testing, prompt engineering, and failure analysis of LLM agents, uncovering edge cases and reducing inconsistent agent behavior.</li>
        </ul>
      </Motion.article>
    </Stagger>
  </Section>
}
