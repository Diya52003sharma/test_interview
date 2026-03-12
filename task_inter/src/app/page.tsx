"use client";
import { useState } from "react";
import TableView from "@/components/TableView";
import CardView from "@/components/CardView";
import tableData from "@/data/MOCK_DATA.json";
import { Patient } from "@/types/patient";

const typedData = tableData as unknown as Patient[];

export default function Home() {
  const [view, setView] = useState("table");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIssue, setSelectedIssue] = useState("All");

  // 🔍 Filtered data
  const filteredData = typedData.filter((patient) => {
    const matchesName = patient.patient_name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesIssue =
      selectedIssue === "All" || patient.medical_issue === selectedIssue;

    return matchesName && matchesIssue;
  });

  return (
    <div className="p-2 bg-white">
      <div className="flex justify-between items-center bg-blue-600 text-white p-4 ">
        <div>
          <h1 className="text-xl font-bold">Patient Directory</h1>
          <p>{filteredData.length} Patients Found</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView("table")} className="px-4 py-2 bg-white text-blue-600 rounded">
            Table View
          </button>
          <button onClick={() => setView("card")} className="px-4 py-2 bg-white text-blue-600 rounded">
            Card View
          </button>
        </div>
      </div>

      {/* 🔍 Search + Filter */}
      <div className="flex gap-4 mt-4 px-4">
        <input
          type="text"
          placeholder="Search by name"
          className="border p-2 rounded w-full text-gray-800"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
         aria-label="Filter by medical issue"
          className="border p-2 rounded text-gray-800"
          value={selectedIssue}
          onChange={(e) => setSelectedIssue(e.target.value)}
        >
          <option value="All">All Issues</option>
          {[...new Set(typedData.map((p) => p.medical_issue))].map((issue) => (
            <option key={issue} value={issue}>
              {issue}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 px-2 py-2">
        {view === "table" ? (
          <TableView data={filteredData} />
        ) : (
          <CardView data={filteredData} />
        )}
      </div>
    </div>
  );
}