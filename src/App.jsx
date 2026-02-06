import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Navbarm from "./components/Navbarm";
import MyFooter from "./components/MyFooter";
import DropdownC from "./components/DropdownC";
import Mycarosello from "./components/Mycarosello";

function App() {
  return (
    <div>
      <Navbarm />
      <DropdownC />
      <Mycarosello film="Avengers" />
      <Mycarosello film="Star Wars" />
      <Mycarosello film="Mission impossible" />
      <MyFooter />
    </div>
  );
}

export default App;
