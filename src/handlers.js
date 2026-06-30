export function healthResponse() {
  return { ok: true };
}

export function loginResponse(username) {
  if (!username || typeof username !== "string") {
    return { status: 400, body: { error: "username is required" } };
  }

  return { status: 200, body: { message: `Welcome, ${username}` } };
}
