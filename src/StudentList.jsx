import { useSelector } from "react-redux";
import StudentCard from "./StudentCard";

function StudentList() {
    const students = useSelector((state) => state.students);
    const { selectedHouse, searchItem } = useSelector((state) => state.filters);

    const normalizedSearch = searchItem.trim().toLowerCase();
    const filteredStudents = students.filter((s) => {
        const matchesHouse = selectedHouse === "ALL" || s.house === selectedHouse;
        const matchesSearch =
            normalizedSearch === "" ||
            s.name.toLowerCase().includes(normalizedSearch);
        return matchesHouse && matchesSearch;
    });

    return (
        <div>
            {filteredStudents.length === 0 ? (
                <p>Aucun élève trouvé.</p>
            ) : (
                filteredStudents.map((s) => (
                    <StudentCard key={s.id} student={s} />
                ))
            )}
        </div>
    );
}

export default StudentList;
