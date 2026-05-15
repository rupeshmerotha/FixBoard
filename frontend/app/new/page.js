'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createJob } from '../../lib/api';
import Link from 'next/link';

export default function NewJob() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    contactName: '',
    contactEmail: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!formData.title.trim()) return 'Title is required';
    if (!formData.description.trim()) return 'Description is required';
    
    if (formData.contactEmail) {
      const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
      if (!emailRegex.test(formData.contactEmail)) {
        return 'Please provide a valid email address';
      }
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await createJob(formData);
      if (response.success) {
        router.push('/');
      } else {
        setError(response.message || 'Failed to create request');
        setLoading(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'An error occurred');
      setLoading(false);
    }
  };

  const inputClasses = "w-full bg-white border border-zinc-200 rounded-md px-3 py-2 text-sm text-black focus:outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-shadow placeholder:text-zinc-400";

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
          <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to requests
        </Link>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-zinc-200">
        <div className="mb-8 border-b border-zinc-100 pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 mb-1.5">New Request</h1>
          <p className="text-sm text-zinc-500">Submit a new maintenance or service request. Fields marked with * are required.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-md mb-8 border border-red-100 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-zinc-900 mb-1.5">Title <span className="text-red-500 font-normal">*</span></label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className={inputClasses}
              placeholder="e.g. Leaking pipe in bathroom"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-900 mb-1.5">Description <span className="text-red-500 font-normal">*</span></label>
            <textarea
              name="description"
              required
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className={`${inputClasses} resize-y`}
              placeholder="Please provide details about the issue..."
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-sm font-semibold text-zinc-900 mb-1.5">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-white border border-zinc-200 rounded-md px-3 py-2 text-sm text-black focus:outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-shadow appearance-none cursor-pointer"
              >
                <option value="" className="text-zinc-500">Select a category</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical">Electrical</option>
                <option value="Painting">Painting</option>
                <option value="Joinery">Joinery</option>
                <option value="Cleaning">Cleaning</option>
                <option value="HVAC">HVAC</option>
                <option value="Landscaping">Landscaping</option>
                <option value="Security">Security</option>
                <option value="General Maintenance">General Maintenance</option>
                <option value="Roofing">Roofing</option>
                <option value="Pest Control">Pest Control</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-900 mb-1.5">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={inputClasses}
                placeholder="e.g. West End, Glasgow"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-900 mb-1.5">Contact Name</label>
              <input
                type="text"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
                className={inputClasses}
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-900 mb-1.5">Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                className={inputClasses}
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="pt-8 flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-zinc-100 mt-8">
            <button
              type="button"
              onClick={() => router.push('/')}
              className="bg-white text-zinc-700 px-4 py-2 rounded-md border border-zinc-200 hover:bg-zinc-50 transition-colors text-sm font-medium w-full sm:w-auto text-center"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-zinc-900 text-white px-5 py-2 rounded-md hover:bg-zinc-800 disabled:opacity-50 transition-all text-sm font-medium shadow-sm w-full sm:w-auto flex items-center justify-center active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-zinc-400 border-t-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                'Submit Request'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
