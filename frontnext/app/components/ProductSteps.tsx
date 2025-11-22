"use client";
import React, { useState } from "react";

const STEP_OPTIONS = [
  "Üretildi",
  "Depoya Alındı",
  "Kargoya Verildi",
  "Teslim Edildi"
];

type Step = {
  label: string;
  date: string;
};

type ProductStepsProps = {
  steps: Step[];
  onAddStep: (step: Step) => void;
};

export default function ProductSteps({ steps, onAddStep }: ProductStepsProps) {
  const [selected, setSelected] = useState("");

  const handleAdd = () => {
    if (!selected) return;
    onAddStep({ label: selected, date: new Date().toLocaleString() });
    setSelected("");
  };

  return (
    <div className="steps-box">
      <div className="steps-form">
        <select
          className="steps-select"
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >
          <option value="">Aşama Seç</option>
          {STEP_OPTIONS.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <button className="steps-btn" onClick={handleAdd} type="button">
          Aşama Ekle
        </button>
      </div>
      <ul className="steps-list">
        {steps.map((step, i) => (
          <li key={i} className="steps-list-item">
            <span>{step.label}</span>
            <span className="steps-date">{step.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
