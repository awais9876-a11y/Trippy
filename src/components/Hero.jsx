import "./Hero.css";
function Hero(props) {
  return (
    <>
      <div className={props.cName}>
        <img alt="HeroImg" src={props.heroImg} />
        <div className="heroText">
          <h1>{props.title}</h1>
          <p>{props.text}</p>
          <a href={props.URL} className={props.btnClass}>
            {props.btnText}
          </a>
        </div>
      </div>
    </>
  );
}

export default Hero;
