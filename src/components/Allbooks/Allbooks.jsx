import "./allbooks.css";
import unsplash from "../../assets/portfolio-img/Unsplash.svg";
export default function Allbooks() {
  return (
    <div>
      <div className="side-wrapper">
        <div className="side-left">
          <div className="allbtitle ">
            All books are 50% off now! <br /> Don't miss such a deal!
          </div>
          <div className="allorem">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed <br />{" "}
            eu feugiat amet, libero ipsum enim pharetra hac.
          </div>
          <div className="alldf">
            <div className="any">
              <div className="number">768</div>
              <div className="a">days</div>
            </div>
            <div className="any">
              <div className="number">01</div>
              <div className="a">hour</div>
            </div>
            <div className="any">
              <div className="number">27</div>
              <div className="a">mint</div>
            </div>
            <div className="any">
              <div className="number">55</div>
              <div className="a">sec</div>
            </div>
          </div>
          <div className="dot-wrap">
            <div className="b-dot">
              <div className="dot"></div>
            </div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
        <div className="side-right">
          <img src={unsplash} alt="" className="unsplash" />
        </div>
      </div>
    </div>
  );
}
