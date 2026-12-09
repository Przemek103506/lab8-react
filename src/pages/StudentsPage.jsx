import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { studentsApi } from "../api/studentsApi"
import StudentList from "../components/StudentList"
import StudentForm from "../components/StudentForm"
import StudentFilters from "../components/StudentFilters"
import StudentSummary from "../components/StudentSummary"
import { toFieldErrors, toStudentPayload } from "../utils/studentPayload"
import { buildQueryString } from "../utils/queryString"

function positiveInt(value, fallback) {
  const n = Number(value)
  return Number.isInteger(n) && n > 0 ? n : fallback
}

export default function StudentsPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const query = {
    city: searchParams.get("city") ?? "",
    fieldOfStudy: searchParams.get("fieldOfStudy") ?? "",
    sort: searchParams.get("sort") ?? "fullName",
    order: searchParams.get("order") ?? "asc",
    page: positiveInt(searchParams.get("page"), 1),
    limit: positiveInt(searchParams.get("limit"), 10)
  }

  const queryString = buildQueryString(query)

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

  const [searchQuery, setSearchQuery] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formStatus, setFormStatus] = useState("idle")
  const [formError, setFormError] = useState("")
  const [serverErrors, setServerErrors] = useState({})

  const [togglingId, setTogglingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [actionError, setActionError] = useState("")

  function updateQuery(changes) {
    const next = { ...query, ...changes }
    if (!("page" in changes)) next.page = 1
    setSearchParams(buildQueryString(next))
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadStudents() {
      setStatus("loading")
      setError("")
      try {
        const data = await studentsApi.list(queryString, {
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
  }, [queryString, reloadKey])

  async function handleAdd(form) {
    setFormStatus("saving")
    setFormError("")
    setServerErrors({})
    try {
      await studentsApi.create(toStudentPayload(form))
      setFormStatus("success")
      setIsFormOpen(false)
      setReloadKey(key => key + 1)
      return true
    } catch (err) {
      setFormStatus("error")
      setFormError(err.message)
      setServerErrors(toFieldErrors(err))
      return false
    }
  }

  async function handleToggleActive(id) {
    const student = pageData.items.find(s => s.id === id)
    if (!student) return

    setTogglingId(id)
    setActionError("")
    try {
      await studentsApi.patch(id, { active: !student.active })
      setReloadKey(key => key + 1)
    } catch (err) {
      setActionError(err.message)
    } finally {
      setTogglingId(null)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Czy na pewno usunąć studenta?")) return

    setDeletingId(id)
    setActionError("")
    try {
      await studentsApi.remove(id)
      setReloadKey(key => key + 1)
    } catch (err) {
      if (err.status === 404) {
        setActionError("Student nie istnieje lub został już usunięty.")
      } else {
        setActionError(err.message)
      }
    } finally {
      setDeletingId(null)
    }
  }

  const hasActiveFilters = Boolean(
    query.city.trim() || query.fieldOfStudy.trim()
  )

  const normalizedSearch = searchQuery.trim().toLowerCase()
  const visibleItems = normalizedSearch
    ? pageData.items.filter(student =>
        student.fullName.toLowerCase().includes(normalizedSearch)
      )
    : pageData.items

  const activeOnPage = pageData.items.filter(s => s.active).length

  return (
    <>
      <StudentSummary
        total={pageData.total}
        page={pageData.page}
        pages={pageData.pages}
        activeCount={activeOnPage}
      />

      <div className="toolbar">
        <button
          type="button"
          onClick={() => setIsFormOpen(current => !current)}
        >
          {isFormOpen ? "Ukryj formularz" : "Dodaj nowego studenta"}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() =>
              updateQuery({ city: "", fieldOfStudy: "", page: 1 })
            }
          >
            Wyczyść filtry
          </button>
        )}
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

      <StudentFilters
        city={query.city}
        onCityChange={city => updateQuery({ city })}
        fieldOfStudy={query.fieldOfStudy}
        onFieldChange={fieldOfStudy => updateQuery({ fieldOfStudy })}
        sort={query.sort}
        onSortChange={sort => updateQuery({ sort })}
        order={query.order}
        onOrderChange={order => updateQuery({ order })}
        limit={query.limit}
        onLimitChange={limit => updateQuery({ limit })}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {actionError && <p role="alert">{actionError}</p>}

      {status === "loading" && <p>Ładowanie studentów...</p>}

      {status === "error" && (
        <section role="alert" className="student-card">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setReloadKey(value => value + 1)}
          >
            Spróbuj ponownie
          </button>
        </section>
      )}

      {status === "data" && (
        <>
          {pageData.items.length === 0 ? (
            <p>{hasActiveFilters ? "Brak wyników." : "Brak studentów."}</p>
          ) : visibleItems.length === 0 ? (
            <p>Brak wyników wyszukiwania na bieżącej stronie.</p>
          ) : (
            <StudentList
              students={visibleItems}
              totalCount={pageData.total}
              togglingId={togglingId}
              deletingId={deletingId}
              onSelect={id => navigate(`/students/${id}`)}
              onDelete={handleDelete}
              onToggleActive={handleToggleActive}
            />
          )}

          <nav aria-label="Paginacja" className="pagination-bar">
            <button
              type="button"
              disabled={query.page <= 1}
              onClick={() => updateQuery({ page: query.page - 1 })}
            >
              Poprzednia
            </button>

            <span>
              Strona <strong>{pageData.page}</strong> z{" "}
              <strong>{pageData.pages}</strong>
            </span>

            <button
              type="button"
              disabled={pageData.pages === 0 || query.page >= pageData.pages}
              onClick={() => updateQuery({ page: query.page + 1 })}
            >
              Następna
            </button>
          </nav>
        </>
      )}
    </>
  )
}