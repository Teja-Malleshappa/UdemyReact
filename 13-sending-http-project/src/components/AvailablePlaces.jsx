import { useState, useEffect } from "react";
import Places from "./Places.jsx";
import Modal from "./Modal.jsx";
import Error from "./Error.jsx";
import { sortPlacesByDistance } from "../loc.js";
import { fetchPlaces } from "../http.js";

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchAvailablePlaces = async () => {
    setIsLoading(true);
    try {
      const places = await fetchPlaces();

      navigator.geolocation.getCurrentPosition((position) => {
        const sortedPlaces = sortPlacesByDistance(
          places,
          position.coords.latitude,
          position.coords.longitude
        );
        setAvailablePlaces(sortedPlaces);
        setIsLoading(false);
      });
    } catch (error) {
      setError({ message: error.message ?? "Error while Fetching" });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailablePlaces();
  }, []);

  return (
    <>
      <Modal open={error}>
        <Error title="Error occured" message={error.message} />
      </Modal>
      <Places
        title="Available Places"
        places={availablePlaces}
        fallbackText="No places available."
        onSelectPlace={onSelectPlace}
        loadingText={isLoading && "Fetching available places..."}
      />
    </>
  );
}

// fetch("http://localhost:3000/places")
//   .then((response) => {
//     return response.json();
//   })
//   .then((resData) => {
//     setAvailablePlaces(resData.places);
//   });
