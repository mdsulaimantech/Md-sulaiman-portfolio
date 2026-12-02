const journeySteps = [
  {
    period: 'Early Days',
    title: 'Interest in Software',
    description: 'I was drawn to software and technology for a long time.'
  },
  {
    period: 'Government Graphic Arts Institute',
    title: 'Getting My Own PC',
    description:
      'When I was admitted to the Government Graphic Arts Institute, I bought my own PC so I could work towards my goals.'
  },
  {
    period: 'October 2024',
    title: 'Starting the Development Journey',
    description: 'I began my journey into software development.'
  },
  {
    period: 'Creative IT Institute',
    title: 'Full Stack Web Development Training',
    description:
      'I took a course to build the skills I needed, and enrolled in full stack web development training at Creative IT Institute.'
  }
]

const JourneyPreview = () => {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
      {journeySteps.map((step, index) => (
        <div
          key={step.title}
          className="flex gap-5 rounded-2xl border theme-border surface-bg p-6 transition duration-300 hover:border-purple-500"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--portfolio-primary) text-sm font-bold text-white">
            {index + 1}
          </span>

          <div>
            <p className="text-sm font-medium text-(--portfolio-primary)">
              {step.period}
            </p>

            <h3 className="mt-1 text-lg font-bold main-text">{step.title}</h3>

            <p className="mt-2 leading-7 muted-text">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default JourneyPreview