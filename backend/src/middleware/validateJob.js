const validateJobCreation = (req, res, next) => {
  const { title, description, contactEmail } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }

  if (!description || description.trim() === '') {
    return res.status(400).json({ success: false, message: 'Description is required' });
  }

  if (contactEmail) {
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(contactEmail)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
    }
  }

  next();
};

const validateStatusUpdate = (req, res, next) => {
  const allowedStatuses = ['Open', 'In Progress', 'Closed'];
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, message: 'Status is required' });
  }

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status value' });
  }

  // Check if there are other fields in the body
  const keys = Object.keys(req.body);
  if (keys.length > 1 || keys[0] !== 'status') {
    return res.status(400).json({ success: false, message: 'Only status update is allowed' });
  }

  next();
};

module.exports = {
  validateJobCreation,
  validateStatusUpdate,
};
