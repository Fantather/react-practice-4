import React, { Component } from "react";
import "../App.css";
 
class EmotionListItem extends Component {

  render() {
    const { name, date, color } = this.props.emotion;
    return (
      <li className="emotion-list-item" onClick={this.props.deleteItem} style={{ backgroundColor: color }}>
        {date} - {name}
        <button type="button" className="emotion-button action-button" style={{ backgroundColor: color}}>Редактировать</button>
      </li>
    );
  }
}
 
export default EmotionListItem;