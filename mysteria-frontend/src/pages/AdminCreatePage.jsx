import { useState } from "react";

import {
  createDiscovery
} from "../services/discoveryService";
import { useNavigate }
from "react-router-dom";

function AdminCreatePage() {

    const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      title: "",
      category: "MYSTERY",
      summary: "",
      details: "",
      status: "UNSOLVED",
      source: "",
      imageUrl: ""
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    createDiscovery(formData)
      .then(() => {

        alert(
          "Discovery created successfully!"
        );

        navigate("/discoveries");
        

        setFormData({
          title: "",
          category: "MYSTERY",
          summary: "",
          details: "",
          status: "UNSOLVED",
          source: "",
          imageUrl: ""
        });
      })
      .catch(error => {

        console.error(error);

        alert(
          "Failed to create discovery"
        );
      });
  };

  return (

    <div>

      <h1>
        Admin - Add Discovery
      </h1>

      <form onSubmit={handleSubmit}>

        <div>

          <label>Title</label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={(e) => setCategory(e.target.value)}
          />

        </div>

        <br />

        <div>

          <label>Category</label>

          <select
            name="category"
            value={formData.category}
            onChange={(e) => setCategory(e.target.value)}
            
          >

            <option value="MYSTERY">
              Mystery
            </option>

            <option value="ANCIENT_HISTORY">
              Ancient History
            </option>

            <option value="LOST_CIVILIZATION">
              Lost Civilization
            </option>

            <option value="SPACE">
              Space
            </option>

            <option value="OCEAN">
              Ocean
            </option>

            <option value="ARCHAEOLOGY">
              Archaeology
            </option>

            <option value="UNSOLVED_EVENT">
              Unsolved Event
            </option>

            <option value="FORGOTTEN_PLACE">
              Forgotten Place
            </option>

          </select>

        </div>

        <br />

        <div>

          <label>Summary</label>

          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
          />

        </div>

        <br />

        <div>

          <label>Details</label>

          <textarea
            rows="8"
            name="details"
            value={formData.details}
            onChange={handleChange}
          />

        </div>

        <br />

        <div>

          <label>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >

            <option value="UNSOLVED">
              UNSOLVED
            </option>

            <option value="UNEXPLAINED">
              UNEXPLAINED
            </option>

            <option value="PARTIALLY_EXPLAINED">
              PARTIALLY_EXPLAINED
            </option>

            <option value="UNDER_STUDY">
              UNDER_STUDY
            </option>

            <option value="UNDER_EXPLORATION">
              UNDER_EXPLORATION
            </option>

            <option value="LEGENDARY">
              LEGENDARY
            </option>

            <option value="SOLVED">
              SOLVED
            </option>

          </select>

        </div>

        <br />

        <div>

          <label>Source</label>

          <input
            type="text"
            name="source"
            value={formData.source}
            onChange={handleChange}
          />

        </div>

        <br />

        <div>

          <label>Image URL</label>

          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
          />

        </div>

        <br />

        <button type="submit">

          Save Discovery

        </button>

      </form>

    </div>

  );
}

export default AdminCreatePage;