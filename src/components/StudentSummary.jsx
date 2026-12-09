export default function StudentSummary({ total, page, pages, activeCount }) {
  return (
    <section aria-label="Podsumowanie i paginacja" className="student-summary">
      <p>Wszyscy studenci (total): {total}</p>
      {typeof activeCount === "number" && (
        <p>Aktywni na stronie: {activeCount}</p>
      )}
      <p>
        Strona: {page} z {pages}
      </p>
    </section>
  )
}