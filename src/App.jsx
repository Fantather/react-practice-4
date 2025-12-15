import React, { Component } from "react";
import Header from "./components/Header";
import EmotionButton from "./components/EmotionButton";
import EmotionList from "./components/EmotionList";
import Footer from "./components/Footer";
import "./App.css";
 
const EMOTIONS = [
  { name: "Joy", color: "#FFD700" },
  { name: "Sadness", color: "#1E90FF" },
  { name: "Anger", color: "#FF4500" },
  { name: "Calmness", color: "#32CD32" },
  { name: "Surprise", color: "#8A2BE2" },
];
 
class App extends Component {
  constructor(props) {
    super(props);
    const savedEmotions = JSON.parse(localStorage.getItem("emotions")) || [];
    this.state = {
      currentEmotion: null,
      emotions: savedEmotions,
    };
  }
 
  handleEmotionSelect = (emotion) => {
    this.setState((prevState) => {
      const newEntry = {
        name: emotion.name,
        color: emotion.color,
        date: new Date().toLocaleString(),
      };
      const updatedEmotions = [...prevState.emotions, newEntry];
      localStorage.setItem("emotions", JSON.stringify(updatedEmotions));
      return {
        currentEmotion: emotion,
        emotions: updatedEmotions,
      };
    });
  };

  deleteListItemByIndex = (selectedIndex) =>
  {
    this.setState((prevState) => {
      const updatedEmotions = prevState.emotions.filter((item, index) => index !== selectedIndex);
      localStorage.setItem("emotions", JSON.stringify(updatedEmotions));
      return {
        emotions: updatedEmotions,
      };
    });
  }
 
  render() {
    const { currentEmotion, emotions } = this.state;
 
    const appStyle = {
      backgroundColor: currentEmotion ? currentEmotion.color : "#f0f0f0",
    };
 
    return (
      <div className="app-container" style={appStyle}>
        <Header title="Emotional diary" />
 
        <div className="content">
          <div className="emotion-buttons">
            {EMOTIONS.map((emotion) => (
              <EmotionButton
                key={emotion.name}
                emotion={emotion}
                onSelect={this.handleEmotionSelect}
              />
            ))}
          </div>
 
          <div className="emotion-list-container">
            <EmotionList emotions={emotions} deleteItem = {this.deleteListItemByIndex}/>
          </div>
        </div>
 
        <Footer emotions={emotions} />
      </div>
    );
  }
}
 
export default App;