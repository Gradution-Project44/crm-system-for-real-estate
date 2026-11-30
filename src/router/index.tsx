import OwnerRoute from "@/components/auth/OwnerRoute";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Admins from "@/components/pages/Admins";
import Assistant from "@/components/pages/Assistant";
import ClientDetails from "@/components/pages/ClientDetails";
import Clients from "@/components/pages/Clients";
import Dashboard from "@/components/pages/Dashboard";
import Deals from "@/components/pages/Deals";
import Interactions from "@/components/pages/Interactions";
import RootLayout from "@/components/pages/Layout";
import Login from "@/components/pages/Login";
import PageNotFound from "@/components/pages/PageNotFound";
import Properties from "@/components/pages/Properties";
import PropertyDetails from "@/components/pages/PropertyDetails";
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
        <Route
          path="/admins"
          element={
            <OwnerRoute>
              <Admins />
            </OwnerRoute>
          }
        />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/clients/:id" element={<ClientDetails />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </>,
  ),
);

export default router;
