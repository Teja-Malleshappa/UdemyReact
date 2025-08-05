export const fetchPlaces = async () => {
  const response = await fetch("http://localhost:3000/places");
  const data = await response.json();

  if (!response.ok) {
    throw new Error("Error occured while Fetching");
  }

  return data.places;
};

export const fetchUserPlaces = async () => {
    const response = await fetch("http://localhost:3000/user-places");
    const resData = await response.json();

    if(!response.ok){
        throw new Error()
    }

    return resData.places
}

export const updatePlaces = async (places) => {
  const response = await fetch("http://localhost:3000/user-places", {
    method: "PUT",
    body: JSON.stringify({ places }),
    headers: {
      "Content-type": "application/json",
    },
  });

  const resData = await response.json()

  if (!response.ok) {
    throw new Error("Error occured on updating");
  }

  return resData.message;
};
