import { Routes, Route } from "react-router-dom";
import MainPage from "./components/main/main-page";
import MainLayout from "./components/layouts/main/main-layout";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<MainPage />} />
      </Route>
    </Routes>
  );
}

export default App;
