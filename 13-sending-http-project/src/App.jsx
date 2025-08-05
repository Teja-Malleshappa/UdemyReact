import { useRef, useState, useCallback } from "react";

import Places from "./components/Places.jsx";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.jsx";
import Error from "./components/Error.jsx";
import { fetchUserPlaces, updatePlaces } from "./http.js";
import { useEffect } from "react";

function App() {
  const selectedPlace = useRef();

  const [userPlaces, setUserPlaces] = useState([]);
  const [isError, setIsError] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    const fetchPlaces = async () => {
      setIsLoading(true);
      try {
        const response = await fetchUserPlaces();
        setUserPlaces(response);
      } catch (error) {
        console.log(error);
        setIsError({
          message: error.message ?? "Error while fetching the user places",
        });
      }
      setIsLoading(false);
    };

    fetchPlaces();
  }, []);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    // const response = await updatePlaces([...userPlaces, selectedPlace]);
    // console.log(response);

    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });

    try {
      const response = await updatePlaces([...userPlaces, selectedPlace]);
      console.log(response);
    } catch (error) {
      console.log(error);
      setUserPlaces(userPlaces);
      setIsError({
        message: "Error occcured while updateing the place",
      });
    }
  }

  const handleRemovePlace = useCallback(async function handleRemovePlace() {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
    );

    try {
      const filteredPlaces = userPlaces.filter(
        (place) => place.id !== selectedPlace.current.id
      );
      const response = await updatePlaces(filteredPlaces);
      console.log(response);
    } catch (error) {
      setUserPlaces(userPlaces);
      setIsError({
        message: "Error occured while deleteing the place",
      });
    }

    setModalIsOpen(false);
  }, []);

  const handleConfirmClose = () => {
    setIsError(null);
  };

  console.log(isLoading);

  return (
    <>
      <Modal open={isError} onClose={handleConfirmClose}>
        <Error
          title="Error occured"
          message={isError?.message}
          onConfirm={handleConfirmClose}
        />
      </Modal>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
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
          fallbackText="Select the places you would like to visit below."
          places={userPlaces}
          onSelectPlace={handleStartRemovePlace}
          loadingText={isLoading && "Fetching the user places..."}
        />

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
