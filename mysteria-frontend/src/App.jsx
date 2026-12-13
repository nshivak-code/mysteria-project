import { BrowserRouter,
         Routes,
         Route }
from "react-router-dom";

import Navbar
from "./components/Navbar";

import HomePage
from "./pages/HomePage";

import DiscoveriesPage
from "./pages/DiscoveriesPage";

import DiscoveryDetailPage
from "./pages/DiscoveryDetailPage";

import AdminCreatePage
from "./pages/AdminCreatePage";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/discoveries"
          element={<DiscoveriesPage />}
        />

        <Route
          path="/discoveries/:id"
          element={<DiscoveryDetailPage />}
        />

        <Route
  path="/admin/create"
  element={<AdminCreatePage />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;