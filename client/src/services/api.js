const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export const BACKEND_NOT_CONNECTED_MESSAGE =
  "Backend integration is not available yet. Please try again later.";

export const apiRequest = async (path, options = {}) => {
  if (!API_BASE_URL) {
    throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
  }

  const { headers, ...rest } = options;

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      credentials: "include",
      headers: {
        ...(rest.body ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
    });
  } catch {
    throw new Error("Cannot reach the server. Please check your connection and try again.");
  }

  let result = null;

  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok) {
    const error = new Error(
      result?.message || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    throw error;
  }

  return result;
};

export default apiRequest;