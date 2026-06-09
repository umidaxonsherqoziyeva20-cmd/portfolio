import "./mainSection.css"
import books from "../../assets/portfolio-img/books.svg";
export default function MainSection() {
  return (
    <div className="mainSection">
        <div className="leftt">
          <h1>ipsum dolor si</h1>
          <div className="text">
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Sed
            eu feugiat amet, libero ipsum enim pharetra <br /> hac. Urna
            commodo, lacus ut magna velit eleifend. <br /> Amet, quis urna, a
            eu.
          </div>
          <button>Read More</button>
          <div className="dot-wrap">
            <div className="b-dot">
                <div className="dot"></div>
            </div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
        <div className="rightt">
            <img src={books} alt="" className="books" />
        </div>
    </div>
  )
}
