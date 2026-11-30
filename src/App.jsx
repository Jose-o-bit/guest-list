import { useState, useEffect } from "react";
import { fetchGuests, fetchGuestById } from "./api/guests";
import GuestList from "./components/GuestList";
import GuestDetails from "./components/GuestDetails";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuestId, setSelectedGuestId] = useState(null);
  const [selectedGuest, setSelectedGuest] = useState(null);

  // Fetch all guests on initial render
  useEffect(() => {
    async function loadGuests() {
      const data = await fetchGuests();
      setGuests(data);
    }
    loadGuests();
  }, []);

  // Fetch specific guest details when a guest is selected
  useEffect(() => {
    if (!selectedGuestId) {
      setSelectedGuest(null);
      return;
    }

    async function loadGuestDetails() {
      const data = await fetchGuestById(selectedGuestId);
      setSelectedGuest(data);
    }
    loadGuestDetails();
  }, [selectedGuestId]);

  return (
    <main className="container">
      {selectedGuestId ? (
        <GuestDetails
          guest={selectedGuest}
          onBack={() => setSelectedGuestId(null)}
        />
      ) : (
        <GuestList guests={guests} onSelectGuest={setSelectedGuestId} />
      )}
    </main>
  );
}
