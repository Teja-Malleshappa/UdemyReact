import { useEffect, useState } from "react";

const useFetch = (fetchFn, initialData) => {
  const [isLoading, setIsLoading] = useState();
  const [isError, setIsError] = useState();
  const [fetchedData, setFetchedData] = useState(initialData);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await fetchFn();
      console.log(response)
      setFetchedData(response);
    } catch (error) {
      setIsError({ message: error.message ?? "Error occured while fetching" });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { fetchedData, isError, isLoading, setFetchedData };
};

export default useFetch;
