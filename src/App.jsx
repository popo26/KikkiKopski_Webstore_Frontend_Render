import AppRoutes from "./routes/AppRoutes";
import MyNavBar from "./components/nav/MyNavBar";
import MyFooter from "./components/MyFooter";

function App() {

  return (
    <div>
      <MyNavBar />
      <AppRoutes/>
      <MyFooter/>

    </div>
  );
}

export default App;
