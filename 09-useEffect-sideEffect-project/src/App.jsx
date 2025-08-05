import { useCallback, useEffect, useRef, useState } from "react";

import Places from "./components/Places.jsx";
import { AVAILABLE_PLACES } from "./data.js";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import logoImg from "./assets/logo.png";
import { sortPlacesByDistance } from "./loc.js";

const storedIds = JSON.parse(localStorage.getItem("selectedPlaceIds")) || [];
const storedIdPlace = storedIds?.map((id) =>
  AVAILABLE_PLACES.find((place) => place.id === id)
);
console.log(storedIdPlace);

function App() {
  // const modal = useRef();
  const selectedPlace = useRef();
  const [availablePlaces, setAvailablePlaces] = useState();
  const [pickedPlaces, setPickedPlaces] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      console.log(position.coords.latitude, position.coords.longitude);
      const sortedPlacesNearToMe = sortPlacesByDistance(
        AVAILABLE_PLACES,
        position.coords.latitude,
        position.coords.longitude
      );
      console.log(sortedPlacesNearToMe);
      setAvailablePlaces(sortedPlacesNearToMe);
    });
  }, []);

  function handleStartRemovePlace(id) {
    // modal.current.open();
    setOpen(true);
    selectedPlace.current = id;
  }

  function handleStopRemovePlace() {
    // modal.current.close();
    setOpen(false);
  }

  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });

    const storedIds =
      JSON.parse(localStorage.getItem("selectedPlaceIds")) || [];
    localStorage.setItem(
      "selectedPlaceIds",
      JSON.stringify([id, ...storedIds])
    );
  }

  const handleRemovePlace = useCallback(() => {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    // modal.current.close();
    setOpen(false);

    const storedIds =
      JSON.parse(localStorage.getItem("selectedPlaceIds")) || [];
    const filterIds = storedIds.filter((id) => id !== selectedPlace.current);
    localStorage.setItem("selectedPlaceIds", JSON.stringify(filterIds));
    console.log(storedIds);
  }, [open]);

  return (
    <>
      <Modal open={open} onClose={handleRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText={"Select the places you would like to visit below."}
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={availablePlaces}
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
