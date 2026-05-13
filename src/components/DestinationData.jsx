import { Component } from "react";

class DestinationData extends Component {
  render() {
    return (
      <>
        {" "}
        <div className={this.props.className}>
          <div className="des_text">
            <h2>{this.props.heading}</h2>
            <p>{this.props.text}</p>
          </div>
          <div className="image">
            <img alt="batangas" src={this.props.img1} />
            <img alt="batangaos" src={this.props.img2} />
          </div>
        </div>
      </>
    );
  }
}

export default DestinationData;
