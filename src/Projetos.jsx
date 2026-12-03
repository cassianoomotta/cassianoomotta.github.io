import { useState, useEffect } from 'react';
import { FileText, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2, X, ExternalLink } from 'lucide-react';
import './Projetos.css';

const projectsData = [
  {
    title: 'TechFitness',
    status: 'CONCLUÍDO',
    logoUrl: '/techfitness-icon.png',
    lightLogoBackground: true,
    screenshots: [
      { url: '/techfitness-1.webp?v=v9', label: 'Landing Page & Apresentação SaaS' },
      { url: '/techfitness-2.webp?v=v9', label: 'Portal de Login & Autenticação' },
      { url: '/techfitness-3.webp?v=v10', label: 'Dashboard do Treinador (Prescrição & Alunos)' },
      { url: '/techfitness-4.webp?v=v10', label: 'Dashboard do Aluno (Cockpit RPG & Gamificação)' }
    ],
    description: {
      desafio: 'Acompanhar alunos, treinos e evolução física em um só lugar.',
      solucao: 'Criei um painel para treinadores e uma área do aluno com metas e registro de treinos.',
      impacto: 'O treinador consulta medidas e prescreve treinos. O aluno acompanha sua evolução.'
    },
    details: 'O painel usa gráficos de evolução e oferece um assistente de IA para prescrição periodizada. Na área do aluno, treinos e check-ins alimentam níveis, XP, sequências e a Liga dos Titãs.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'IA', 'React', 'Tailwind CSS', 'Prisma', 'NextAuth', 'Gráficos SVG', 'Gemini', 'OpenAI'],
    link: 'https://github.com/cassianoomotta/TechFitness',
    demoUrl: 'https://tech-fitness.vercel.app/'
  },
  {
    title: 'Arandu',
    status: 'CONCLUÍDO',
    logoUrl: '/arandu-logo.webp?v=2',
    screenshots: [
      { url: '/arandu-1.webp?v=v8', label: 'Portal de Notícias & Curadoria IA' },
      { url: '/arandu-2.webp?v=v8', label: 'Landing Page & Captura de Leads' },
      { url: '/arandu-3.webp?v=v8', label: 'Login do Painel Administrativo' },
      { url: '/arandu-4.webp?v=v11', label: 'Painel Admin, Pipeline & Métricas IA' }
    ],
    description: {
      desafio: 'Encontrar notícias relevantes e organizar o acompanhamento de contatos comerciais.',
      solucao: 'Um portal com curadoria de notícias por IA e um painel para gerenciar leads.',
      impacto: 'A equipe consulta resumos e acompanha os contatos em um fluxo centralizado.'
    },
    details: 'Agentes com Gemini selecionam e sintetizam notícias. O painel administrativo acompanha o processamento das matérias, as métricas da curadoria e as etapas do funil de leads.',
    tech: ['Python', 'FastAPI', 'Gemini', 'SQL', 'Agentes de IA'],
    link: 'https://github.com/cassianoomotta/arandu',
    demoUrl: 'https://arandu-tau.vercel.app/'
  },
  {
    title: 'Radar Global',
    status: 'CONCLUÍDO',
    logoUrl: '/radar-logo.svg',
    screenshots: [
      { url: '/radar-1.webp?v=pages', label: 'Panorama e filtros do Radar Global' },
      { url: '/radar-2.webp?v=pages', label: 'Principais notícias do dia' },
      { url: '/radar-3.webp?v=pages', label: 'Principais notícias da semana' }
    ],
    description: {
      desafio: 'Acompanhar notícias geopolíticas de várias fontes e em outros idiomas.',
      solucao: 'O Radar reúne 14 fontes RSS, filtra manchetes repetidas e traduz títulos e resumos.',
      impacto: 'O leitor consulta as notícias do dia e da semana em português, com busca e filtros.'
    },
    details: 'A coleta em Python roda em paralelo e é agendada a cada 15 minutos pelo GitHub Actions. O GitHub Pages entrega o feed já processado, com links para as fontes originais.',
    tech: ['Python', 'RSS', 'GitHub Actions', 'GitHub Pages', 'JavaScript', 'Pytest'],
    link: 'https://github.com/cassianoomotta/app-noticias',
    demoUrl: 'https://cassianoomotta.github.io/app-noticias/'
  },
  {
    title: 'GeoAlerta',
    status: 'EM_DESENVOLVIMENTO',
    logoUrl: '/geoalerta-logo.png',
    lightLogoBackground: true,
    screenshots: [
      { url: '/geoalerta-1.webp?v=v3', label: 'PWA Cidadão (Registro 1-Clique & GPS Nativo)' },
      { url: '/geoalerta-2.webp?v=v3', label: 'Painel Tático Digital (Mapa Leaflet & Manchas de Risco)' },
      { url: '/geoalerta-3.webp?v=v3', label: 'Gabinete de Crise (Tabela Operacional & Exportação CSV)' },
      { url: '/geoalerta-4.webp?v=v3', label: 'Gestão de Abrigos, Recursos & Equipes de Resgate' }
    ],
    description: {
      desafio: 'Organizar pedidos de ajuda e recursos durante desastres.',
      solucao: 'Registro de ocorrências pelo celular e painel de crise com mapa.',
      impacto: 'Reúne ocorrências, equipes e abrigos para apoiar a coordenação do atendimento.'
    },
    details: 'O registro inclui localização e fotos. O painel cruza ocorrências com áreas de inundação e reúne a gestão de equipes em campo, abrigos e donativos, com exportação em CSV.',
    tech: ['Next.js', 'Supabase', 'PostGIS', 'Leaflet', 'TypeScript', 'React', 'Tailwind CSS', 'Turf.js', 'PWA']
  },
  {
    title: 'Adaptador de Currículo para Vagas',
    status: 'EM_DESENVOLVIMENTO',
    icon: <FileText size={26} />,
    description: {
      desafio: 'Adaptar o currículo aos requisitos de cada vaga.',
      solucao: 'A ferramenta compara o perfil do LinkedIn com a vaga e gera um currículo em PDF.',
      impacto: 'O candidato revisa as experiências destacadas antes de enviar o documento.'
    },
    details: 'O fluxo extrai as informações do PDF do LinkedIn, compara experiências e habilidades com a descrição da vaga e sinaliza requisitos sem correspondência no perfil enviado.',
    tech: ['Next.js', 'TypeScript', 'Gemini', 'Puppeteer']
  },
  {
    title: 'Agro PDF Extractor',
    status: 'EM_DESENVOLVIMENTO',
    logoUrl: '/agro-logo.svg',
    description: {
      desafio: 'Extrair dados de documentos agrícolas sem depender de digitação manual.',
      solucao: 'A ferramenta combina regras, leitura de PDFs digitalizados e IA local.',
      impacto: 'Os dados extraídos ficam estruturados para revisão e exportação em planilhas.'
    },
    details: 'Expressões regulares e um modelo Gemma 3 via Ollama processam o conteúdo localmente. O Tesseract lê PDFs digitalizados e os dados podem ser exportados para Excel.',
    tech: ['Node.js', 'Gemma 3', 'Ollama', 'Tesseract OCR']
  }
];

const landingPagesData = [
  {
    title: 'Ju Eventos',
    status: 'EM_DESENVOLVIMENTO',
    logoUrl: '/ju-eventos-logo.webp',
    screenshots: [
      { url: '/ju-eventos-1.webp', label: 'Página inicial da Ju Eventos' },
      { url: '/ju-eventos-2.webp', label: 'Monte sua festa e escolha as peças' }
    ],
    description: {
      desafio: 'Reunir serviços, decorações e opções de locação em um só lugar.',
      solucao: 'Criei uma landing page com galeria, catálogo de peças e montador de festas.',
      impacto: 'O cliente leva a seleção e os dados do evento para o pedido de orçamento no WhatsApp.'
    },
    details: 'O montador salva o rascunho no navegador. O cliente pode incluir tema, data, local e peças e revisar a mensagem antes de enviar. A Ju confirma valores e disponibilidade na conversa.',
    tech: ['React', 'TypeScript', 'CSS', 'Vite', 'localStorage'],
    demoUrl: 'https://ju-eventos.netlify.app/',
    demoLabel: 'Acessar landing page'
  }
];

function fadeGalleryImage(image, animate) {
  image.getAnimations().find(animation => animation.id === 'gallery-fade')?.cancel();

  if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const fade = image.animate([{ opacity: 0.55 }, { opacity: 1 }], {
    duration: 180,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)'
  });
  fade.id = 'gallery-fade';
}

function ProjectCardGallery({ screenshots, onOpenModal, projectTitle }) {
  const [{ currentIdx, animate }, setGallery] = useState({ currentIdx: 0, animate: false });

  if (!screenshots || screenshots.length === 0) return null;

  const moveGallery = (event, step) => {
    event.stopPropagation();
    const animate = event.detail > 0;
    setGallery(({ currentIdx }) => ({
      currentIdx: (currentIdx + step + screenshots.length) % screenshots.length,
      animate
    }));
  };

  const currentItem = screenshots[currentIdx];
  const openGallery = (event) => {
    event.stopPropagation();
    onOpenModal(screenshots, currentIdx, projectTitle, event.detail > 0);
  };

  return (
    <div
      onClick={openGallery}
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(0, 0, 0, 0.4)',
        cursor: 'pointer',
        group: 'true'
      }}
      className="gallery-container"
    >
      <img
        src={currentItem.url}
        alt={currentItem.label}
        loading="lazy"
        onLoad={(event) => fadeGalleryImage(event.currentTarget, animate)}
        style={{
          width: '100%',
          height: '100%',
          transition: 'transform 0.3s ease'
        }}
        className="gallery-image"
      />

      {/* Label Badge Top-Left */}
      <div
        style={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          padding: '3px 8px',
          borderRadius: '4px',
          background: 'rgba(10, 15, 29, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          color: '#fff',
          fontSize: '0.75rem',
          backdropFilter: 'blur(4px)',
          fontFamily: 'monospace'
        }}
      >
        {screenshots.length > 1 ? `[${currentIdx + 1}/${screenshots.length}] ` : ''}{currentItem.label}
      </div>

      {/* Expand Icon Overlay */}
      <button
        type="button"
        aria-label={`Ampliar imagem de ${projectTitle}: ${currentItem.label}`}
        onClick={openGallery}
        className="expand-overlay"
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          padding: '5px',
          borderRadius: '6px',
          background: 'rgba(0, 0, 0, 0.65)',
          color: 'var(--ai-secondary)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
        title="Clique para expandir em tela cheia"
      >
        <Maximize2 size={14} />
      </button>

      {/* Arrow Buttons if multiple screenshots */}
      {screenshots.length > 1 && (
        <>
          <button
            onClick={(event) => moveGallery(event, -1)}
            style={{
              position: 'absolute',
              top: '50%',
              left: '8px',
              transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.65)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
              backdropFilter: 'blur(4px)'
            }}
            title="Anterior"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={(event) => moveGallery(event, 1)}
            style={{
              position: 'absolute',
              top: '50%',
              right: '8px',
              transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.65)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
              backdropFilter: 'blur(4px)'
            }}
            title="Próximo"
          >
            <ChevronRight size={16} />
          </button>

          {/* Dots Indicator Bottom */}
          <div
            style={{
              position: 'absolute',
              bottom: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '6px',
              zIndex: 2
            }}
          >
            {screenshots.map((_, dotIdx) => (
              <span
                key={dotIdx}
                onClick={(e) => {
                  e.stopPropagation();
                  setGallery({ currentIdx: dotIdx, animate: e.detail > 0 });
                }}
                style={{
                  width: dotIdx === currentIdx ? '16px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: dotIdx === currentIdx ? 'var(--ai-secondary)' : 'rgba(255, 255, 255, 0.4)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectTechnologies({ technologies, label }) {
  return (
    <ul className="project-tech mono-text" aria-label={label}>
      {technologies.map(technology => (
        <li key={technology} className="tech-badge">{technology}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, onOpenModal }) {
  const inDevelopment = project.status === 'EM_DESENVOLVIMENTO';
  const featuredTechnologies = project.tech.slice(0, 4);
  const otherTechnologies = project.tech.slice(4);

  return (
    <article className="project-card">
      <div className="project-card-header">
        <div className={`project-logo${project.lightLogoBackground ? ' project-logo-light' : ''}`} aria-hidden="true">
          {project.logoUrl ? <img src={project.logoUrl} alt="" /> : project.icon}
        </div>
        <div className="project-card-identity">
          <h3>{project.title}</h3>
          <span className={`project-status mono-text${inDevelopment ? ' wip' : ''}`}>
            {inDevelopment ? 'Em desenvolvimento' : 'Concluído'}
          </span>
        </div>
      </div>

      <ProjectCardGallery
        screenshots={project.screenshots}
        onOpenModal={onOpenModal}
        projectTitle={project.title}
      />

      <div className="project-body">
        <div className="project-description">
          <p><strong>Desafio</strong>{project.description.desafio}</p>
          <p><strong>Solução</strong>{project.description.solucao}</p>
          <p><strong>Impacto</strong>{project.description.impacto}</p>
        </div>

        <details className="project-disclosure">
          <summary>
            <ChevronDown size={16} aria-hidden="true" />
            <span>Ver detalhes do projeto</span>
          </summary>
          <div className="project-disclosure-content">
            <p>{project.details}</p>
            {otherTechnologies.length > 0 && (
              <ProjectTechnologies technologies={otherTechnologies} label="Outras tecnologias" />
            )}
          </div>
        </details>
      </div>

      <div className="project-details">
        <ProjectTechnologies technologies={featuredTechnologies} label="Tecnologias principais" />

        <div className="project-links">
          {project.demoUrl && (
            <a className="btn-ai project-demo-link" href={project.demoUrl} target="_blank" rel="noreferrer">
              {project.demoLabel ?? 'Acessar aplicação'} <ExternalLink size={16} />
            </a>
          )}
          {project.link && (
            <a className="btn-ai" href={project.link} target="_blank" rel="noreferrer">
              Analisar código <ArrowUpRight size={16} />
            </a>
          )}
          {inDevelopment && !project.demoUrl && !project.link && (
            <button className="project-unavailable mono-text" type="button" disabled>
              Em desenvolvimento
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projetos() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    screenshots: [],
    currentIndex: 0,
    title: '',
    animate: false
  });

  const openModal = (screenshots, index, title, animate) => {
    setModalState({
      isOpen: true,
      screenshots,
      currentIndex: index,
      title,
      animate
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const moveModal = (step, animate = false) => {
    setModalState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + step + prev.screenshots.length) % prev.screenshots.length,
      animate
    }));
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalState.isOpen) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight' && modalState.screenshots.length > 1) moveModal(1);
      if (e.key === 'ArrowLeft' && modalState.screenshots.length > 1) moveModal(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState]);

  const currentModalItem = modalState.isOpen ? modalState.screenshots[modalState.currentIndex] : null;

  return (
    <>
      {[
        { id: 'projetos', title: 'Projetos', projects: projectsData, gridClass: 'projects-grid' },
        { id: 'landing-pages', title: 'Landing pages', projects: landingPagesData, gridClass: 'landing-pages-grid' }
      ].map(({ id, title, projects, gridClass }) => (
        <section key={id} id={id} className="ai-container projetos-section" aria-labelledby={`${id}-title`}>
          <div className="section-title">
            <h2 id={`${id}-title`} className="mono-text">{title}</h2>
            <div className="section-line" aria-hidden="true"></div>
          </div>
          <div className={gridClass}>
            {projects.map(project => (
              <ProjectCard key={project.title} project={project} onOpenModal={openModal} />
            ))}
          </div>
        </section>
      ))}

      {/* Lightbox Modal for Fullscreen Image Viewing */}
      {modalState.isOpen && currentModalItem && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(5, 8, 18, 0.92)',
            backdropFilter: 'blur(10px)',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          {/* Header Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              top: '1.5rem',
              left: '2rem',
              right: '2rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#fff',
              zIndex: 100000
            }}
          >
            <div>
              <h4 className="mono-text" style={{ color: '#fff', fontSize: '1.1rem', margin: 0 }}>
                {modalState.title}
              </h4>
              <p style={{ color: 'var(--ai-secondary)', fontSize: '0.85rem', margin: '2px 0 0 0' }}>
                {modalState.screenshots.length > 1 ? `[${modalState.currentIndex + 1}/${modalState.screenshots.length}] ` : ''}{currentModalItem.label}
              </p>
            </div>

            <button
              onClick={closeModal}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              title="Fechar (Esc)"
            >
              <X size={22} />
            </button>
          </div>

          {/* Modal Image Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '80vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <img
              src={currentModalItem.url}
              alt={currentModalItem.label}
              onLoad={(event) => fadeGalleryImage(event.currentTarget, modalState.animate)}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                display: 'block'
              }}
            />

            {/* Modal Navigation Arrows */}
            {modalState.screenshots.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    moveModal(-1, e.detail > 0);
                  }}
                  style={{
                    position: 'absolute',
                    left: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0, 0, 0, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backdropFilter: 'blur(5px)'
                  }}
                  title="Anterior (Seta Esquerda)"
                >
                  <ChevronLeft size={24} />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    moveModal(1, e.detail > 0);
                  }}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0, 0, 0, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backdropFilter: 'blur(5px)'
                  }}
                  title="Próximo (Seta Direita)"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

