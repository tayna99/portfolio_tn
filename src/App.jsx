const profile = {
  name: '태나',
  role: 'AI Agent Developer',
  email: 'tayna99@example.com',
  github: 'https://github.com/tayna99',
};

const stats = [
  { value: '26', label: 'weeks of AI Agent training' },
  { value: '12', label: 'FAQ stories mapped to JD skills' },
  { value: '6', label: 'core capabilities' },
];

const skills = [
  'LLM orchestration',
  'Prompt engineering',
  'RAG workflow',
  'Backend API',
  'Data analysis',
  'Product planning',
];

const projects = [
  {
    title: 'JD-Based FAQ Portfolio',
    description:
      'AI Agent 직무 JD를 12개의 행동 기반 FAQ로 해석하고, 기존 기획/분석 경험과 기술 훈련을 연결한 포트폴리오입니다.',
  },
  {
    title: 'Agent Workflow Prototype',
    description:
      '사용자 질문을 분류하고, 필요한 도구 호출과 답변 생성을 단계별로 설계하는 에이전트 워크플로우 실험입니다.',
  },
  {
    title: 'RAG Knowledge Map',
    description:
      '문서 검색, 요약, 근거 제시 흐름을 작게 쪼개어 신뢰 가능한 답변 구조를 만드는 학습 프로젝트입니다.',
  },
];

const timeline = [
  '기획과 분석 경험을 바탕으로 문제 정의와 요구사항 정리에 강점이 있습니다.',
  '26주 AI Agent 트랙을 통해 LLM, RAG, 백엔드, 데이터 흐름을 연결해 학습했습니다.',
  '실무자의 언어와 개발자의 구조를 함께 이해하는 AI Agent 개발자로 전환하고 있습니다.',
];

function App() {
  return (
    <main>
      <nav className="nav">
        <a href="#top" className="brand">
          <span>TN</span>
          {profile.name}
        </a>
        <div className="navLinks">
          <a href="#skills">Stack</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="heroContent">
          <p className="eyebrow">React/Vite Portfolio</p>
          <h1>
            AI Agent 개발자로 전환하는
            <span> 기획자형 빌더</span>
          </h1>
          <p className="lead">
            JD를 읽고 필요한 역량을 구조화하며, 기존 기획/분석 경험을 LLM
            워크플로우와 백엔드 구현으로 연결합니다.
          </p>
          <div className="actions">
            <a href="#projects" className="primary">
              프로젝트 보기
            </a>
            <a href={`mailto:${profile.email}`} className="secondary">
              연락하기
            </a>
          </div>
        </div>
        <div className="visual" aria-label="AI agent workflow preview">
          <div className="window">
            <div className="windowTop">
              <span />
              <span />
              <span />
            </div>
            <div className="flow">
              <div>Question</div>
              <div>Intent</div>
              <div>Tools</div>
              <div>Answer</div>
            </div>
          </div>
        </div>
      </section>

      <section className="statsGrid" aria-label="portfolio stats">
        {stats.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="section" id="skills">
        <div className="sectionHeader">
          <p>Capabilities</p>
          <h2>직무 역량을 작은 실행 단위로 나눕니다.</h2>
        </div>
        <div className="skillGrid">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="sectionHeader">
          <p>Projects</p>
          <h2>포트폴리오는 설명보다 흐름을 보여줍니다.</h2>
        </div>
        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div className="sectionHeader">
          <p>Way</p>
          <h2>문제 정의에서 구현까지 이어지는 사람</h2>
        </div>
        <ol className="timeline">
          {timeline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <footer className="footer" id="contact">
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </div>
        <div className="footerLinks">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
