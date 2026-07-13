import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewCars = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {

    axios
      .get("https://host-demo-app.onrender.com/api/cars")
      .then((response) => {

        setData(response.data);
        setLoading(false);

      });

  };

  useEffect(() => {

    fetchData();

  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (

    <div className="container mt-5">

      <h2 className="mb-4 text-center"><u>All Cars</u></h2>

      <table className="table table-bordered table-striped">

        <thead className="table-dark">

          <tr>

            <th>Reg No</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Type</th>
            <th>Fuel</th>
            <th>Transmission</th>
            <th>Seats</th>
            <th>Rent/Day</th>
            <th>City</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {data.map((value, index) => {

            return (

              <tr key={index}>

                <td>{value.registration_number}</td>
                <td>{value.brand}</td>
                <td>{value.model}</td>
                <td>{value.vehicle_type}</td>
                <td>{value.fuel_type}</td>
                <td>{value.transmission}</td>
                <td>{value.seating_capacity}</td>
                <td>{value.rent_per_day}</td>
                <td>{value.city}</td>
                <td>{value.availability_status}</td>

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>

  );
};

export default ViewCars;