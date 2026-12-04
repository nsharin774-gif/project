import Navbar from "./components/Navbar";
import Catageries from "./components/Catageries";
import Banner from "./components/Banner";
import Product from "./components/product";
import Footer from "./components/footer";
import "./App.css"

function App(){
  return(
    <div>
      <Navbar/>
      <Catageries/>
      <Banner/>
      <Product/>
      <Footer/>
    </div>
  )
}
export default App;