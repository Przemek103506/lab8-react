import { Link } from "react-router"

export default function StudentCard({
  student,
  selected,
  toggling = false,
  deleting = false,
  onSelect,
  onDelete,
  onToggleActive
}) {
  return (
    <article className={selected ? "student-card selected" : "student-card"}>
      <h2>
        <Link to={`/students/${student.id}`}>{student.fullName}</Link>
      </h2>
      <p>{student.email}</p>
      <p>{student.city}</p>
      <p>
        {student.fieldOfStudy}, rok {student.year}
      </p>

      <div className="student-actions">
        <label>
          <input
            type="checkbox"
            checked={student.active}
            disabled={!onToggleActive || toggling}
            onChange={() => onToggleActive?.(student.id)}
          />
          {toggling ? "Zapisywanie..." : "Aktywny"}
        </label>

        <Link to={`/students/${student.id}`} className="btn-link">
          Szczegóły
        </Link>

        {onSelect && (
          <button type="button" onClick={() => onSelect(student.id)}>
            Podgląd
          </button>
        )}

        <button
          type="button"
          disabled={!onDelete || deleting}
          aria-label={`Usuń ${student.fullName}`}
          onClick={() => onDelete?.(student.id)}
        >
          {deleting ? "Usuwanie..." : "Usuń"}
        </button>
      </div>
    </article>
  )
}