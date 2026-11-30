export default function GuestList({ guests, onSelectGuest }) {
  return (
    <section className="guest-list">
      <h1>Guest List</h1>
      <table>
        <thead>
          <tr>
            <th> Name </th>
            <th> Email </th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr
              key={guest.id}
              onClick={() => onSelectGuest(guest.id)}
              className="guest-row"
            >
              <td>{guest.name}</td>
              <td>{guest.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hint">Select a guest to see more details.</p>
    </section>
  );
}
