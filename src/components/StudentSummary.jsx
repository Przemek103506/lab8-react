export default function StudentSummary({ total, active, filtered }) {
  return (
    <section aria-label="Podsumowanie" className="student-summary">
      <p>Wszyscy studenci: {total}</p>
      <p>Aktywni studenci: {active}</p>
      <p>Wyniki filtrowania: {filtered}</p>
    </section>
  )
}