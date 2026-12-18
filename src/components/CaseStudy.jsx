import { useRef } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Boxes, ClipboardList,
  FileText, Maximize2, PackageSearch, ReceiptText, ShoppingBasket, X,
} from 'lucide-react';
import { servicePath, services } from '../data/marketingPages';
import { projectPath, projects } from '../data/projects';
import { waLink } from '../utils/whatsapp';
import ProjectImage from './ProjectImage';

const workflowIcons = {
  'vgl-pos': [ShoppingBasket, ReceiptText, Boxes],
  'kms-vision': [ClipboardList, PackageSearch, FileText],
};

function ProjectVisual({ project, compact = false }) {
  const sizes = compact
    ? '(max-width: 720px) 80vw, (max-width: 1312px) 39vw, 500px'
    : '(max-width: 940px) 80vw, (max-width: 1312px) 44vw, 570px';

  return (
    <div className="project-art" data-project={project.id}>
      {project.photo ? (
        <div className={project.url ? 'project-browser' : 'project-tablet'}>
          {project.url && <div className="project-address">{new URL(project.url).hostname}</div>}
          <ProjectImage project={project} sizes={sizes} loading={compact ? 'lazy' : 'eager'} />
        </div>
      ) : (
        <ol className="project-flow" aria-label={project.platform}>
          {project.workflow.map((step, index) => {
            const Icon = workflowIcons[project.id][index];
            return <li key={step}><Icon aria-hidden="true" />{step}</li>;
          })}
        </ol>
      )}
    </div>
  );
}

export function ProjectGallery() {
  return (
    <ul className="project-gallery">
      {projects.map(project => (
        <li key={project.id}>
          <ProjectVisual project={project} compact />
          <h2>
            <a href={projectPath(project)}>{project.title} <ArrowUpRight aria-hidden="true" /></a>
          </h2>
          <p className="project-label">{project.classification}{project.client && ' · ' + project.client}</p>
          <p>{project.shortDesc}</p>
        </li>
      ))}
    </ul>
  );
}

function ProjectFigure({ project }) {
  const viewer = useRef(null);
  if (!project.photo) return <ProjectVisual project={project} />;

  function openImage(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.current?.showModal) return;
    event.preventDefault();
    viewer.current.showModal();
  }

  return (
    <figure>
      <ProjectVisual project={project} />
      <figcaption>
        {project.caption}
        <a href={'/images/proof/' + project.photo + '.webp'} onClick={openImage} aria-haspopup="dialog">
          <Maximize2 size={16} aria-hidden="true" />View full image
        </a>
      </figcaption>
      <dialog ref={viewer} aria-label={project.caption} className="project-viewer">
        <form method="dialog">
          {project.title}
          <button type="submit"><X size={18} aria-hidden="true" /> Close</button>
        </form>
        <img src={'/images/proof/' + project.photo + '.webp'} alt={project.alt}
          width={project.width} height={project.height} loading="lazy" />
      </dialog>
    </figure>
  );
}

export default function CaseStudy({ project }) {
  const service = services.find(entry => entry.slug === project.service);
  const demo = project.enquiry && waLink('Hi Vignesh, I’d like to request a demo of ' + project.title + '.');

  return (
    <article>
      <div className="project-hero">
        <div>
          <p className="project-label">
            {project.client || project.classification} · {project.platform}
          </p>
          <h1>{project.title}</h1>
          <p className="intro">{project.shortDesc}</p>
          <div className="project-actions">
            {project.url || demo ? (
              <a className="project-cta" href={project.url || demo} rel="noreferrer">
                {project.enquiry || 'Visit ' + project.title} <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            ) : (
              <a className="project-cta" href="/#contact">
                Discuss a similar project <ArrowRight size={19} aria-hidden="true" />
              </a>
            )}
            <a href="#brief">Project brief <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <ProjectFigure project={project} />
      </div>
      <div id="brief" className="project-brief">
        <section>
          <h2>{project.client ? 'What ' + project.client + ' needed' : 'The challenge'}</h2>
          <p>{project.objective}</p>
          <p>{project.challenge}</p>
          <div className="project-example">
            <h3>{project.example[0]}</h3>
            <p>{project.example[1]}</p>
          </div>
        </section>
        <section>
          <h2>What VGL built</h2>
          <dl className="project-features">
            {project.features.map(([name, description]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          <a href={servicePath(project.service)}>{service.name}</a>
        </section>
      </div>
    </article>
  );
}
