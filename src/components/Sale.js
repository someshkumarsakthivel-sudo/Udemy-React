import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"
import four from "../assets/images/four.jpg"



function Sale(){
  return(
    <>
    
      <div class="recommended">
        <h1>Recommended For You</h1>
        <p>Let's Pick Your Choice!</p>
        <div class="course-recommended">
          <div class="course-card">
            <img src={one} alt="sale" />
            <h2>java</h2>
            <p>SSK</p>
            <p>4.0 ⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
          <div class="course-card">
            <img src={two} alt="img" />
            <h2>Python</h2>
            <p>SSK</p>
            <p>4.0 ⭐⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
          <div class="course-card">
            <img src={three} alt="img" />
            <h2>JavaScript</h2>
            <p>SSK</p>
            <p>3.0 ⭐⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
          <div class="course-card">
            <img src={four} alt="img" />
            <h2>React(js)</h2>
            <p>SSK</p>
            <p>2.0 ⭐⭐</p>
            <p>$ 10 <del>20</del></p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sale