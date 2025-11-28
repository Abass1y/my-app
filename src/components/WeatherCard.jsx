import React from "react";

function WeatherCard({ data }) {
  const { name, country, temp, description, icon } = data;
  return (
    <article className="card simple-card">
      <div className="card__top">
        <div>
          <p className="eyebrow">Current weather</p>
          <h2>{name}{country ? `, ${country}` : ""}</h2>
          <p className="description">{description}</p>
        </div>
        <div className="icon-emoji" aria-hidden="true">{icon}</div>
      </div>
      <div className="temp">
        <span className="temp__value">{temp}</span>
        <span className="temp__unit">°C</span>
      </div>
    </article>
  );
}

export default WeatherCard;
