import Link from 'next/link';

const profile = {
  name: 'Tulasi Reddy Ramidi',
  github: 'https://github.com/ramiditulasi',
  email: 'ramiditulasi@gmail.com',
  phone: '+91 88853 36249',
  linkedin: 'https://www.linkedin.com/in/tulasi-reddy-ramidi-58800a301/',
  location: 'Hyderabad, India',
};

const projects = [
  {
    number: '01', category: 'Machine Learning', title: 'Credit Card Fraud Detection',
    description: 'Built an end-to-end fraud classifier on 283K transactions, removing 1,081 duplicates and using a leakage-safe train/validation/test split. Logistic Regression reached 0.74 cross-validated average precision (vs 0.002 baseline) and 87% fraud recall, with threshold analysis for precision/recall trade-offs, served through FastAPI and a browser prediction UI.',
    tags: ['Python', 'scikit-learn', 'FastAPI', 'pandas', 'NumPy'],
    repositoryUrl: 'https://github.com/ramiditulasi/Credit-Card-Fraud-Detection',
  },
  {
    number: '02', category: 'Data Analytics', title: 'Online Retail Analytics & RFM',
    description: 'Analyzed 541,909 retail invoice records, cleaned data, and used RFM customer segmentation with SQL, Python, and Power BI dashboards.',
    tags: ['Python', 'SQL', 'Power BI', 'MySQL', 'Excel'],
    repositoryUrl: 'https://github.com/ramiditulasi/ONLINE-RETAIL-Business-and-Analytics',
  },
  {
    number: '03', category: 'Android & Cloud', title: 'Surplus Food Donation App',
    description: 'Created an Android app connecting surplus-food donors with recipients, with Firebase authentication, live listings, and Google Maps location support.',
    tags: ['Java', 'Android', 'Firebase', 'Google Maps API'],
  },
  {
    number: '04', category: 'Healthcare AI Prototype', title: 'Medical Image Detection & NLP Chatbot',
    description: 'Prototyped medical-image classification and paired it with an interactive NLP chatbot backed by Flask.',
    tags: ['Python', 'Flask', 'Machine Learning', 'NLP'],
    repositoryUrl: 'https://github.com/AdvaithMahendrakar12/ai-healthcare-system-',
  },
  {
    number: '05', category: 'Productivity', title: 'DevTrack Task Manager',
    description: 'Helps organize everyday tasks and sends email reminders to keep daily plans on track.',
    tags: ['TypeScript', 'Task Management', 'Email Reminders'],
    repositoryUrl: 'https://github.com/ramiditulasi/devtrack',
    liveUrl: 'https://devtrack-delta-two.vercel.app',
  },
  {
    number: '06', category: 'Full-Stack E-Commerce', title: 'E-Commerce Men’s Online Shopping Store',
    description: 'Built a menswear store with a customer portal and admin panel: Supabase auth with email verification, stock-safe checkout that prevents overselling, live order tracking, and email notifications for every order update.',
    tags: ['Next.js', 'NestJS', 'TypeScript', 'Supabase', 'Nodemailer'],
    repositoryUrl: 'https://github.com/ramiditulasi/ONLINE-RETAIL-Business-',
    liveUrl: 'https://gentry-shop.vercel.app/admin/orders',
  },
  {
    number: '07', category: 'Machine Learning Regression', title: 'Medical Insurance Charge Estimator',
    description: 'Built a regression pipeline to predict medical insurance charges: SQL ingestion and data-quality checks, EDA, interaction features, and a tuned HistGradientBoosting model that reached R² 0.925 and MAE ≈ 1,022 (vs 8,141 for a median baseline). Served via FastAPI with a browser UI and covered by 24 pytest tests.',
    tags: ['Python', 'scikit-learn', 'FastAPI', 'SQL', 'pytest'],
    repositoryUrl: 'https://github.com/ramiditulasi/Medical-Insurance-Charge-Estimator',
  },
  {
    number: '08', category: 'NLP Text Classification', title: 'SMS Spam Detector',
    description: 'Built an end-to-end spam classifier on 5,572 SMS messages with SQL ingestion, a leakage-safe grouped split, and comparisons of classical, neural, and DistilBERT models. The chosen TF-IDF LinearSVC scored 0.98 precision and recall on held-out data, with a human-review band, a FastAPI service and web UI, and 26 tests.',
    tags: ['Python', 'NLP', 'scikit-learn', 'FastAPI', 'TF-IDF'],
    repositoryUrl: 'https://github.com/ramiditulasi/SMS-Spam-Detector',
  },
  {
    number: '09', category: 'Computer Vision', title: 'Fashion-MNIST Image Classification',
    description: 'Compared pixel-based logistic regression, HOG + SVM, a small CNN, and ResNet18 transfer learning on 70,000 Fashion-MNIST images. ResNet18 reached 94.8% test accuracy (vs 84.3% for the baseline), and the CNN is served through a FastAPI service with a web UI for image upload.',
    tags: ['Python', 'PyTorch', 'Computer Vision', 'CNN', 'FastAPI'],
    repositoryUrl: 'https://github.com/ramiditulasi/Fashion-MNIST-Computer-Vision-Image-Classification',
  },
];

function AppLink({ to, children, ...props }) {
  return <Link href={to} {...props}>{children}</Link>;
}

function PageNav({ active }) {
  return <nav className="page-nav" aria-label="Primary navigation">
    <AppLink className="wordmark" to="/">TRR<span>.</span></AppLink>
    <div>
      {['Home', 'About', 'GitHub', 'Projects', 'Contact'].map((name) => {
        const slug = name === 'Home' ? '/' : `/${name.toLowerCase()}`;
        return <AppLink key={name} to={slug} className={active === name ? 'active' : undefined} aria-current={active === name ? 'page' : undefined}>{name}</AppLink>;
      })}
    </div>
  </nav>;
}

function Footer({ secondary = profile.location }) {
  return <footer className="page-footer"><span>© 2026 {profile.name}</span><span>{secondary}</span></footer>;
}

function SectionHeading({ kicker, title, children }) {
  return <div className="section-heading"><p className="section-kicker">{kicker}</p><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

function ProjectCards({ compact = false }) {
  const list = compact ? projects.slice(0, 2) : projects;
  return <div className="projects-grid">{list.map((project) => <article className="project-card" key={project.number}>
    <div className="project-topline"><span>{project.number} / {project.category}</span><span className="project-mark" aria-hidden="true">↗</span></div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <ul className="project-tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
    {(project.liveUrl || project.repositoryUrl) && <div className="project-links">
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
      {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">Source code ↗</a>}
    </div>}
  </article>)}</div>;
}

const skillGroups = [
  ['Languages', ['Java', 'Python', 'JavaScript', 'SQL']],
  ['Core Computer Science', ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'DBMS', 'RESTful Architecture']],
  ['Web & Databases', ['React.js', 'Node.js', 'Express.js', 'HTML5', 'CSS3', 'MySQL', 'Firebase']],
  ['Data & Machine Learning', ['Power BI', 'Excel', 'pandas', 'NumPy', 'Machine Learning', 'NLP', 'EDA', 'RFM Analysis']],
  ['Backend & Mobile', ['FastAPI', 'Flask', 'Android Studio', 'XML', 'Google Maps API']],
  ['Cloud & Developer Tools', ['AWS', 'UiPath', 'Git', 'GitHub', 'VS Code', 'JupyterLab']],
];

function Skills({ compact = false }) {
  const groups = compact ? skillGroups.slice(0, 3) : skillGroups;
  return <div className="skills-grid">{groups.map(([title, skills]) => <article className="skill-card" key={title}>
    <h3>{title}</h3><ul className="skill-list">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
  </article>)}</div>;
}

export function HomePage() {
  return <div className="portfolio-shell">
    <aside className="section-rail" aria-label="Portfolio navigation">
      <a className="rail-link is-current" href="#home" aria-current="page"><span>—</span> Home</a>
      <a className="rail-link" href="#about"><span>—</span> About</a>
      <a className="rail-link" href="#github"><span>—</span> GitHub</a>
      <a className="rail-link" href="#skills"><span>—</span> Skills</a>
      <a className="rail-link" href="#projects"><span>—</span> Projects</a>
      <a className="rail-link" href="#contact"><span>—</span> Contact</a>
    </aside>
    <main className="site-content">
      <section className="hero" id="home" aria-labelledby="intro-title">
        <div className="watermark" aria-hidden="true">TRR</div>
        <p className="hero-note">Information Technology graduate<br/>Building useful things with code.</p>
        <figure className="portrait"><img src="/assets/profile-cutout.png" alt={`Portrait of ${profile.name}`} /></figure>
        <div className="hero-copy">
          <p className="availability"><span className="status-dot" aria-hidden="true"/> Open to software engineering roles</p>
          <h1 id="intro-title">Namaste <span className="lightning" aria-hidden="true">⚡</span></h1>
          <p className="person-name">{profile.name}</p><p className="role">Software Engineer</p>
          <p className="intro">I build practical web and AI applications, from full-stack tools to machine learning projects.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">View Projects <span>→</span></a><a className="button button-secondary" href="/Tulasi_Reddy_Ramidi_Resume.pdf" target="_blank" rel="noreferrer">Resume <span>↗</span></a><a className="button button-secondary" href="#contact">Get in touch</a></div>
        </div>
      </section>

      <section className="content-section about-section" id="about" aria-labelledby="about-title">
        <div className="section-heading"><p className="section-kicker">A little about me</p><h2 id="about-title">Curious by nature.<br/>Builder by choice.</h2><p>I’m {profile.name}, an Information Technology graduate who enjoys turning thoughtful ideas into practical software.</p></div>
        <div className="about-layout"><div className="about-copy"><p className="section-kicker">My approach</p><h2>Technology should make everyday work simpler.</h2><p>I work across web development, data analytics, and machine learning. I like understanding the real problem first, then building a clear, useful solution that people can rely on.</p><p>My projects have taken me from full-stack applications to customer analytics and AI prototypes. Along the way, I’ve built a strong foundation in programming, databases, APIs, and collaborative development.</p><div className="fact-grid"><div><strong>Based in</strong><span>{profile.location}</span></div><div><strong>Focus</strong><span>Software engineering</span></div><div><strong>Enjoy</strong><span>Learning by building</span></div><div><strong>Currently</strong><span>Open to opportunities</span></div></div></div></div>
      </section>

      <section className="github-layout github-embedded" id="github" aria-labelledby="github-title">
        <div className="github-dashboard"><header className="github-header"><div><p className="section-kicker">Developer profile</p><h2 id="github-title">GitHub<span>.</span></h2><p>Code, experiments, and projects by {profile.name}.</p></div><a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">Visit my GitHub <span>↗</span></a></header>
          <div className="github-tiles" aria-label="GitHub projects">
            <a className="github-tile tile-fraud" href="https://github.com/ramiditulasi/Credit-Card-Fraud-Detection" target="_blank" rel="noreferrer"><span className="tile-index">01 / MACHINE LEARNING</span><span className="tile-art art-orbit" aria-hidden="true">◎</span><strong>Credit Card<br/>Fraud Detection</strong><span className="tile-tags">Python · scikit-learn · FastAPI</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-retail" href="https://github.com/ramiditulasi/ONLINE-RETAIL-Business-and-Analytics" target="_blank" rel="noreferrer"><span className="tile-index">02 / DATA ANALYTICS</span><span className="tile-art art-chart" aria-hidden="true"><b/><b/><b/><b/><b/><b/></span><strong>Online Retail<br/>Analytics &amp; RFM</strong><span className="tile-tags">SQL · Python · Power BI</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-donation" href="#projects"><span className="tile-index">03 / ANDROID &amp; CLOUD</span><span className="tile-art art-pin" aria-hidden="true">⌖</span><strong>Surplus Food<br/>Donation App</strong><span className="tile-tags">Java · Firebase · Maps</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-health" href="https://github.com/AdvaithMahendrakar12/ai-healthcare-system-" target="_blank" rel="noreferrer"><span className="tile-index">04 / HEALTHCARE AI</span><span className="tile-art art-cross" aria-hidden="true">＋</span><strong>Medical Image Detection<br/>&amp; NLP Chatbot</strong><span className="tile-tags">Python · Flask · NLP</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-devtrack" href="https://github.com/ramiditulasi/devtrack" target="_blank" rel="noreferrer"><span className="tile-index">05 / PRODUCTIVITY</span><span className="tile-art art-devtrack" aria-hidden="true">✓</span><strong>DevTrack<br/>Task Manager</strong><span className="tile-tags">TypeScript · Email Reminders</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-store" href="https://github.com/ramiditulasi/ONLINE-RETAIL-Business-" target="_blank" rel="noreferrer"><span className="tile-index">06 / E-COMMERCE</span><span className="tile-art art-store" aria-hidden="true">🛍</span><strong>E-Commerce Men’s<br/>Online Shopping Store</strong><span className="tile-tags">Next.js · NestJS · Supabase</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-insurance" href="https://github.com/ramiditulasi/Medical-Insurance-Charge-Estimator" target="_blank" rel="noreferrer"><span className="tile-index">07 / ML REGRESSION</span><span className="tile-art art-insurance" aria-hidden="true">📈</span><strong>Medical Insurance<br/>Charge Estimator</strong><span className="tile-tags">Python · FastAPI · scikit-learn</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-spam" href="https://github.com/ramiditulasi/SMS-Spam-Detector" target="_blank" rel="noreferrer"><span className="tile-index">08 / NLP</span><span className="tile-art art-spam" aria-hidden="true">✉</span><strong>SMS Spam<br/>Detector</strong><span className="tile-tags">Python · NLP · FastAPI</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-vision" href="https://github.com/ramiditulasi/Fashion-MNIST-Computer-Vision-Image-Classification" target="_blank" rel="noreferrer"><span className="tile-index">09 / COMPUTER VISION</span><span className="tile-art art-vision" aria-hidden="true">👕</span><strong>Fashion-MNIST<br/>Image Classification</strong><span className="tile-tags">Python · PyTorch · CNN</span><span className="tile-arrow">↗</span></a>
            <a className="github-tile tile-profile" href={profile.github} target="_blank" rel="noreferrer"><span className="tile-index">PROFILE</span><span className="github-mark" aria-hidden="true">◉</span><strong>Browse repositories<br/>and source code</strong><span className="tile-tags">github.com/ramiditulasi</span><span className="tile-arrow">↗</span></a>
            <div className="github-tile tile-languages"><span className="tile-index">TOOLKIT</span><strong>Languages &amp; tools</strong><div className="language-chips">{['Python','Java','JavaScript','SQL','React','FastAPI','Firebase','Power BI'].map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          </div>
        </div>
      </section>

      <section className="content-section skills-section" id="skills"><SectionHeading kicker="Technical toolbelt" title="Skills & Technologies">Tools and foundations I use across software engineering, data, and machine learning projects.</SectionHeading><Skills /></section>

      <section className="content-section projects-section" id="projects">
        <div className="section-heading projects-heading"><div><p className="section-kicker">Hands-on experience</p><h2>Featured Projects</h2><p>Selected software, analytics, and machine learning work from my portfolio.</p></div></div>
        <ProjectCards />
      </section>

      <section className="content-section home-contact" id="contact"><div className="section-heading"><p className="section-kicker">Get in touch</p><h2>Let’s make<br/><span>something useful.</span></h2><p>I’m open to software engineering opportunities, collaborations, and thoughtful conversations about technology.</p></div>
        <div className="contact-card"><p className="section-kicker">Contact</p><a className="contact-link" href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong><span>↗</span></a><a className="contact-link" href="tel:+918885336249"><span>Phone</span><strong>{profile.phone}</strong><span>↗</span></a><a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Let’s connect professionally</strong><span>↗</span></a><a className="contact-link" href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>Explore my repositories</strong><span>↗</span></a></div>
      </section>
    </main>
    <Footer />
  </div>;
}
