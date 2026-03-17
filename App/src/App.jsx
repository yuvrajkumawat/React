import Home from "./Home"; 
import About from "./About";
import Contact from "./Contact";

function App() {
  return (
    <div>
      <h1>Welcome to React</h1>
      {/* render this components by using app component on main.jsx */}
    <Home />
    <About />         
    <Contact />
    <h1>Thank You </h1>
    </div>
  )
}

export default App;