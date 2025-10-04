import React from "react";

class Card extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <div>
        <h3 className={this.props.el.isDone ? "jihen" : ""}>
          {this.props.el.texta}
        </h3>
        <button onClick={() => this.props.removetask(this.props.el.id)}>
          remove
        </button>
        <button onClick={() => this.props.donetask(this.props.el.id)}>
          done
        </button>
      </div>
    );
  }
}
export default Card;
