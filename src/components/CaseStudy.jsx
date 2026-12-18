import { useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Boxes, ChevronLeft, ChevronRight, ClipboardList,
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

function ProjectVisual({ project, screen = project, compact = false }) {
  const sizes = compact
    ? '(max-width: 720px) 80vw, (max-width: 1312px) 39vw, 500px'
    : '(max-width: 940px) 80vw, (max-width: 1312px) 44vw, 570px';

  return (
    <div className="project-art" data-project={project.id}>
      {project.photo ? (
        <div className={project.url ? 'project-browser' : 'project-tablet'}>
          {project.url && <div className="project-address">{new URL(project.url).hostname}</div>}
          <ProjectImage project={screen} sizes={sizes} loading={compact ? 'lazy' : 'eager'} />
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
          <div className="project-card-meta">
            <p className="project-label">{project.classification}{project.client && ' · ' + project.client}</p>
            {project.url && (
              <a href={project.url} rel="noreferrer" aria-label={'Visit site for ' + project.title}>
                Visit site <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <p>{project.shortDesc}</p>
        </li>
      ))}
    </ul>
  );
}

function ProjectFigure({ project }) {
  const viewer = useRef(null);
  const [index, setIndex] = useState(0);
  if (!project.photo) return <ProjectVisual project={project} />;
  const screens = [project, ...(project.extraScreens || [])];
  const screen = screens[index];
  const fullImage = '/images/proof/' + screen.photo + '.webp';

  function step(delta) {
    setIndex(current => (current + delta + screens.length) % screens.length);
  }

  function openImage(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.current?.showModal) return;
    event.preventDefault();
    viewer.current.showModal();
  }

  return (
    <figure>
      <ProjectVisual project={project} screen={screen} />
      {screens.length > 1 && (
        <div className="project-screens" role="group" aria-label="Project screenshots">
          {screens.map((item, i) => (
            <button type="button" key={item.photo} aria-pressed={index === i} onClick={() => setIndex(i)}>
              <img src={'/images/proof/' + item.photo + '-small.webp'} alt="" width="48" height="30" />
              {item.screenLabel}
            </button>
          ))}
        </div>
      )}
      <dialog ref={viewer} aria-label={screen.caption} className="project-viewer"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}>
        <form method="dialog">
          {project.title}
          <button type="submit"><X size={18} aria-hidden="true" /> Close</button>
        </form>
        <img src={fullImage} alt={screen.alt}
          width={screen.width} height={screen.height} loading="lazy" />
        {screens.length > 1 && (
          <div className="project-pager">
            <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
            <span aria-live="polite">{index + 1} / {screens.length} · {screen.caption}</span>
            <button type="button" aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
        )}
      </dialog>
      <figcaption>
        <span aria-live="polite">{screen.caption}</span>
        <a href={fullImage} onClick={openImage} aria-haspopup="dialog">
          <Maximize2 size={16} aria-hidden="true" />View full image
        </a>
      </figcaption>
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
          {project.implementation && (
            <div className="project-implementation">
              <h3>How we built it</h3>
              <p>{project.implementation}</p>
            </div>
          )}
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
