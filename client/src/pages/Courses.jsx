import React from "react";
import { useJobs } from "../context/JobsContext";

export default function Courses() {
  const { courses } = useJobs();

  return (
    <div>
      <h2 className="text-2xl mb-4">Courses</h2>
      <div className="grid gap-4">
        {courses?.length ? courses.map(c => (
          <div key={c._id} className="border p-4 rounded bg-white">
            <h3 className="text-lg font-semibold">{c.name}</h3>
            <div className="text-sm text-gray-600">{c.institution?.name || "Institution"}</div>
            <p className="mt-2">{c.description?.slice(0, 200)}</p>
          </div>
        )) : <div>No courses found</div>}
      </div>
    </div>
  );
}
