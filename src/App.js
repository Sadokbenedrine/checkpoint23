import React from "react";
import "./App.css";
import Card from "./compont/card";

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      task: [
        { texta: "na9ra", isDone: false, id: Math.random() },
        { texta: "kkkkk", isDone: false, id: Math.random() },
        { texta: "kljhgf", isDone: false, id: Math.random() },
      ],
      textP: "",
    };
  }
  addtask = () =>
    this.state.textP !== "" &&
    this.setState({
      task: [
        ...this.state.task,
        {
          texta: this.state.textP,
          isDone: false,
          id: Math.random(),
        },
      ],
      textP: "",
    });
  donetask = (a) =>
    this.setState({
      task: this.state.task.map((el) =>
        el.id === a ? { ...el, isDone: !el.isDone } : el
      ),
    });
  removetask = (a) =>
    this.setState({ task: this.state.task.filter((el) => el.id !== a) });

  render() {
    return (
      <div>
        <h1>TODO LIST</h1>

        {this.state.task.length === 0 ? (
          <h2>NO taskS</h2>
        ) : (
          <div>
            {this.state.task.map((el, i, t) => (
              <Card
                key={el.id}
                el={el}
                donetask={this.donetask}
                removetask={this.removetask}
              ></Card>
            ))}
          </div>
        )}

        <input
          onChange={(e) => this.setState({ textP: e.target.value })}
          value={this.state.textP}
        ></input>
        <button onClick={this.addtask}>add</button>
      </div>
    );
  }
}

export default App;
