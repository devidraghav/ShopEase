export const fail = (status, message) => Object.assign(new Error(message), { status });
export const send = (res, data, status = 200) => res.status(status).json({ success: true, data });
