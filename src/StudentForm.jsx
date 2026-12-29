import { useDispatch, useSelector } from 'react-redux';
import { addStudent, modifiedstudent } from './redux/studentsSlice';
import { updateFormField, resetForm, setformErrors } from './redux/formSlice';

const HOUSES = ['Gryffondor', 'Serpentard', 'Poufsouffle', 'Serdaigle'];

function StudentForm() {
    const { editingId, name, house, year, errors } = useSelector((state) => state.form);
    const dispatch = useDispatch();
    const isEditing = editingId !== null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (name.trim() === "") {
            newErrors.name = "Le nom est requis";
        }
        if (Number(year) < 1 || Number(year) > 7) {
            newErrors.year = "L'année doit être entre 1 et 7";
        }
        if (house === "") {
            newErrors.house = "La maison est requise";
        }

        if (Object.keys(newErrors).length > 0) {
            dispatch(setformErrors(newErrors));
            return;
        }

        if (isEditing) {
            dispatch(
                modifiedstudent({
                    id: editingId,
                    name: name.trim(),
                    house,
                    year: Number(year),
                })
            );
        } else {
            dispatch(
                addStudent({
                    name: name.trim(),
                    house,
                    year: Number(year),
                })
            );
        }

        dispatch(resetForm());
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>{isEditing ? "Modifier un élève" : "Ajouter un élève"}</h2>

            <div>
                <label htmlFor="student-name">Nom complet</label>
                <input
                    id="student-name"
                    type="text"
                    placeholder="Ex: Ginny Weasley"
                    value={name}
                    onChange={(e) => dispatch(updateFormField({ field: "name", value: e.target.value }))}
                />
                {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div>
                <label htmlFor="student-house">Maison</label>
                <select
                    id="student-house"
                    value={house}
                    onChange={(e) => dispatch(updateFormField({ field: "house", value: e.target.value }))}
                >
                    {HOUSES.map((h) => (
                        <option key={h} value={h}>
                            {h}
                        </option>
                    ))}
                </select>
                {errors.house && <p className="error">{errors.house}</p>}
            </div>

            <div>
                <label htmlFor="student-year">Année d&apos;étude (1 à 7)</label>
                <select
                    id="student-year"
                    value={year}
                    onChange={(e) => dispatch(updateFormField({ field: "year", value: e.target.value }))}
                >
                    {[1, 2, 3, 4, 5, 6, 7].map((y) => (
                        <option key={y} value={String(y)}>
                            Année {y}
                        </option>
                    ))}
                </select>
                {errors.year && <p className="error">{errors.year}</p>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', gap: '0.5rem' }}>
                <button type="submit">{isEditing ? "Enregistrer" : "Ajouter"}</button>
                {isEditing && (
                    <button type="button" onClick={() => dispatch(resetForm())}>
                        Annuler
                    </button>
                )}
            </div>
        </form>
    );
}

export default StudentForm;