import React, { Component } from "react";
import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "collins olucho",
        bio: "A passionate developer with expertise in React and modern web technologies. I love creating user-friendly applications and solving complex problems through clean, efficient code.",
        imgSrc: "https://via.placeholder.com/150/4F46E5/FFFFFF?text=CO",
        profession: "Full Stack Developer",
      },
      shows: false,
      timeSinceMount: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          {/* Timer Section */}
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Time Since Mount
            </h2>
            <div className="text-4xl font-mono text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
              {this.formatTime(timeSinceMount)}
            </div>
          </div>

          {/* Toggle Button */}
          <div className="text-center mb-8">
            <button
              onClick={this.toggleShow}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg"
            >
              {shows ? "Hide Profile" : "Show Profile"}
            </button>
          </div>

          {/* Person Profile */}
          {shows && (
            <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="text-center mb-6">
                  <img
                    src={person.imgSrc}
                    alt={person.fullName}
                    className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-200 dark:border-blue-700"
                  />
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {person.fullName}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    {person.profession}
                  </p>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                  {person.bio}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}
