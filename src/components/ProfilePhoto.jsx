import React from "react";

function ProfilePhoto() {
  return (
    <div className="hero-visual">
      <div className="photo-frame">
        <img
          className="profile-photo"
          src=""
          alt="個人形象照範例"
        />
        <div className="photo-caption">
          <span> 0.0！</span>
          <span aria-hidden="true">✳</span>
        </div>
      </div>
      <div className="floating-note">
        <span className="floating-note-icon" aria-hidden="true">
          ✦
        </span>
        <span>
          <strong>Keep learning</strong>
          <small>and stay curious.</small>
        </span>
      </div>
      <span className="decorative-star" aria-hidden="true">
        ✳
      </span>
    </div>
  );
}

export default ProfilePhoto;
