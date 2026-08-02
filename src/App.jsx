import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Markets from "./pages/Markets/Markets";
import Portfolio from "./pages/Portfolio/Portfolio";
import Analytics from "./pages/Analytics/Analytics";
import TransactionPage from "./pages/Transaction/Transaction";
import Support from "./pages/Support/Support";
import FAQ from "./pages/FAQ/FAQ";

const router = createBrowserRouter([
  { path: "/",             element: <Dashboard /> },
  { path: "/markets",      element: <Markets /> },
  { path: "/portfolio",    element: <Portfolio /> },
  { path: "/analytics",    element: <Analytics /> },
  { path: "/transactions", element: <TransactionPage /> },
  { path: "/faq",          element: <FAQ /> },
  { path: "/support",      element: <Support /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
