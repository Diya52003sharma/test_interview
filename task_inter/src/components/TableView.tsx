import { Patient } from "@/types/patient";
import { useState } from "react";

type Props = {
  data: Patient[];
};

const ITEMS_PER_PAGE = 17;

export default function TableView({ data }: Props) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="overflow-auto">
      <table className="min-w-full text-left border bg-white text-black border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Medical Issue</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((patient) => (
            <tr key={patient.patient_id} className="border-b">
              <td>{patient.patient_id}</td>
              <td>{patient.patient_name}</td>
              <td>{patient.age}</td>
              <td>
                <span className="bg-orange-200 px-4 rounded">
                  {patient.medical_issue}
                </span>
              </td>
              <td>{patient.contact?.address || "N/A"}</td>
              <td>{patient.contact?.number || "N/A"}</td>
              <td>{patient.contact?.email || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-black"
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <span className="px-4 py-1 font-medium text-black">
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-black"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}