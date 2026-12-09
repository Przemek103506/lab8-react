import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { studentsApi } from "../api/studentsApi"
import StudentList from "../components/StudentList"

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

  // Przygotowanie pod Zadanie 8.8 (aktywny filtr odróżnia "Brak wyników" od "Brak studentów")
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