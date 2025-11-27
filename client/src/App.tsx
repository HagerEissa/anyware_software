import "./App.css";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/homePage";
import RequireAuth from "./hoc/RequireAuth";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Announcements from "./pages/announcements";
import Quizzes from "./pages/quizzes";
import NotFound from "./pages/notfound";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Dashboard />} />
            {/* Pages nested under dashboard */}
            <Route path="announcements" element={<Announcements />} />
            <Route path="quizzes" element={<Quizzes />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
