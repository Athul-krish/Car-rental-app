import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const AddCar = () => {
  const [input, changeInput] = useState({
    registration_number: "",
    brand: "",
    model: "",
    vehicle_type: "Hatchback",
    fuel_type: "Petrol",
    transmission: "Manual",
    seating_capacity: "",
    rent_per_day: "",
    city: "",
    availability_status: "Available",
  });

  const inputHandler = (event) => {
    changeInput({
      ...input,
      [event.target.name]: event.target.value,
    });
  };

  const submit = () => {
    axios
      .post("https://host-demo-app.onrender.com/api/add-car", input)
      .then((response) => {
        alert(response.data.message);

        changeInput({
          registration_number: "",
          brand: "",
          model: "",
          vehicle_type: "Hatchback",
          fuel_type: "Petrol",
          transmission: "Manual",
          seating_capacity: "",
          rent_per_day: "",
          city: "",
          availability_status: "Available",
        });
      })
      .catch((error) => {
        alert(error.response.data.message);
      });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header text-center">
              <h3>Add Car</h3>
            </div>
            <div className="card-body">
              <input
                className="form-control mb-3"
                placeholder="Registration Number"
                name="registration_number"
                value={input.registration_number}
                onChange={inputHandler}
              />
              <input
                className="form-control mb-3"
                placeholder="Brand"
                name="brand"
                value={input.brand}
                onChange={inputHandler}
              />
              <input
                className="form-control mb-3"
                placeholder="Model"
                name="model"
                value={input.model}
                onChange={inputHandler}
              />
              <select
                className="form-select mb-3"
                name="vehicle_type"
                value={input.vehicle_type}
                onChange={inputHandler}
              >
                <option value="Hatchback">Hatchback</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="MUV">MUV</option>
                <option value="Luxury">Luxury</option>
              </select>

              <select
                className="form-select mb-3"
                name="fuel_type"
                value={input.fuel_type}
                onChange={inputHandler}
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
                <option value="CNG">CNG</option>
              </select>

              <select
                className="form-select mb-3"
                name="transmission"
                value={input.transmission}
                onChange={inputHandler}
              >
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Seating Capacity"
                name="seating_capacity"
                value={input.seating_capacity}
                onChange={inputHandler}
              />

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Rent Per Day"
                name="rent_per_day"
                value={input.rent_per_day}
                onChange={inputHandler}
              />

              <input
                className="form-control mb-3"
                placeholder="City"
                name="city"
                value={input.city}
                onChange={inputHandler}
              />

              <select
                className="form-select mb-3"
                name="availability_status"
                value={input.availability_status}
                onChange={inputHandler}
              >
                <option>Available</option>
                <option>Booked</option>
                <option>Maintenance</option>
              </select>

              <button className="btn btn-success w-100" onClick={submit}>
                Add Car
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCar;
