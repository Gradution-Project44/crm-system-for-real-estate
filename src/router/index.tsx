import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Admins from "@/components/pages/Admins";
import Assistant from "@/components/pages/Assistant";
import Clients from "@/components/pages/Clients";
import Dashboard from "@/components/pages/Dashboard";
import Deals from "@/components/pages/Deals";
import Interactions from "@/components/pages/Interactions";
import RootLayout from "@/components/pages/Layout";
import Login from "@/components/pages/Login";
import Properties from "@/components/pages/Properties";
import PropertyType from "@/components/pages/PropertyType";
import Viewings from "@/components/pages/Viewings";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute redirectPath={"/login"}>
            <RootLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/property-types" element={<PropertyType />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/viewings" element={<Viewings />} />
        <Route path="/interactions" element={<Interactions />} />
        <Route path="/admins" element={<Admins />} />
        <Route path="/assistant" element={<Assistant />} />
      </Route>
    </>,
  ),
);

export default router;
