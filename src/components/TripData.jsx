import "./Trips.css";

function TripData(props) {
  return (
    <>
      <div className="t_card">
        <div className="t_img">
          <img src={props.img} alt="image" />
        </div>
        <h3> {props.heading}</h3>
        <p>{props.data}</p>
      </div>
    </>
  );
}

export default TripData;
