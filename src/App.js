import Navbar from "./components/Navbar"
import Catogories from "./components/Catogories"
import Ad from "./components/Ad"
import Sale from "./components/Sale"
import Topics from "./components/topics"
import Popular from "./components/Popular"
import Footer from "./components/Footer"

function App(){
  return(
  <>
  <Navbar></Navbar>
  <Catogories></Catogories>
  <Ad></Ad>
  <Sale></Sale>
  <Topics></Topics>
  <Popular></Popular>
  <Footer></Footer>
  </>
  )
}

export default App