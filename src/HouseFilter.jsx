import { useDispatch, useSelector } from 'react-redux';
import { setHousefilter, setSearchTerm } from './redux/filtersSlice';

const HOUSES = [
    { value: 'ALL', label: 'Toutes les maisons' },
    { value: 'Gryffondor', label: 'Gryffondor' },
    { value: 'Serpentard', label: 'Serpentard' },
    { value: 'Poufsouffle', label: 'Poufsouffle' },
    { value: 'Serdaigle', label: 'Serdaigle' },
];

export default function HouseFilter() {
    const dispatch = useDispatch();
    const { selectedHouse, searchItem } = useSelector((state) => state.filters);

    return (
        <div className="house-filter">
            <input
                type="text"
                placeholder="Rechercher un élève..."
                value={searchItem}
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            />

            <select
                value={selectedHouse}
                onChange={(e) => dispatch(setHousefilter(e.target.value))}
            >
                {HOUSES.map((h) => (
                    <option key={h.value} value={h.value}>
                        {h.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
