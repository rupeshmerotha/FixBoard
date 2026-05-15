const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJob,
  createJob,
  updateJobStatus,
  deleteJob,
} = require('../controllers/jobController');

const { validateJobCreation, validateStatusUpdate } = require('../middleware/validateJob');
const validateObjectId = require('../middleware/validateObjectId');

router.route('/')
  .get(getJobs)
  .post(validateJobCreation, createJob);

router.route('/:id')
  .get(validateObjectId, getJob)
  .patch(validateObjectId, validateStatusUpdate, updateJobStatus)
  .delete(validateObjectId, deleteJob);

module.exports = router;
