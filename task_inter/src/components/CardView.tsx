import { Patient } from "@/types/patient";
// import Image from "next/image";
import { useState } from "react";

type Props = {
  data: Patient[];
};

const ITEMS_PER_PAGE = 6;

export default function CardView({ data }: Props) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-black">
        {currentItems.map((patient) => (
          <div key={patient.patient_id} className="bg-white rounded shadow p-4">
            <div className="flex justify-between items-center bg-blue-300 p-2 rounded">
              <div className="flex items-center gap-2">
                {/* <Image
                  src={patient.photo_url}
                  alt={patient.patient_name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                /> */}
                <div>
                  <h2 className="font-bold">{patient.patient_name}</h2>
                  <p className="text-xs text-gray-600">ID: {patient.patient_id}</p>
                </div>
              </div>
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                Age: {patient.age}
              </span>
            </div>
            <p className="mt-2 text-sm">
              <strong>Issue:</strong>{" "}
              <span className="bg-orange-100 px-2 py-1 rounded">{patient.medical_issue}</span>
            </p>
            <p className="text-sm">
              <strong>Address:</strong> {patient.contact?.address || "N/A"}
            </p>
            <p className="text-sm">
              <strong>Phone:</strong> {patient.contact?.number || "N/A"}
            </p>
            <p className="text-sm">
              <strong>Email:</strong> {patient.contact?.email || "N/A"}
            </p>
          </div>
        ))}
      </div>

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