export default function SectionHeading({ index, eyebrow, title, lead, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <span className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>
        {index ? <span className="text-slate-500">{index}</span> : null}
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {lead ? <p className={`section-lead ${align === 'center' ? 'mx-auto' : ''}`}>{lead}</p> : null}
    </div>
  );
}
