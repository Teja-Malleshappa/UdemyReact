import { useState, useEffect } from "react";
import FoodCard from "../generic/FoodCard";

const Meals = () => {
  const [mealsData, setMealsData] = useState([]);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch("http://localhost:3000/meals");
        const resData = await response.json();
        setMealsData(resData);
      } catch (error) {
        console.log(error.mesagge ?? "Something went wrong");
      }
    };
    fetchMeals();
  }, []);

  return (
    <>
      <ul className="w-11/12 max-w-[70rem] list-none my-8 mx-auto p-4 grid grid-cols-2 lg:grid-cols-3 gap-4">
        {mealsData &&
          mealsData?.map((meal) => (
            <li
              key={meal.id}
              className="bg-[#1d1a16] rounded-2xl overflow-hidden text-center shadow-md"
            >
              <FoodCard meal={meal} {...meal} />
            </li>
          ))}
      </ul>
    </>
  );
};

export default Meals;
