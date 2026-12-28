import { useState } from "react";
import Modal from "react-modal";

const EMPTY_FORM = {
  date: "",
  calorieIntake: "",
  calorieBurned: "",
  description: "",
};

function HealthForm({ record, onClose, onSubmit }) {
  const [form, setForm] = useState(record || EMPTY_FORM);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  // The browser only calls this once every input passes its own checks
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      date: form.date,
      calorieIntake: Number(form.calorieIntake),
      calorieBurned: Number(form.calorieBurned),
      description: form.description.trim(),
    });
  };

  return (
    <form
      className={record ? "health-form edit" : "health-form"}
      onSubmit={handleSubmit}
    >
      <label>
        <span>Date:</span>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        <span>Calorie Intake:</span>
        <input
          type="number"
          name="calorieIntake"
          placeholder="Enter Today's Calorie Intake"
          min="0"
          value={form.calorieIntake}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        <span>Calorie Burned:</span>
        <input
          type="number"
          name="calorieBurned"
          placeholder="Enter Today's Calorie Burned"
          min="0"
          value={form.calorieBurned}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        <span>Short Description:</span>
        <input
          type="text"
          name="description"
          placeholder="Enter a short description"
          autoComplete="off"
          pattern=".*\S.*"
          title="Enter a short description"
          value={form.description}
          onChange={handleChange}
          required
        />
      </label>
      <button type="submit" className="submit-button">
        Submit
      </button>
      <button type="button" className="cancel-button" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}

// The form unmounts when the modal closes, so its fields reset every time
function HealthModal({ isOpen, record, onClose, onSubmit }) {
  const heading = record
    ? "Let's see what you want to change!"
    : "How Much Net Calories did you take Today?";

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel={heading}
      className="modal"
      overlayClassName="modal-overlay"
    >
      <div className="modal-card">
        <h2>{heading}</h2>
        <HealthForm record={record} onClose={onClose} onSubmit={onSubmit} />
      </div>
    </Modal>
  );
}

export default HealthModal;
