'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getJobById, updateJobStatus, deleteJob } from '../../../lib/api';

export default function JobDetail({ params }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await getJobById(id);
        if (response.success) {
          setJob(response.data);
        } else {
          setError(response.message || 'Failed to fetch job details');
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchJob();
    }
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    
    try {
      setUpdating(true);
      const response = await updateJobStatus(id, newStatus);
      
      if (response.success) {
        setJob(response.data);
      } else {
        alert(response.message || 'Failed to update status');
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'An error occurred');
    } finally {
      setUpdating(false);
    }
  };

  const confirmDelete = async () => {
    try {
      setDeleting(true);
      const response = await deleteJob(id);
      
      if (response.success) {
        router.push('/');
      } else {
        alert(response.message || 'Failed to delete job');
        setDeleting(false);
        setShowDeleteConfirm(false);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'An error occurred');
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-5 h-5 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin" />
        <p className="text-sm text-zinc-500 font-medium">Loading details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="text-center py-20 bg-white rounded-xl border border-zinc-200 mt-8 max-w-2xl mx-auto">
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-md inline-block border border-red-100 mb-4 text-sm font-medium">
          {error || 'Job not found'}
        </div>
        <div>
          <Link href="/" className="text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors border-b border-zinc-900 hover:border-zinc-600 pb-0.5">
            Return to requests
          </Link>
        </div>
      </div>
    );
  }

  const statusStyles = {
    'Open': 'bg-amber-50 text-amber-700 border-amber-200/60',
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200/60',
    'Closed': 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <div className="mb-6 flex justify-between items-center">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
          <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to requests
        </Link>
        <span className="text-xs text-zinc-400 font-medium">
          Posted {new Date(job.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-zinc-100">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-5">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 leading-tight">{job.title}</h1>
            <span className={`self-start text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full border whitespace-nowrap ${statusStyles[job.status] || 'bg-zinc-50 text-zinc-700 border-zinc-200'}`}>
              {job.status}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-600 mt-2">
            {job.category && (
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                <span className="font-medium text-zinc-900">Category:</span> {job.category}
              </div>
            )}
            {job.location && (
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                <span className="font-medium text-zinc-900">Location:</span> {job.location}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <h2 className="text-xs font-bold tracking-wider uppercase text-zinc-400 mb-3">Description</h2>
          <p className="text-zinc-700 whitespace-pre-wrap leading-relaxed text-[15px]">{job.description}</p>
        </div>

        {/* Contact Info */}
        {(job.contactName || job.contactEmail) && (
          <div className="p-6 sm:p-8 bg-zinc-50 border-t border-zinc-100">
            <h2 className="text-xs font-bold tracking-wider uppercase text-zinc-400 mb-4">Contact Information</h2>
            <div className="space-y-3 text-[15px]">
              {job.contactName && (
                <div className="flex items-center">
                  <span className="font-medium text-zinc-900 w-24 flex-shrink-0">Name:</span> 
                  <span className="text-zinc-700">{job.contactName}</span>
                </div>
              )}
              {job.contactEmail && (
                <div className="flex items-center">
                  <span className="font-medium text-zinc-900 w-24 flex-shrink-0">Email:</span> 
                  <a href={`mailto:${job.contactEmail}`} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">{job.contactEmail}</a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="p-6 sm:px-8 sm:py-5 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-5 bg-white">
          <div className="flex items-center w-full sm:w-auto relative">
            <label className="mr-3 text-sm font-semibold text-zinc-900 whitespace-nowrap">Status:</label>
            <div className="relative w-full sm:w-auto">
              <select
                value={job.status}
                onChange={handleStatusChange}
                disabled={updating}
                className="w-full sm:w-40 bg-zinc-50 border border-zinc-200 rounded-md pl-3 pr-8 py-2 text-sm focus:outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-shadow text-zinc-900 appearance-none cursor-pointer disabled:opacity-50 font-medium"
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-zinc-500">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
              </div>
            </div>
            {updating && <span className="ml-3 text-xs font-medium text-zinc-400 absolute -right-20">Updating...</span>}
          </div>
          
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full sm:w-auto bg-white text-red-600 border border-red-200 hover:bg-red-50 transition-colors px-4 py-2 rounded-md text-sm font-medium flex items-center justify-center active:scale-[0.98]"
          >
            Delete Request
          </button>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-xl border border-zinc-200 w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <h3 className="text-lg font-bold text-zinc-900 mb-2">Delete Request</h3>
              <p className="text-sm text-zinc-500">Are you sure you want to delete this job request? This action cannot be undone.</p>
            </div>
            <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-100 flex justify-end gap-3">
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-md hover:bg-zinc-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                disabled={deleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors flex items-center"
              >
                {deleting ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-red-400 border-t-white mr-2"></div>
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
