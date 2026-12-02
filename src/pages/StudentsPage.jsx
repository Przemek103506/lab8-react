import { useState } from "react"
import StudentSummary from "../components/StudentSummary"
import StudentForm from "../components/StudentForm"
import StudentFilters from "../components/StudentFilters"
import StudentList from "../components/StudentList"
import StudentDetails from "../components/StudentDetails"
import { filterStudents } from "../utils/studentFilters"

export default function StudentsPage({
  students,
  onAdd,
  onDelete,
  onToggleActive,
  onReset
}) {
  const [selectedId, setSelectedId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [fieldOfStudy, setFieldOfStudy] = useState("")
  const [sort, setSort] = useState("fullName")
  const [order, setOrder] = useState("asc")

  function handleAddStudent(data) {
    onAdd(data)
    setIsFormOpen(false)
  }

  function handleDeleteStudent(id) {
    onDelete(id)
    setSelectedId(current => (current === id ? null : current))
  }

  function handleReset() {
    onReset()
    setSelectedId(null)
    setSearchQuery("")
    setFieldOfStudy("")
  }

  const visibleStudents = filterStudents(students, {
    searchQuery,
    fieldOfStudy,
    sort,
    order
  })
  const activeCount = students.filter(student => student.active).length
  const selectedStudent = students.find(s => s.id === selectedId) ?? null
  const existingEmails = students.map(s => s.email)
  const availableFields = Array.from(
    new Set(students.map(s => s.fieldOfStudy))
  ).sort((a, b) => a.localeCompare(b, "pl"))

  return (
    <>
      <StudentSummary
        total={students.length}
        active={activeCount}
        filtered={visibleStudents.length}
      />

      <div className="toolbar">
        <button
          type="button"
          onClick={() => setIsFormOpen(current => !current)}
        >
          {isFormOpen ? "Zamknij formularz" : "Dodaj nowego studenta"}
        </button>

        <button type="button" onClick={handleReset}>
          Przywróć dane przykładowe
        </button>
      </div>

      {isFormOpen && (
        <StudentForm
          onAdd={handleAddStudent}
          existingEmails={existingEmails}
        />
      )}

      <StudentFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        fieldOfStudy={fieldOfStudy}
        onFieldChange={setFieldOfStudy}
        availableFields={availableFields}
        sort={sort}
        onSortChange={setSort}
        order={order}
        onOrderChange={setOrder}
      />

      <StudentDetails
        student={selectedStudent}
        onClose={() => setSelectedId(null)}
      />

      <StudentList
        students={visibleStudents}
        totalCount={students.length}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onDelete={handleDeleteStudent}
        onToggleActive={onToggleActive}
      />
    </>
  )
}