import { useRef, useState } from "react";
import useLocalStorage from "./useLocalStorage";
import { getTotals, getWeeklyTotals } from "./healthData";
import HealthModal from "./components/HealthModal";
import OverallChart from "./components/OverallChart";
import RecordList from "./components/RecordList";
import WeeklyChart from "./components/WeeklyChart";

function App() {
  const [records, setRecords] = useLocalStorage("healthAndFitness", []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // The record being edited, or null while adding a new one
  const [editingRecord, setEditingRecord] = useState(null);
  const addButtonRef = useRef(null);
  const weeklyTotals = getWeeklyTotals(records);

  const openAddForm = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const openEditForm = (record) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (details) => {
    if (editingRecord) {
      setRecords(
        records.map((record) =>
          record.id === editingRecord.id ? { ...record, ...details } : record
        )
      );
    } else {
      setRecords([...records, { id: Date.now(), ...details }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setRecords(records.filter((record) => record.id !== id));
    // The clicked button disappears, so give keyboard users a place to go on
    addButtonRef.current.focus();
  };

  return (
    <main className="app">
      <h1>Health And Fitness Tracker</h1>

      <section className="summary">
        <div className="card">
          <h2>Update Today's Data</h2>
          <button
            ref={addButtonRef}
            type="button"
            className="add-button"
            onClick={openAddForm}
          >
            + Add data
          </button>
        </div>
        <div className="weekly">
          {weeklyTotals.length > 0 ? (
            <>
              <h2>Weekly Health Trends</h2>
              <WeeklyChart data={weeklyTotals} />
            </>
          ) : (
            <p>
              {records.length === 0
                ? "No data available"
                : "No data from the last 7 days"}
            </p>
          )}
        </div>
      </section>

      <div className="details">
        <section>
          <h2>Recent Health Statistics</h2>
          <RecordList
            records={records}
            onEdit={openEditForm}
            onDelete={handleDelete}
          />
        </section>
        <section className="overall">
          <h2>Overall Data</h2>
          <OverallChart totals={getTotals(records)} />
        </section>
      </div>

      <HealthModal
        isOpen={isModalOpen}
        record={editingRecord}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </main>
  );
}

export default App;
