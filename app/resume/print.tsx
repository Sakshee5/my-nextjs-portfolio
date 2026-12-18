"use client";

import { FiPrinter } from "react-icons/fi";

export default function Print() {
  return (
    <button type="button" className="more" onClick={() => window.print()}>
      <FiPrinter /> Print or save PDF
    </button>
  );
}
