const JobRequest = require('../models/JobRequest');

const getJobs = async (filter = {}, sort = { createdAt: -1 }) => {
  return await JobRequest.find(filter).sort(sort);
};

const getJobById = async (id) => {
  return await JobRequest.findById(id);
};

const createJob = async (jobData) => {
  return await JobRequest.create(jobData);
};

const updateJobStatus = async (id, status) => {
  return await JobRequest.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
};

const deleteJob = async (id) => {
  return await JobRequest.findByIdAndDelete(id);
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJobStatus,
  deleteJob,
};
