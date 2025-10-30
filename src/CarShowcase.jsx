import React, { useEffect, useState } from "react";

const CarShowcase = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [carData, setCarData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const cars = [
    {
      name: "Ferrari",
      image:
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80",
      dataKey: "LaFerrari",
    },
    {
      name: "Lamborghini",
      image:
        "https://images.unsplash.com/photo-1573950940509-d924ee3fd345?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1696&q=80",
      dataKey: "Lamborghini",
    },
    {
      name: "Camaro",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1694&q=80",
      dataKey: "Camaro",
    },
    {
      name: "Aston",
      image:
        "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1650&q=80",
      dataKey: "Aston",
    },
    {
      name: "Tesla",
      image:
        "https://images.unsplash.com/photo-1554744512-d6c603f27c54?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80",
      dataKey: "Tesla",
    },
  ];

  // const RAPIDAPI_HOST = "car-api2.p.rapidapi.com";
  // const RAPIDAPI_KEY = "99d50e74admsh9bd485b657dac36p1334d8jsn5cb1f3cd512a";

  const fetchCarDetails = async (carName) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        // `https://car-api2.p.rapidapi.com/api/vehicle-attributes?attribute=bodies.type`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-host": RAPIDAPI_HOST,
            "x-rapidapi-key": RAPIDAPI_KEY,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();
      setCarData({ carName, data });
      console.log({ carName, data });
    } catch (err) {
      setError(`Failed to fetch car details: ${err.message}`);
      console.error(`Failed to fetch car details: `, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch details of the currently active slide
    const activeCar = cars[activeSlide];
    fetchCarDetails(activeCar.dataKey);
  }, [activeSlide]);

  const handleSlideClick = (index) => {
    setActiveSlide(index);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">Eujo-Ke Showcase</div>
        <ul className="nav-links">
          <li>
            <a href="#home" className="active">
              Home
            </a>
          </li>
          <li>
            <a href="#ferrari">Ferrari</a>
          </li>
          <li>
            <a href="#lamborghini">Lamborghini</a>
          </li>
          <li>
            <a href="#camaro">Camaro</a>
          </li>
          <li>
            <a href="#aston">Aston</a>
          </li>
          <li>
            <a href="#tesla">Tesla</a>
          </li>
        </ul>
      </nav>

      <div className="main-content">
        <div className="container">
          {cars.map((car, index) => (
            <div
              key={car.name}
              className={

                `slide ${index === activeSlide ? "active" : ""}`
              
              }
              style={
                { backgroundImage: `url('${car.image}')` }}
              onClick={() => handleSlideClick(index)}
            >
              <h3>{car.name}</h3>
              <button className="details-btn" disabled={loading}>
                {loading ? "Loading..." : "Details"}
              </button>
            </div>
          ))}
        </div>

        {!loading && carData && (
          <div className="success">
            <strong>Success!</strong> Data fetched for {carData.carName}
          </div>
        )}

        {!loading && error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* <div className="success">
          <strong>Success!</strong> Data fetched for {carData.carName}
        </div>

        <div className="error">
          <strong>Error:</strong> {error}
        </div> */}
      </div>
    </div>
  );
};

export default CarShowcase;
