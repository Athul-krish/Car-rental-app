import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container mt-5">

      <div className="p-5 mb-4 bg-dark text-white rounded text-center shadow">

        <h1 className="display-4 fw-bold">
          🚗 Car Rental Management System
        </h1>

        <p className="lead mt-3">
          Manage your vehicle fleet with ease. Add new cars, monitor
          availability, and view your complete inventory in one place.
        </p>

        <div className="mt-4">

          <Link to="/add-car" className="btn btn-success btn-lg me-3">
            ➕ Add New Car
          </Link>

          <Link to="/cars" className="btn btn-outline-light btn-lg">
            🚘 View Cars
          </Link>

        </div>

      </div>

      <div className="row text-center">

        <div className="col-md-4 mb-4">

          <div className="card shadow h-100">

            <div className="card-body">

              <h2>🚗</h2>

              <h5 className="card-title">Add Cars</h5>

              <p className="card-text">
                Register new vehicles with complete details such as brand,
                model, fuel type, seating capacity, and daily rental price.
              </p>

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card shadow h-100">

            <div className="card-body">

              <h2>📋</h2>

              <h5 className="card-title">Manage Fleet</h5>

              <p className="card-text">
                Keep track of every vehicle in your fleet along with its
                availability status and rental information.
              </p>

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card shadow h-100">

            <div className="card-body">

              <h2>🌍</h2>

              <h5 className="card-title">City-wise Rentals</h5>

              <p className="card-text">
                Organize rental cars by city and make fleet management easier
                for customers and administrators.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;

