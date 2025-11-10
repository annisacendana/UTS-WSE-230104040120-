function success(data, message = "success") {
  return { status: "success", message, data };
}
function fail(message = "fail", details = null) {
  const res = { status: "fail", message };
  if (details) res.details = details;
  return res;
}
module.exports = { success, fail };
