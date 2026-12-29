import { useSelector } from 'react-redux';

const HOUSES = ['Gryffondor', 'Serpentard', 'Poufsouffle', 'Serdaigle'];

export default function HogwartsStatistics() {
    const students = useSelector((state) => state.students);

    const totalStudents = students.length;

    const pointsByHouse = HOUSES.reduce((acc, house) => {
        acc[house] = students
            .filter((s) => s.house === house)
            .reduce((sum, s) => sum + Number(s.points || 0), 0);
        return acc;
    }, {});

    const countByHouse = HOUSES.reduce((acc, house) => {
        acc[house] = students.filter((s) => s.house === house).length;
        return acc;
    }, {});

    const totalPoints = Object.values(pointsByHouse).reduce((sum, p) => sum + p, 0);
    const maxHousePoints = Math.max(1, ...Object.values(pointsByHouse));

    const leadingHouse = HOUSES.reduce(
        (best, house) => (pointsByHouse[house] > pointsByHouse[best] ? house : best),
        HOUSES[0]
    );

    const topStudent = students.reduce(
        (best, s) => (!best || s.points > best.points ? s : best),
        null
    );

    return (
        <section className="statistics">
            <h2>Statistiques de Poudlard</h2>
            <p>
                Total des élèves : <strong>{totalStudents}</strong>
            </p>
            <p>
                Total des points : <strong>{totalPoints}</strong>
            </p>
            <p>
                Maison en tête :{' '}
                <strong>
                    {leadingHouse} ({pointsByHouse[leadingHouse]} pts)
                </strong>
            </p>
            {topStudent && (
                <p>
                    Élève en tête :{' '}
                    <strong>
                        {topStudent.name} ({topStudent.points})
                    </strong>
                </p>
            )}

            <ul className="house-stats-list">
                {HOUSES.map((house) => {
                    const pts = pointsByHouse[house];
                    const percent = Math.round((pts / maxHousePoints) * 100);
                    const isLeading = house === leadingHouse && pts > 0;

                    return (
                        <li
                            key={house}
                            data-house={house}
                            className={isLeading ? 'is-leading' : ''}
                        >
                            <div className="house-stat-top">
                                <span className="house-stat-name">
                                    {house}
                                    <small>{countByHouse[house]} él.</small>
                                </span>
                                <strong>{pts} pts</strong>
                            </div>
                            <div className="house-bar" aria-hidden="true">
                                <div
                                    className="house-bar-fill"
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
