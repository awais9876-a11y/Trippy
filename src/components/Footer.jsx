import "./Footer.css";
function Footer() {
  return (
    <>
      <div className="footer">
        <div className="top">
          <div>
            <h1>Trippy</h1>
            <p>Choose your favourite destination</p>
          </div>
          <div>
            <a href="/">
              <i className="fa-brands fa-square-facebook" />
            </a>
            <a href="/">
              <i className="fa-brands fa-linkedin" />
            </a>
            <a href="/">
              <i className="fa-brands fa-square-instagram" />
            </a>
            <a href="/">
              <i className="fa-brands fa-square-x-twitter" />
            </a>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="col">
          <h3>Project</h3>
          <a href="/">Change Log</a>
          <a href="/">status</a>
          <a href="/">license</a>
          <a href="/">All version</a>
        </div>
        <div className="col">
          <h3>Community</h3>
          <a href="/">GitHub</a>
          <a href="/">Issues</a>
          <a href="/">Project</a>
          <a href="/">Twitter</a>
        </div>
        <div className="col">
          <h3>Help</h3>
          <a href="/">Support</a>
          <a href="/">Trouble</a>
          <a href="/">Contact us</a>
        </div>
        <div className="col">
          <h3>Others</h3>
          <a href="/">Term of services</a>
          <a href="/">Privarcy Policy</a>
          <a href="/">license</a>
        </div>
      </div>
    </>
  );
}
export default Footer;
