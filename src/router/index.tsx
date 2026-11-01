import ProtectedRoute from "@/components/auth/ProtectedRoute";
import RootLayout from "@/components/pages/Layout";
import Login from "@/components/pages/Login";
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
        <Route index element={"Dashboard"} />
        <Route path="/clients" element={"Clients"} />
        <Route path="/properties" element={"Propeties"} />
        <Route path="/property-types" element={"Property Types"} />
        <Route path="/deals" element={"Deals"} />
        <Route path="/viewings" element={"Viewings"} />
        <Route path="/interactions" element={"Interactions"} />
        <Route path="/admins" element={"Admins"} />
      </Route>
    </>,
  ),
);

export default router;
