import Container from '../../common/Container'

const skillRows = [
  {
    direction: 'left',
    duration: '45s',
    skills: [
      { name: 'HTML', icon: 'html5/html5-original.svg' },
      { name: 'CSS3', icon: 'css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'typescript/typescript-original.svg' },
      { name: 'React.js', icon: 'react/react-original.svg' },
      { name: 'Next.js', icon: 'nextjs/nextjs-original.svg', invert: true }
    ]
  },
  {
    direction: 'right',
    duration: '40s',
    skills: [
      { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', icon: 'bootstrap/bootstrap-original.svg' },
      { name: 'Node.js', icon: 'nodejs/nodejs-original.svg' },
      { name: 'Express.js', icon: 'express/express-original.svg', invert: true },
      { name: 'REST APIs', icon: null, short: 'API' }
    ]
  },
  {
    direction: 'left',
    duration: '42s',
    skills: [
      { name: 'System Design', icon: null, short: 'SD' },
      { name: 'MongoDB', icon: 'mongodb/mongodb-original.svg' },
      { name: 'Mongoose', icon: 'mongoose/mongoose-original.svg' },
      { name: 'Git', icon: 'git/git-original.svg' },
      { name: 'Docker', icon: 'docker/docker-original.svg' }
    ]
  }
]

const SkillCard = ({ skill, hidden }) => {
  return (
    <div className="skill-card" aria-hidden={hidden ? 'true' : undefined}>
      <span className="skill-icon-wrap">
        <span className="skill-logo">
          {skill.icon ? (
            <img
              src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}`}
              alt={hidden ? '' : `${skill.name} logo`}
              loading="lazy"
              className={skill.invert ? 'skill-icon-invert' : ''}
            />
          ) : (
            <span className="text-lg font-bold text-(--portfolio-primary)">
              {skill.short}
            </span>
          )}
        </span>
      </span>

      <span className="skill-name">{skill.name}</span>
    </div>
  )
}

const SkillsPreview = () => {
  return (
    <section
      className="relative isolate overflow-hidden bg-(--portfolio-background) py-20 text-(--portfolio-text) sm:py-24 lg:py-28"
      aria-labelledby="skills-preview-title"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-(--portfolio-primary)/10 blur-[120px]" />

      {/* Background Dots */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(148,163,184,0.45) 1.5px, transparent 1.5px)',
          backgroundSize: '110px 110px'
        }}
      />

      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-(--portfolio-primary)">
            Skills
          </p>

          <h2
            id="skills-preview-title"
            className="text-3xl font-bold leading-tight sm:text-4xl"
          >
            Technologies I work with
          </h2>

          <p className="mt-4 text-base leading-7 muted-text sm:text-lg">
            Tools and technologies I use daily to build modern web applications.
          </p>
        </div>

        {/* Skill Rows */}
        <div className="mx-auto mt-14 flex flex-col gap-6">
          {skillRows.map((row, index) => (
            <div key={index} className="skill-fade overflow-hidden">
              <div
                className={`skill-row ${row.direction === 'right' ? 'skill-row-reverse' : ''}`}
                style={{ animationDuration: row.duration }}
              >
                {row.skills.map((skill) => (
                  <SkillCard key={`row-${index}-${skill.name}`} skill={skill} />
                ))}

                {row.skills.map((skill) => (
                  <SkillCard
                    key={`row-${index}-${skill.name}-copy`}
                    skill={skill}
                    hidden
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default SkillsPreview