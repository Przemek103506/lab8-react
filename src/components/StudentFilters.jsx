export default function StudentFilters({
  searchQuery,
  onSearchChange,
  fieldOfStudy,
  onFieldChange,
  availableFields,
  sort,
  onSortChange,
  order,
  onOrderChange
}) {
  return (
    <section aria-label="Filtrowanie i sortowanie" className="filters-bar">
      <div className="form-group">
        <label htmlFor="searchQuery">Szukaj po imieniu i nazwisku</label>
        <input
          id="searchQuery"
          type="search"
          placeholder="np. Jan Nowak"
          value={searchQuery}
          onChange={event => onSearchChange(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="fieldFilter">Kierunek studiów</label>
        <select
          id="fieldFilter"
          value={fieldOfStudy}
          onChange={event => onFieldChange(event.target.value)}
        >
          <option value="">Wszystkie kierunki</option>
          {availableFields.map(field => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="sortField">Sortuj według</label>
        <select
          id="sortField"
          value={sort}
          onChange={event => onSortChange(event.target.value)}
        >
          <option value="fullName">Imię i nazwisko</option>
          <option value="fieldOfStudy">Kierunek</option>
          <option value="year">Rok studiów</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="sortOrder">Kolejność</label>
        <select
          id="sortOrder"
          value={order}
          onChange={event => onOrderChange(event.target.value)}
        >
          <option value="asc">Rosnąco (A–Z / 1–5)</option>
          <option value="desc">Malejąco (Z–A / 5–1)</option>
        </select>
      </div>
    </section>
  )
}