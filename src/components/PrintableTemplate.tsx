"use client";

interface Props {
  title: string;
  rows: string[];
  filename: string;
}

export function PrintableTemplate({ title, rows, filename }: Props) {
  const downloadTxt = () => {
    const content = [title, "=".repeat(title.length), "", ...rows.map((r, i) => `[ ] ${i + 1}. ${r}`)].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="tool-box" id="printable-template" aria-label={title}>
      <div className="tool-head">
        <h2>{title}</h2>
        <div className="no-print" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button type="button" className="btn-primary" onClick={() => window.print()}>
            Print Template
          </button>
          <button type="button" className="btn-secondary" onClick={downloadTxt}>
            Download (.txt)
          </button>
        </div>
      </div>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: "48px" }}>Done</th>
              <th>Item / Prompt / Slot</th>
              <th style={{ width: "180px" }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td>☐</td>
                <td>{r}</td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
