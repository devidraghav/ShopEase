export const notFound = (req, res) => res.status(404).json({ success: false, message: 'Route not found' });

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  if (err.code === 11000) { status = 409; message = 'That record already exists'; }
  if (status === 500) { console.error(err); message = 'Server error'; }
  res.status(status).json({ success: false, message });
}
