// Questions and answers, shown in full so people and search tools read the same text.
export default function Faq({ items, title = "Questions and answers" }) {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{title}</h2>
      {items.map(([q, a]) => (
        <div key={q} className="row stack">
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </section>
  );
}
