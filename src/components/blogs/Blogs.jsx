import "./blogs.css";

export default function Blogs() {
  return (
    <div>
      <div className="blogstitle">Read our many blogs</div>

      <div className="box-container">
        <div className="boxx-1">
          <div className="box1">
            <div className="loremtitle">Learn about this week's top author</div>
            <div className="loremtext">
              Jump start your book reading by quickly check through the br
              popular book categories...
            </div>
          </div>
          <div className="box3">
            <button>reade more</button>
          </div>
        </div>
        <div className="boxx-1">
          <div className="box2"></div>
          <div className="box4"></div>
        </div>
      </div>
    </div>
  );
}
