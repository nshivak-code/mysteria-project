import api from "../api/discoveryApi";

export const getAllDiscoveries = () => api.get("");

export const getRandomDiscovery = () =>
  api.get("/random");

export const getDiscoveryById = (id) =>
  api.get(`/${id}`);

export const searchDiscovery = (keyword) =>
  api.get(`/search?keyword=${keyword}`);

export const getByCategory = (category) =>
  api.get(`/category/${category}`);

export const createDiscovery = (data) =>
    api.post("", data);

