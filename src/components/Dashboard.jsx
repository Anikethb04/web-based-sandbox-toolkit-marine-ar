export default function Dashboard({ projects, onCreateNew, onOpenBuilder }) {
  return (
    <main className="dashboard-page">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Marine AR Toolkit</p>
          <h1>Build reusable AR scene modules in the browser.</h1>
          <p className="hero-copy">
            Prototype marine learning scenes with a structured editor, attach behavior
            templates, and export clean JSON for future AR pipelines.
          </p>
        </div>
        <button className="primary-button" onClick={onCreateNew}>
          Create New Module
        </button>
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Mock Modules</p>
            <h2>Recent sandbox projects</h2>
          </div>
          <button className="ghost-button" onClick={onOpenBuilder}>
            Open Scene Builder
          </button>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <p className="project-date">Updated {project.updatedAt}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <button className="secondary-button" onClick={onOpenBuilder}>
                Open Builder
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
