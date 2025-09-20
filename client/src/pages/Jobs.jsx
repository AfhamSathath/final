import React from "react";
import { useJobs } from "../context/JobsContext";
import { Link } from "react-router-dom";

export default function Jobs() {
  const { jobs } = useJobs();

  return (
    <div>
      <h2 className="text-2xl mb-4">Job Openings</h2>
      <div className="grid gap-4">
        {jobs?.length ? jobs.map(job => (
          <div key={job._id} className="border p-4 rounded bg-white">
            <h3 className="text-lg font-semibold">{job.title}</h3>
            <div className="text-sm text-gray-600">{job.company?.name || "Company"}</div>
            <p className="mt-2">{job.description?.slice(0, 200)}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-xs text-gray-500">Qualification: {job.qualification || "Any"}</div>
              <Link to="#" className="text-blue-600">View</Link>
            </div>
          </div>
        )) : <div>No jobs found</div>}
      </div>
    </div>
  );
}
