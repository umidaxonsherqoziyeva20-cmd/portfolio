import "./catagories.css";
import rectangle11 from "../../assets/portfolio-img/Rectangle 11.svg";
import rectangle12 from "../../assets/portfolio-img/Rectangle 12.svg";
import rectangle13 from "../../assets/portfolio-img/Rectangle 13.svg";

export default function Catagories() {
  return (
    <div>
      <div className="box-top">
        <div className="left-side">
          <div className="tire-df">
            <div className="tire"></div>
            <div className="title">Catagories</div>
          </div>
          <div className="heading">Explore our Top Categories</div>
          <div className="btn-wrap">
            <div className="button1">
              <span>←</span>
            </div>
            <div className="button2">
              <span>→</span>
            </div>
          </div>
        </div>
        <div className="right-side">
          <div className="lorem">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu
            feugiat amet, <br /> libero ipsum enim pharetra hac. Urna commodo,
            lacus ut magna velit eleifend. <br /> Amet, quis urna, a eu.Lorem
            ipsum dolor sit amet, consectetur adipiscing elit. Sed <br /> eu
            feugiat amet, libero ipsum ipsum dolor sit amet, consectetur
            adipiscing elit. <br /> Sed eu feugiat amet, libero ipsum..
          </div>
        </div>
      </div>
      <div className="container">
        <div className="books">
          <img src={rectangle11} alt="" className="rectangle11"/>
          <div className="sarlavha">Higher Education</div>
          <div className="message">
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Sed eu
            feugiat amet, libero ipsum enim pharetra <br /> hac. Urna commodo, lacus ut
            mat,
          </div>
        </div>
        <div className="books">
          <img src={rectangle12} alt="" className="rectangle12"/>
          <div className="sarlavha">Management Books</div>
          <div className="message">
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Sed eu
            feugiat amet, libero ipsum enim pharetra <br /> hac. Urna commodo, lacus ut
            mat,
          </div>
        </div>
        <div className="books">
          <img src={rectangle13} alt="" className="rectangle13"/>
          <div className="sarlavha">Engineering Books</div>
          <div className="message">
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Sed eu
            feugiat amet, libero ipsum enim pharetra <br /> hac. Urna commodo, lacus ut
            mat,
          </div>
        </div>
      </div>
      <span>
        <button>View more</button>
      </span>
    </div>
  );
}
