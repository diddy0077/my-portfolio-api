export const sendError =(res,statusCode,data) => {
  res.status(statusCode).json({
    success: false,
    message: data
  })
}