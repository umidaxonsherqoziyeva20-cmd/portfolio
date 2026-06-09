import "./fbook.css"
import bookhappy from "../../assets/portfolio-img/book-happy.svg";
export default function Fbook() {
  return (
    <div>
      <div className="wrapper">
        <div className="left-wrapper">
            <img src={bookhappy} alt="" className='bookhappy'/>
        </div>
        <div className="right-wrapper">
            <div className="bookname">Featured book</div>
            <div className="rule"></div>
            <div className="lettersp">By Timbur Hood</div>
            <div className="middletitle">Birds gonna be happy</div>
            <div className="loremip">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed <br /> eu feugiat amet, libero ipsum enim pharetra hac.
            </div>
            <div className="sell">$ 45.00</div>
        <div className="btn">   
            <button>View more</button>
        </div>
        </div>
      </div>
    </div>
  )
}
