import "./Trips.css";
import TripData from "./TripData";

function Trips() {
  return (
    <div className="trip">
      <h1 className="heading">Recent Trips</h1>
      <p className="trip_text">
        You can discover unique destination using Google Map..
      </p>
      <div className="tripCard">
        <TripData
          img="https://images.unsplash.com/photo-1580496297468-1e05179cfd81?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hbGF5c2lhfGVufDB8fDB8fHww"
          heading="Trip in Malaysia.."
          data="Malaysia is a Southeast Asian country occupying parts of the Malay Peninsula and the island of Borneo. It is known for its beaches, rainforests and mix of Malay, Chinese, Indian and European cultural influences."
        ></TripData>

        <TripData
          img="https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          heading="Trip in Indonesia.."
          data="Indonesia, officially the Republic of Indonesia, is a country in Southeast Asia and Oceania between the Indian and Pacific oceans. It consists of over 17,000 islands, including Sumatra, Java, Sulawesi, and parts of Borneo and New Guinea."
        ></TripData>

        <TripData
          img="https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          heading="Trip in France..."
          data="France, in Western Europe, encompasses medieval cities, alpine villages and Mediterranean beaches. Paris, its capital, is famed for its fashion houses, classical art museums including the Louvre and monuments like the Eiffel Tower."
        ></TripData>
      </div>
    </div>
  );
}

export default Trips;
