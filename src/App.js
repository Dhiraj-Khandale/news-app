import "./App.css";
import React, { useState } from "react";
import NavBar from "./Components/NavBar";
import News from "./Components/News";
import LoadingBar from "react-top-loading-bar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  const pageSize = 15;
  const apikey = process.env.REACT_APP_NEWS_API;

  const [progress, setProgress] = useState(0);

  return (
    // <Router>
    <Router basename="/news-app">
      <NavBar />

      <LoadingBar
        height={3}
        color="#f11946"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <News
              apikey={apikey}
              key="general"
              pageSize={pageSize}
              country="us"
              category="general"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/business"
          element={
            <News
              apikey={apikey}
              key="business"
              pageSize={pageSize}
              country="us"
              category="business"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/entertainment"
          element={
            <News
              apikey={apikey}
              key="entertainment"
              pageSize={pageSize}
              country="us"
              category="entertainment"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/general"
          element={
            <News
              apikey={apikey}
              key="general2"
              pageSize={pageSize}
              country="us"
              category="general"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/health"
          element={
            <News
              apikey={apikey}
              key="health"
              pageSize={pageSize}
              country="us"
              category="health"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/science"
          element={
            <News
              apikey={apikey}
              key="science"
              pageSize={pageSize}
              country="us"
              category="science"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/sports"
          element={
            <News
              apikey={apikey}
              key="sports"
              pageSize={pageSize}
              country="us"
              category="sports"
              setProgress={setProgress}
            />
          }
        />

        <Route
          path="/technology"
          element={
            <News
              apikey={apikey}
              key="technology"
              pageSize={pageSize}
              country="us"
              category="technology"
              setProgress={setProgress}
            />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;