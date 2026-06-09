import "./newBooks.css";
import book2 from "../../assets/portfolio-img/book2.svg";
import book3 from "../../assets/portfolio-img/book3.svg";
import book4 from "../../assets/portfolio-img/book4.svg";

export default function NewBooks() {
  return (
    <div>
      <div className="top-side">
        <div className="itemtitle">Some quality items</div>
        <div className="itemDf">
          <div className="hrule"></div>
          <div className="itemheading">New Release Books</div>
          <div className="hrule"></div>
        </div>
      </div>
      <div className="middle-side">
        <div className="colum">
          <div className="book-wrap">
            <img src={book2} alt="" className="book2"/>
          </div>
          <div className="srlv">Simple way of piece life</div>
          <div className="smallsrlv">Armor Ramsey</div>
          <div className="price">$ 40.00</div>
        </div>
         <div className="colum">
          <div className="book-wrap">
            <img src={book2} alt="" className="book2"/>
          </div>
          <div className="srlv">Great travel at desert</div>
          <div className="smallsrlv">Sanchit Howdy</div>
          <div className="price">$ 38.00</div>
        </div>
         <div className="colum">
          <div className="book-wrap">
            <img src={book3} alt="" className="book3"/>
          </div>
          <div className="srlv">The lady beauty Scarlett</div>
          <div className="smallsrlv">Arthur Doyle</div>
          <div className="price">$ 45.00</div>
        </div>
         <div className="colum">
          <div className="book-wrap">
            <img src={book4} alt="" className="book4"/>
          </div>
          <div className="srlv">Once upon a time</div>
          <div className="smallsrlv">Klien Marry</div>
          <div className="price">$ 35.00</div>
        </div>
      </div>
        <div className="linee"></div>
        <div className="df">
        <div className="opacity">kokkko</div>
          <div className="dot-wrap">
            <div className="b-dot">
              <div className="dot"></div>
            </div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <div className="end">View all products</div>
        </div>
    </div>
  );
}
