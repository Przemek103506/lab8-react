import { Link } from "react-router"

export default function NotFoundPage() {
  return (
    <section className="student-card">
      <h2>404 – Nie znaleziono strony</h2>
      <p>Podany adres nie istnieje w aplikacji.</p>
      <Link to="/students" className="btn-link">
        Wróć do listy studentów
      </Link>
    </section>
  )
}