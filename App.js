import Header from "./Header";  
import Content from "./Content";
import Footer from "./Footer";
import "./index.css"

function App(){
 /*  function Twisters(){
    const names = ["Ashta","Uttaradi","Mantralaya"]
    const print = Math.floor(Math.random(names)*3)
    return names[print]
  } */
  return(
    <div>
      <Header />
      <div className="Content">  
        <Content />
      </div>
      
      <Footer />
    </div>
  );
}

export default App;