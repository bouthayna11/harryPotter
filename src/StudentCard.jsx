import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { awardPoints, removePoints, deleteStudent } from "./redux/studentsSlice";
import { loadStudentForEdit } from "./redux/formSlice";

function StudentCard({ student }) {
    const dispatch = useDispatch();
    const editingId = useSelector((state) => state.form.editingId);
    const isEditing = editingId === student.id;

    const prevPointsRef = useRef(student.points);
    const [deltaState, setDeltaState] = useState("");

    useEffect(() => {
        const diff = student.points - prevPointsRef.current;
        if (diff === 0) return;

        prevPointsRef.current = student.points;
        setDeltaState(diff > 0 ? "is-up" : "is-down");

        const timer = setTimeout(() => setDeltaState(""), 450);
        return () => clearTimeout(timer);
    }, [student.points]);

    return (
        <article
            className={`student-card${isEditing ? " is-editing" : ""}`}
            data-house={student.house}
        >
            <div className="student-card-head">
                <h3>{student.name}</h3>
                {isEditing && <span className="editing-tag">Édition</span>}
            </div>
            <div className="student-card-meta">
                <span className="house-badge">{student.house}</span>
                <p className="student-year">Année {student.year}</p>
            </div>
            <p className={`points${deltaState ? ` ${deltaState}` : ""}`}>
                {student.points} pts
            </p>

            <div className="student-card-actions">
                <button
                    type="button"
                    className="btn-add"
                    onClick={() => dispatch(awardPoints(student.id))}
                >
                    +10 pts
                </button>
                <button
                    type="button"
                    className="btn-remove"
                    onClick={() => dispatch(removePoints(student.id))}
                >
                    -10 pts
                </button>
                <button
                    type="button"
                    onClick={() => dispatch(loadStudentForEdit(student))}
                >
                    Modifier
                </button>
                <button
                    type="button"
                    className="btn-delete"
                    onClick={() => dispatch(deleteStudent(student.id))}
                >
                    Supprimer
                </button>
            </div>
        </article>
    );
}

export default StudentCard;
