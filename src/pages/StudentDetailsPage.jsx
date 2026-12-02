import { Link, useParams } from "react-router"

export default function StudentDetailsPage({ students }) {
  const { id } = useParams()
  const student = students.find(s => s.id === Number(id))

  if (!student) {
    return (
      <section className="student-details">
        <h2>Nie znaleziono studenta</h2>
        <p>Nie znaleziono studenta.</p>
        <Link to="/students" className="btn-link">
          Powrót do listy
        </Link>
      </section>
    )
  }

  return (
    <section className="student-details">
      <h1>{student.fullName}</h1>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek:</strong> {student.fieldOfStudy}</p>
      <p><strong>Rok studiów:</strong> {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
      <p>
        <strong>Data dodania:</strong>{" "}
        {new Date(student.createdAt).toLocaleString("pl-PL")}
      </p>

      <div className="student-actions">
        <Link to="/students" className="btn-link">
          Powrót do listy
        </Link>
      </div>
    </section>
  )
}