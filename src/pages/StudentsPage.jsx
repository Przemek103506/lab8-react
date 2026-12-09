import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { studentsApi } from "../api/studentsApi"
import StudentList from "../components/StudentList"
import StudentForm from "../components/StudentForm"
import { toFieldErrors, toStudentPayload } from "../utils/studentPayload"

export default function StudentsPage() {
  const navigate = useNavigate()

  const [pageData, setPageData] = useState({
    items: [],
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState("")
  const [reloadKey, setReloadKey] = useState(0)

  const [isFormOpen, setIsFormOpen] = useState(true)
  const [formStatus, setFormStatus] = useState("idle")
  const [formError, setFormError] = useState("")
  const [serverErrors, setServerErrors] = useState({})

  const hasActiveFilters = false

  useEffect(() => {
    const controller = new AbortController()

    async function loadStudents() {
      setStatus("loading")
      setError("")
      try {
        const data = await studentsApi.list("?page=1&limit=10", {
          signal: controller.signal
        })
        setPageData(data)
        setStatus("data")
      } catch (err) {
        if (err.name === "AbortError") return
        setError(err.message)
        setStatus("error")
      }
    }

    loadStudents()
    return () => controller.abort()
  }, [reloadKey])

  async function handleAdd(form) {
    setFormStatus("saving")
    setFormError("")
    setServerErrors({})
    try {
      await studentsApi.create(toStudentPayload(form))
      setFormStatus("success")
      setReloadKey(key => key + 1)
      return true
    } catch (err) {
      setFormStatus("error")
      setFormError(err.message)
      setServerErrors(toFieldErrors(err))
      return false
    }
  }

  if (status === "loading") {
    return <p>Ładowanie studentów...</p>
  }

  if (status === "error") {
    return (
      <section role="alert" className="student-card">
        <p>{error}</p>
        <button
          type="button"
          onClick={() => setReloadKey(value => value + 1)}
        >
          Spróbuj ponownie
        </button>
      </section>
    )
  }

  return (
    <>
      <section aria-label="Podsumowanie i paginacja" className="student-summary">
        <p>Wszyscy studenci (total): {pageData.total}</p>
        <p>
          Strona: {pageData.page} z {pageData.pages}
        </p>
      </section>

      <div className="toolbar">
        <button
          type="button"
          onClick={() => setIsFormOpen(current => !current)}
        >
          {isFormOpen ? "Ukryj formularz" : "Dodaj nowego studenta"}
        </button>
      </div>

      {isFormOpen && (
        <section aria-label="Dodawanie studenta">
          <h2>Dodaj studenta</h2>
          {formError && <p role="alert">{formError}</p>}
          <StudentForm
            onSubmit={handleAdd}
            serverErrors={serverErrors}
            saving={formStatus === "saving"}
            submitLabel="Dodaj studenta"
          />
        </section>
      )}

      {pageData.items.length === 0 ? (
        <p>{hasActiveFilters ? "Brak wyników." : "Brak studentów."}</p>
      ) : (
        <StudentList
          students={pageData.items}
          totalCount={pageData.total}
          onSelect={id => navigate(`/students/${id}`)}
        />
      )}
    </>
  )
}