import { FiEdit2, FiXCircle } from "react-icons/fi";

function RecordList({ records, onEdit, onDelete }) {
  if (records.length === 0) return <p>No Progress to show!</p>;

  // Newest day first, and the latest entry first within a day
  const sortedRecords = [...records].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );

  return (
    <ul className="records">
      {sortedRecords.map((record) => (
        <li key={record.id}>
          <div className="record-info">
            <p>{record.description}</p>
            <p className="calories">
              <span>{`Calories Intake = ${record.calorieIntake}`}</span>{" "}
              <span>{`Calories Burned = ${record.calorieBurned}`}</span>
            </p>
          </div>
          <span className="record-date">{record.date}</span>
          <button
            type="button"
            className="icon-button delete"
            aria-label={`Delete ${record.description}`}
            onClick={() => onDelete(record.id)}
          >
            <FiXCircle aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button edit"
            aria-label={`Edit ${record.description}`}
            onClick={() => onEdit(record)}
          >
            <FiEdit2 aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default RecordList;
