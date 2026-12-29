import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import HogwartsStatistics from './HogwartsStatictic';
import HouseFilter from './HouseFilter';
import StudentForm from './StudentForm';
import StudentList from './StudentList';

const HOUSES = ['Gryffondor', 'Serpentard', 'Poufsouffle', 'Serdaigle'];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const students = useSelector((state) => state.students);
  const { selectedHouse, searchItem } = useSelector((state) => state.filters);

  const pointsByHouse = HOUSES.reduce((acc, house) => {
    acc[house] = students
      .filter((s) => s.house === house)
      .reduce((sum, s) => sum + Number(s.points || 0), 0);
    return acc;
  }, {});

  const leadingHouse =
    students.length > 0
      ? HOUSES.reduce(
          (best, house) =>
            pointsByHouse[house] > pointsByHouse[best] ? house : best,
          HOUSES[0]
        )
      : 'ALL';

  const activeHouse = selectedHouse !== 'ALL' ? selectedHouse : leadingHouse;

  const normalizedSearch = searchItem.trim().toLowerCase();
  const visibleCount = students.filter((s) => {
    const matchesHouse = selectedHouse === 'ALL' || s.house === selectedHouse;
    const matchesSearch =
      normalizedSearch === '' ||
      s.name.toLowerCase().includes(normalizedSearch);
    return matchesHouse && matchesSearch;
  }).length;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent-house', activeHouse);
  }, [activeHouse]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <div className="header-title-row">
            <h1>Hogwarts Academy</h1>
            {leadingHouse !== 'ALL' && (
              <span className="leader-pill" data-house={leadingHouse}>
                Leader : {leadingHouse}
              </span>
            )}
          </div>
          <p>TP React • Redux Toolkit — Gestion des élèves et des points des maisons</p>
        </div>

        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-pressed={darkMode}
        >
          <span aria-hidden="true">{darkMode ? '☀️' : '🌙'}</span>
          {darkMode ? 'Thème clair' : 'Thème sombre'}
        </button>
      </header>

      <main className="app-grid">
        <aside className="panel form-panel">
          <StudentForm />
        </aside>

        <section className="center-column">
          <div className="panel filter-panel">
            <h2>Rechercher &amp; filtrer</h2>
            <HouseFilter />
          </div>

          <div className="panel list-panel">
            <div className="list-header">
              <h2>Liste des élèves</h2>
              <span className="count-badge">
                {visibleCount} {visibleCount > 1 ? 'élèves' : 'élève'}
              </span>
            </div>
            <div className="students-section">
              <StudentList />
            </div>
          </div>
        </section>

        <aside className="panel dashboard-panel">
          <HogwartsStatistics />
        </aside>
      </main>
    </div>
  );
}

export default App;
