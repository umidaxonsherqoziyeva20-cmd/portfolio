import "./ebook.css";
import girl from "../../assets/portfolio-img/girl.svg";
export default function Ebook() {
  return (
    <div className="mainSection">
      <div className="left-side">
        <div className="tire-df">
        <div className="tire"></div>
        <div className="title">ebook</div>
      </div>
      <div className="headingg">
        Access, Read, Practice & Engage <br /> with Digital Content (eBook){" "}
      </div>
      <div className="loremm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat{" "}
        <br />
        amet, libero ipsum enim pharetra hac. Urna commodo, lacus ut magna{" "}
        <br /> velit eleifend. Amet, quis urna, a eu.Lorem ipsum dolor sit amet,{" "}
        <br /> consectetur adipiscing elit.
      </div>
      <div className="input-btn">
        <input type="text"  placeholder="Enter your email address" className="input"/>
        <div className="btn">Login</div>
      </div>
      </div>
      <div className="right-side">
        <img src={girl} alt="" className="girl"/>
      </div>
    </div>
  );
}
