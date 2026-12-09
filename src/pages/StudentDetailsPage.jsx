import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { studentsApi } from "../api/studentsApi"

export default function StudentDetailsPage() {
  const { id } = useParams()
  const [student, setStudent] = useState(null)
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    async function loadStudent() {
      setStatus("loading")
      setError("")
      try {
        const data = await studentsApi.getById(id, {
          signal: controller.signal
        })
        setStudent(data)
        setStatus("data")
      } catch (err) {
        if (err.name === "AbortError") return
        setError(
          err.status === 404
            ? "Student nie istnieje."
            : err.message
        )
        setStatus("error")
      }
    }

    loadStudent()
    return () => controller.abort()
  }, [id])

  if (status === "loading") {
    return <p>Ładowanie...</p>
  }

  if (status === "error") {
    return (
      <section className="student-details">
        <p role="alert">{error}</p>
        <Link to="/students" className="btn-link">
          Powrót do listy
        </Link>
      </section>
    )
  }

  return (
    <article className="student-details">
      <h1>{student.fullName}</h1>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p>
        <strong>Kierunek i rok:</strong> {student.fieldOfStudy}, rok {student.year}
      </p>
      <p>
        <strong>Status:</strong> {student.active ? "aktywny" : "nieaktywny"}
      </p>
      <p><strong>ID:</strong> {student.id}</p>
      {student.createdAt && (
        <p>
          <strong>Data utworzenia:</strong>{" "}
          {new Date(student.createdAt).toLocaleString("pl-PL")}
        </p>
      )}

      <div className="student-actions">
        <Link to={`/students/${student.id}/edit`} className="btn-link">
          Edytuj
        </Link>
        <Link to="/students" className="btn-link">
          Powrót do listy
        </Link>
      </div>
    </article>
  )
}