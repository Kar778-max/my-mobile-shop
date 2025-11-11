import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/routs";
import "./styles/App.scss";

function App() {
  return <RouterProvider router={routes} />;
}

export default App;