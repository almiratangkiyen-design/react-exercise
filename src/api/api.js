
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  // Get all residents
  getResidents: () => request("/residents"),

  // Get one resident
  getResident: (id) => request(`/residents/${id}`),

  // Add a resident
  createResident: (data) =>
    request("/residents", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Update a resident
  updateResident: (id, data) =>
    request(`/residents/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Delete a resident
  deleteResident: (id) =>
    request(`/residents/${id}`, {
      method: "DELETE",
    }),

  // Send information for AI classification
  classifyRequest: (data) =>
    request("/classify", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
