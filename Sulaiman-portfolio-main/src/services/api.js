const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export const BACKEND_NOT_CONNECTED_MESSAGE =
  "Backend integration is not available yet. Please try again later.";

export const apiRequest = async (path, options = {}) => {
  if (!API_BASE_URL) {
    throw new Error(BACKEND_NOT_CONNECTED_MESSAGE);
  }

  const { headers, ...rest } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};

export default apiRequest;