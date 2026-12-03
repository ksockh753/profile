import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  return (
    <div className="profile">
      <h2>나의 프로필</h2>
      <p>이름 : mbc</p>
      <p>위치 : 화곡역</p>
      <button>자세히보기</button>
    </div>
  );
}

export default App;
