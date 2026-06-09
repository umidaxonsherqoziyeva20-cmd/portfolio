import "./subscribe.css"

export default function Subscribe() {
  return (
    <div>
      <div className="subscribe">
        <div className="lefts">
          <div className="headtitle">
            Subscribe to <br />
            our newsletter
          </div>
        </div>
        <div className="rights">
          <div className="lorems">
            Sed eu feugiat amet, libero ipsum enim pharetra hac dolor <br /> sit
            amet, consectetur. Elit adipiscing enim pharetra hac.
          </div>
          <div className="email-wrap">
            <input type="text" placeholder="Enter your email addresss here" />
            <div className="icon-send">
              <div className="send">send</div>

            </div>
          </div>
          <div className="hrline"></div>
        </div>
      </div>
    </div>
  )
}
