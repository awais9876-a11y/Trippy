import "./Destination.css";
import DestinationData from "./DestinationData";
function Destination() {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you an opportunity to see a lot , within a time frame...</p>

      <DestinationData
        className="first_des"
        heading="Taal Volcano, Batangas"
        text="One of the most iconic views in Luzon, Mt. Taal boasts a volcano
              inside a lake inside an island. If you fancy a closer look, the
              hike up to the crater is a mere 45 minutes, and is easy enough for
              beginners. Guides will assist you most of the way, and you'll see
              the peculiar environment found on an active volcano, including
              volcanic rocks and steam vents. The hike can be dusty and hot, so
              plan for an early morning trip, and then unwind with some bulalo
              before heading back home!"
        img1="https://images.unsplash.com/photo-1653481861929-ce428fd6a340?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        img2="https://images.unsplash.com/photo-1760982228709-49e8d18dd284?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />

      <DestinationData
        className="first_des_reverse"
        heading="Mt.Daguldul , Batangas"
        text="If you're looking for a hike that's a little more challenging but still good for a beginner mountaineer, check out Mt. Daguldul in San Juan, Batangas. You'll start your hike from the beach and pass through tropical forest, different rock formations, and small streams. There's a small store halfway up the trail where you can take a break and drink buko juice, and though the summit itself may not have the best view, the breeze is fantastic. Once you've made it back down, head straight to the beach for a refreshing, well-deserved swim."
        img1="https://images.unsplash.com/photo-1671772555442-cc9813ce8c76?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        img2="https://images.unsplash.com/photo-1580843347857-243947dfad70?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
    </div>
  );
}

export default Destination;
