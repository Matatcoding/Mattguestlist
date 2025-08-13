import { useEffect, useState } from "react";

export default function GetGuests(API_URL) {
  const [guestList, setGuestList] = useState([]);
  const [error, setError] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getGuestList = async () => {
      try {
        const result = await fetch(API_URL);
        const data = await result.json();
        console.log(data);
        setGuestList(data.data);
      } catch (error) {
        console.error(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    getGuestList();
  }, [API_URL]);
  return { guestList, loading, error };
}
