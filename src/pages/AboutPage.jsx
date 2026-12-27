import React from "react";
import ProfilePhoto from "../components/ProfilePhoto.jsx";

function AboutPage() {
  return (
    <section className="about-page section-wrap">
      <div className="about-page-copy">
        <div className="section-kicker">
          <span>01</span> A LITTLE ABOUT ME
        </div>
        <h1>
          關於我<span className="heading-period">.</span>
        </h1>
        <p className="about-intro">
          我覺得，寫程式就像學一種新的語言——
          <br className="desktop-break" />
          多練習，總會慢慢找到自己的節奏。
        </p>
        <div className="about-details">
          <p>
            哈囉我是栩安，一位正在學習程式設計的初學者。
            我對於邏輯思考、以及解題有興趣。
            在學習的過程中，把自己的過程記錄下來，見證自己的成長。
          </p>
          <div className="interest-list" aria-label="正在學習的技術">
            <span>迴圈</span>
            <span>vector</span>
            <span>APCS</span>
            <span>解題練習</span>
            <span>持續探索中</span>
          </div>
        </div>
      </div>
      <ProfilePhoto />
    </section>
  );
}

export default AboutPage;
