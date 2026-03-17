
import Homeclass from "./Components/Homeclass";
import Aboutclass from "./Components/Aboutclass";
import Greet from "./Components/Greet";  
import Count from "./Components/Count";  
import Counter from "./Components/Counter"; 

function App() {
  let name = "Yuvraj";
  let age = 26;
  return (
    <div>
      <h1>Destiny</h1>
    <Homeclass />
    <Aboutclass />
    <Greet fname = {name} age = {age}/>
    <Count />
    <Counter />
    
    </div> 
  )
}

export default App;