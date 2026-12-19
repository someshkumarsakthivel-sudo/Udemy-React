
import logo from "../assets/images/logo.png"



function Navbar() {

  return (
    <header class="navbar">
      <div class="nav-sec-1">
        <img src={logo} alt="img" class="img1" />

      </div>
      <div class="nav-sec-2">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Let's search your course" />
      </div>
      <div class="nav-sec-3">
        <p>Course</p>

        <div class="lear">
          <p>My Learning</p>
          <div class="card">
            <p>your Card is Now empty</p>
          </div>
        </div>

        <i class="fa-solid fa-cart-shopping"></i>
        <i class="fa-solid fa-bell"></i>
        <i class="fa-solid fa-user"></i>
      </div>
      <div class="nav-sec-4">
        <i class="fa-solid fa-bars"></i>
      </div>
    </header>
  )
}


export default Navbar