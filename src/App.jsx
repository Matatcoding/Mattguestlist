import { useState } from "react";
import GetGuests from "./hooks/GetGuests";

const API_URL =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2505-ftb-ct-web-pt/guests";

export default function App() {
  const [selectedGuest, setSelectedGuest] = useState([]);
  const { guestList } = GetGuests(API_URL);

  return (
    <>
      <header>
        <h1>Guest List</h1>
      </header>
      <main>
        <div className="styleTable">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">id</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
              </tr>
            </thead>
            <tbody>
              {guestList.map((guest) => (
                <tr key={guest.id} onClick={() => setSelectedGuest(guest)}>
                  <td>{guest.id}</td>
                  <td>{guest.name}</td>
                  <td>{guest.email}</td>
                  <td>{guest.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selectedGuest ? (
          <div className="guest-details">
            <h2>{selectedGuest.name}</h2>
            <p>Email: {selectedGuest.email}</p>
            <p>Phone: {selectedGuest.phone}</p>
            <p>bio: {selectedGuest.bio}</p>
            <p>job: {selectedGuest.job}</p>
            <button onClick={() => setSelectedGuest()}>Back</button>
          </div>
        ) : (
          <guestList guests={guestList} onSelect={setSelectedGuest} />
        )}
      </main>
    </>
  );
}
