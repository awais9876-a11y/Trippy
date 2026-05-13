import "./ContactInfo.css";
function ContactInfo() {
  return (
    <>
      <div className="form">
        <h1>Send Message to us</h1>
        <form>
          <input placeholder="Name"></input>
          <input placeholder="Email"></input>
          <input placeholder="Subject"></input>
          <input placeholder="Message"></input>
          <button >Send Message</button>
        </form>
      </div>
    </>
  );
}

export default ContactInfo;
