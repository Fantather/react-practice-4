import React, { Component } from "react";
import EmotionListItem from "./EmotionListItem";
import "../App.css";
 
class EmotionList extends Component {
  render() {
    if (this.props.emotions.length === 0) {
      return <p>You haven't selected any emotions yet.</p>;
    }
 
    return (
      <div>
        <h2 className="emotion-list-title">Your emotion diary:</h2>
        <ul className="emotion-list">
          {this.props.emotions.map((item, index) => (
            <EmotionListItem key={index} emotion={item} deleteItem={() => {this.props.deleteItem(index)}}/>
          ))}
        </ul>
      </div>
    );
  }
}
 
export default EmotionList;


 