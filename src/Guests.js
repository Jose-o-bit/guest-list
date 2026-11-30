const BASE_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2109-CPU-RM-WEB-PT";
const API = `${BASE_URL}/${COHORT}/guests`;

export async function fetchGuests() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.error?.message || "Failed to fetch guests.");
    }
    return result.data;
  } catch (error) {
    console.error("Error fetching guests:", error);
    return [];
  }
}

export async function fetchGuestById(id) {
  try {
    const response = await fetch(`${API}/${id}`);
    const result = await response.json();
    if (!result.success) {
      throw new Error(
        result.error?.message || "Failed to fetch guest details.",
      );
    }
    return result.data;
  } catch (error) {
    console.error(`Error fetching guest ${id}:`, error);
    return null;
  }
}
