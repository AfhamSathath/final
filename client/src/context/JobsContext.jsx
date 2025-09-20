import React, { createContext, useState, useContext, useEffect } from "react";
import api from "../services/api";

const JobsContext = createContext();

export function JobsProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [courses, setCourses] = useState([]);

  const fetchJobs = async () => {
    try {
      const { data } = await api.get("/jobs");
      setJobs(data);
    } catch (err) {
      console.error("fetchJobs", err);
    }
  };

  const fetchCourses = async () => {
    try {
      const { data } = await api.get("/courses");
      setCourses(data);
    } catch (err) {
      console.error("fetchCourses", err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchCourses();
  }, []);

  return (
    <JobsContext.Provider value={{ jobs, courses, fetchJobs, fetchCourses }}>
      {children}
    </JobsContext.Provider>
  );
}

export const useJobs = () => useContext(JobsContext);
