
import ad from "../assets/images/ad.jpg"
function Ad(){
  return(
    <>
    <div class="sale-img">
        <img src={ad} alt="ad" />
        <div class="sale-img-offer">
          <h4>Today offer is ended in 2 hours,Grap your offer now!</h4>
        </div>
      </div>
    </>
  )
}
export default Ad