'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getJobs } from '../lib/api';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (category) params.category = category;
      if (status) params.status = status;
      if (search) params.search = search;

      const response = await getJobs(params);
      if (response.success) {
        setJobs(response.data);
      } else {
        setError(response.message || 'Failed to fetch jobs');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'An error occurred while fetching jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [category, status]); // Refetch when filters change

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const selectClasses = "text-sm border border-zinc-200 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent bg-zinc-50 text-zinc-700 w-full md:w-auto appearance-none cursor-pointer";

  const statusStyles = {
    'Open': 'bg-amber-50 text-amber-700 border-amber-200/60',
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200/60',
    'Closed': 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-black mb-1">Service Requests</h1>
          <p className="text-sm text-zinc-500">Manage and track all incoming maintenance jobs.</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-2 rounded-lg shadow-sm border border-zinc-200 mb-8 flex flex-col md:flex-row gap-2 transition-all">
        <form onSubmit={handleSearch} className="flex-1 flex relative">
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" xmlns="http://www.w3.org/w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            placeholder="Search tasks, descriptions..."
            className="flex-1 bg-transparent border-0 py-2 pl-9 pr-3 text-sm focus:ring-0 text-zinc-900 placeholder:text-zinc-400 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="hidden" aria-label="Search" />
        </form>

        <div className="flex gap-2 w-full md:w-auto items-center md:border-l md:border-zinc-100 md:pl-2">
          <select
            className={selectClasses}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Plumbing">Plumbing</option>
            <option value="Electrical">Electrical</option>
            <option value="Painting">Painting</option>
            <option value="Joinery">Joinery</option>
            <option value="Cleaning">Cleaning</option>
            <option value="HVAC">HVAC</option>
            <option value="Landscaping">Landscaping</option>
            <option value="Security">Security</option>
            <option value="General Maintenance">General</option>
            <option value="Roofing">Roofing</option>
            <option value="Pest Control">Pest Control</option>
          </select>

          <select
            className={selectClasses}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Loading & Error States */}
      {loading && (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <div className="w-5 h-5 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin" />
          <p className="text-sm text-zinc-500 font-medium">Fetching requests...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6 border border-red-100 text-sm flex items-center gap-2">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && jobs.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-zinc-200">
          <div className="w-10 h-10 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
          </div>
          <h3 className="text-sm font-semibold text-zinc-900 mb-1">No requests found</h3>
          <p className="text-sm text-zinc-500 mb-4">Try adjusting your filters or create a new request.</p>
          {(category || status || search) && (
            <button
              onClick={() => { setCategory(''); setStatus(''); setSearch(''); fetchJobs(); }}
              className="text-sm font-medium text-zinc-900 hover:text-zinc-700 bg-white border border-zinc-200 px-4 py-2 rounded-md transition-colors shadow-sm"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Jobs List */}
      {!loading && !error && jobs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map(job => (
            <Link href={`/job/${job._id}`} key={job._id} className="group">
              <div className="bg-white p-5 rounded-xl border border-zinc-200 hover:border-zinc-300 hover:shadow-sm transition-all h-full flex flex-col relative">
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full border ${statusStyles[job.status] || 'bg-zinc-50 text-zinc-700 border-zinc-200'}`}>
                    {job.status}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    {new Date(job.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>

                <h3 className="text-base font-semibold tracking-tight text-zinc-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                  {job.title}
                </h3>

                <p className="text-sm text-zinc-500 mb-5 line-clamp-2 leading-relaxed flex-1">
                  {job.description}
                </p>

                <div className="flex items-center gap-3 text-xs font-medium text-zinc-400 mt-auto pt-4 border-t border-zinc-100">
                  {job.category && (
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                      {job.category}
                    </div>
                  )}
                  {job.location && (
                    <div className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                      {job.location}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
