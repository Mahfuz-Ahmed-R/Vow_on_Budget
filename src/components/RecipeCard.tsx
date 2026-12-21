"use client";
import { useState } from "react";
import type { RecipeData } from "@/lib/posts";

export function RecipeCard({ title, recipe }: { title: string; recipe: RecipeData }) {
  const [scale, setScale] = useState(1);
  const [checkedIngs, setCheckedIngs] = useState<Record<number, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const fmtAmt = (amt: number | null) => {
    if (amt === null) return "";
    const val = amt * scale;
    return Number.isInteger(val) ? String(val) : val.toFixed(1).replace(/\.0$/, "");
  };

  return (
    <section className="tool-box" id="recipe-card" aria-label="Recipe Card">
      <div className="tool-head">
        <div>
          <h2>{title}</h2>
          <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "var(--muted)" }}>
            Prep: {recipe.prepTime} • Cook: {recipe.cookTime} • Total: {recipe.totalTime} • Servings: {recipe.servings * scale}
          </p>
        </div>
        <div className="no-print" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {[1, 2, 3].map((s) => (
            <button
              key={s}
              type="button"
              className={scale === s ? "btn-primary" : "btn-secondary"}
              onClick={() => setScale(s)}
            >
              {s}x
            </button>
          ))}
          <button type="button" className="btn-secondary" onClick={() => window.print()}>
            Print Recipe
          </button>
        </div>
      </div>

      <div className="facts-grid">
        <div className="fact-box">
          <span>Est. Cost / Serving</span>
          <strong>{recipe.estimatedCostPerServing}</strong>
        </div>
        {recipe.estimatedProteinPerServing && (
          <div className="fact-box">
            <span>Est. Protein / Serving</span>
            <strong>{recipe.estimatedProteinPerServing}</strong>
          </div>
        )}
        {recipe.estimatedFibrePerServing && (
          <div className="fact-box">
            <span>Est. Fibre / Serving</span>
            <strong>{recipe.estimatedFibrePerServing}</strong>
          </div>
        )}
      </div>

      <h3>Ingredients (tap to check off)</h3>
      <div>
        {recipe.ingredients.map((ing, i) => (
          <label key={i} className={`check-step ${checkedIngs[i] ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={Boolean(checkedIngs[i])}
              onChange={() => setCheckedIngs((prev) => ({ ...prev, [i]: !prev[i] }))}
            />
            <span>
              <strong>{fmtAmt(ing.amount)} {ing.unit}</strong> {ing.item}
            </span>
          </label>
        ))}
      </div>

      <h3 style={{ marginTop: "20px" }}>Instructions (tap steps as you cook)</h3>
      <div>
        {recipe.steps.map((step, i) => (
          <label key={i} className={`check-step ${checkedSteps[i] ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={Boolean(checkedSteps[i])}
              onChange={() => setCheckedSteps((prev) => ({ ...prev, [i]: !prev[i] }))}
            />
            <span><strong>Step {i + 1}:</strong> {step}</span>
          </label>
        ))}
      </div>

      {recipe.substitutions.length > 0 && (
        <>
          <h3 style={{ marginTop: "20px" }}>Easy Substitutions</h3>
          <ul>
            {recipe.substitutions.map((sub, i) => (
              <li key={i}>{sub}</li>
            ))}
          </ul>
        </>
      )}

      <p><strong>Storage:</strong> {recipe.storage}</p>
      <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginBottom: 0 }}>
        <em>Estimate note: {recipe.estimateNote}</em>
      </p>
    </section>
  );
}
