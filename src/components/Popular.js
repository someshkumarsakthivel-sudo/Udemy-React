import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"
import five from "../assets/images/five.jpg"

function Popular(){
  return(
    <>
    <div class="recommended">
        <h1>Popular For You</h1>
        <p>Let's Pick Your Choice!</p>

        <div class="course-recommended">
          <div class="course-card">
            <img src={five} alt="img" />
            <h2>C++</h2>
            <p>SSK</p>
            <p>4.0⭐⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
          <div class="course-card">
            <img src={three} alt="img" />
            <h2>Html</h2>
            <p>SSK</p>
            <p>3.0 ⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
          <div class="course-card">
            <img src={two} alt="img" />
            <h2>Css</h2>
            <p>SSK</p>
            <p>4.0 ⭐⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
          <div class="course-card">
            <img src={one} alt="img" />
            <h2>Data Science</h2>
            <p>SSK</p>
            <p>3.0 ⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Popular