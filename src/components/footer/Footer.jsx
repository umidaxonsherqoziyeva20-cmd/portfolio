import "./footer.css";
import logo from "../../assets/portfolio-img/sample logo.svg";

import manwoman from "../../assets/portfolio-img/manwoman.svg";
import girls from "../../assets/portfolio-img/girls.svg";
export default function Footer() {
  return (
    <div>
      <div className="footer-container">
       <div className="ft-container">
         <div className="column1">
          <img src={logo} alt="" className="logo" />
          <div className="coltext">
            Nostrud exercitation ullamco laboris nisi <br /> ut aliquip ex ea
            commodo consequat.
          </div>
          <div className="col-box">
            <i class="fa-brands fa-facebook-f"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-linkedin-in"></i>
            <i class="fa-brands fa-twitter"></i>
          </div>
        </div>
        <div className="column2">
          <div className="company">Company</div>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>books</li>
            <li>ebooks</li>
            <li>new release</li>
            <li>contact us</li>
            <li>blog</li>
          </ul>
        </div>

        <div className="column3">
          <div className="company">Latest news</div>
          <div className="colldf">
            <img src={manwoman} alt="" className="manwoman" />
            <div className="coll">
              <div className="srl">Nostrud exercitation</div>
              <div className="sm">
                Nostrud exercitation ullamco laboris nisi ut <br />
                aliquip ex ea commodo consequat.
              </div>
              <div className="date">15 April 2022</div>
            </div>
          </div>
          <div className="colldf">
            <img src={girls} alt="" className="girls" />
            <div className="coll">
              <div className="srl">Nostrud exercitation</div>
              <div className="sm">
                Nostrud exercitation ullamco laboris nisi ut <br />
                aliquip ex ea commodo consequat.
              </div>
              <div className="date">15 April 2022</div>
            </div>
          </div>
        </div>
       </div>

        <div className="coldf">
          <div className="abc"> © 2022 Arihant. All Rights Reserved.</div>
          <div className="endcol"><span>Privacy</span> | Terms of Service</div>
        </div>
      </div>
    </div>
  );
}
