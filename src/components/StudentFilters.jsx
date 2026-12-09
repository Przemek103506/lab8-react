export default function StudentFilters({
  city,
  onCityChange,
  fieldOfStudy,
  onFieldChange,
  sort,
  onSortChange,
  order,
  onOrderChange,
  limit,
  onLimitChange,
  searchQuery,
  onSearchChange
}) {
  return (
    <section aria-label="Filtrowanie i sortowanie" className="filters-bar">
      <div className="form-group">
        <label htmlFor="cityFilter">Miasto (API)</label>
        <input
          id="cityFilter"
          type="text"
          placeholder="np. Lublin"
          value={city}
          onChange={event => onCityChange(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="fieldFilter">Kierunek studiów (API)</label>
        <input
          id="fieldFilter"
          type="text"
          list="fields-list"
          placeholder="np. Informatyka"
          value={fieldOfStudy}
          onChange={event => onFieldChange(event.target.value)}
        />
        <datalist id="fields-list">
          <option value="Informatyka" />
          <option value="Matematyka" />
          <option value="Automatyka i robotyka" />
        </datalist>
      </div>

      <div className="form-group">
        <label htmlFor="sortField">Sortuj według (API)</label>
        <select
          id="sortField"
          value={sort}
          onChange={event => onSortChange(event.target.value)}
        >
          <option value="fullName">Imię i nazwisko</option>
          <option value="city">Miasto</option>
          <option value="year">Rok studiów</option>
          <option value="createdAt">Data dodania</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="sortOrder">Kolejność (API)</label>
        <select
          id="sortOrder"
          value={order}
          onChange={event => onOrderChange(event.target.value)}
        >
          <option value="asc">Rosnąco (A–Z / 1–5)</option>
          <option value="desc">Malejąco (Z–A / 5–1)</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="pageLimit">Na stronę</label>
        <select
          id="pageLimit"
          value={limit}
          onChange={event => onLimitChange(Number(event.target.value))}
        >
          <option value={2}>2 rekordy</option>
          <option value={5}>5 rekordów</option>
          <option value={10}>10 rekordów</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="searchQuery">Szukaj na bieżącej stronie</label>
        <input
          id="searchQuery"
          type="search"
          placeholder="Imię lub nazwisko..."
          value={searchQuery}
          onChange={event => onSearchChange(event.target.value)}
        />
      </div>
    </section>
  )
}