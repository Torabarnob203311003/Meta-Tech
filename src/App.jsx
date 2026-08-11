import { HomeDataProvider } from "./store/store";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

function App() {
  return (
    <HomeDataProvider>
      <MainLayout>
        <Home />
      </MainLayout>
    </HomeDataProvider>
  );
}

export default App;
