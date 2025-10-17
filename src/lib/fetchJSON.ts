export async function fetchJSON(input: RequestInfo, init?: RequestInit) {
  const res = await fetch(input, init);
  // always read the body as text first so we can include it in errors if it's not JSON
  const text = await res.text();
  const contentType = res.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    // server returned non-JSON (likely an HTML error page)
    throw new Error(`Expected JSON response but got: ${text.substring(0, 1000)}`);
  }

  try {
    const json = JSON.parse(text);
    if (!res.ok) {
      const message = json?.error || json?.message || JSON.stringify(json);
      throw new Error(String(message));
    }
    return json;
  } catch (err) {
    // err may be an Error or other value; try to extract .message if present
    const maybeMessage = (err && typeof err === 'object' && 'message' in err) ? (err as { message?: unknown }).message : undefined;
    const msg = maybeMessage ? String(maybeMessage) : String(err);
    throw new Error(`Invalid JSON response: ${msg}`);
  }
}
