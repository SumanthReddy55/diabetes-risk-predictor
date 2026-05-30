import { useState } from "react";
import { predictDiabetes } from "../api/predict";
import ResultCard from "./ResultCard";

const fields = [
  { name: "pregnancies", label: "Pregnancies", type: "number", min: 0, max: 20, step: 1, hint: "number of times pregnant" },
  { name: "glucose", label: "Glucose", type: "number", min: 44, max: 199, step: 1, hint: "plasma glucose (mg/dl), 2hr oral test" },
  { name: "blood_pressure", label: "Blood Pressure", type: "number", min: 24, max: 122, step: 1, hint: "diastolic blood pressure (mm Hg)" },
  { name: "skin_thickness", label: "Skin Thickness", type: "number", min: 7, max: 99, step: 1, hint: "triceps skinfold thickness (mm)" },
  { name: "insulin", label: "Insulin", type: "number", min: 14, max: 846, step: 1, hint: "2-hour serum insulin (mu U/ml)" },
  { name: "bmi", label: "BMI", type: "number", min: 10, max: 70, step: 0.1, hint: "body mass index (weight kg / height m²)" },
  { name: "diabetes_pedigree_function", label: "Diabetes Pedigree", type: "number", min: 0.0, max: 3.0, step: 0.001, hint: "diabetes pedigree function score" },
  { name: "age", label: "Age", type: "number", min: 21, max: 90, step: 1, hint: "years" },
];

const defaults = {
  pregnancies: 3,
  glucose: 120,
  blood_pressure: 70,
  skin_thickness: 20,
  insulin: 85,
  bmi: 28.5,
  diabetes_pedigree_function: 0.450,
  age: 33,
};

export default function PredictionForm() {
  const [form, setForm] = useState(defaults);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, step } = e.target;
    const parsed = step === "1" ? parseInt(value) : parseFloat(value);
    setForm((prev) => ({ ...prev, [name]: parsed }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await predictDiabetes(form);
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(defaults);
    setResult(null);
    setError(null);
  };

  return (
    <div className="card">
      <h2>Patient Data Input</h2>
      <div className="fields-grid">
        {fields.map((f) => (
          <div key={f.name} className="field">
            <label>{f.label}</label>
            <input
              type={f.type}
              name={f.name}
              value={form[f.name]}
              min={f.min}
              max={f.max}
              step={f.step}
              onChange={handleChange}
            />
            <span className="hint">{f.hint}</span>
          </div>
        ))}
      </div>
      <div className="btn-row">
        <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? (
            <><span className="spinner" /> Analyzing...</>
          ) : (
            "🔍 Run Prediction"
          )}
        </button>
        <button className="btn-secondary" onClick={handleReset}>Reset</button>
      </div>
      {error && <div className="error-box">❌ {error}</div>}
      {result && <ResultCard result={result} />}
    </div>
  );
}
