import { useState } from "react";
import "./Moon.css";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import moon from "../assets/moon.png";
import mars from "../assets/mars.png";
import europa from "../assets/europa.png";
import titan from "../assets/titan.png";


function planetTabs(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function Moon() {
  const [value, setValue] = useState(0);

  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  const destinations = [
    {
      key: "moon",
      label: "Moon",
      title: "MOON",
      image: moon,
      description:
        "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
      distanceLabel: "384,400 KM",
      travelTimeLabel: "3 DAYS",
    },
    {
      key: "mars",
      label: "Mars",
      title: "MARS",
      image: mars,
      description:
        "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
      distanceLabel: "225 MIL. KM",
      travelTimeLabel: "9 MONTHS",
    },
    {
      key: "europa",
      label: "Europa",
      title: "EUROPA",
      image: europa,
      description:
        "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
      distanceLabel: "628 MIL. KM",
      travelTimeLabel: "3 YEARS",
    },
    {
      key: "titan",
      label: "Titan",
      title: "TITAN",
      image: titan,
      description:
        "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
      distanceLabel: "1.6 BIL. KM",
      travelTimeLabel: "7 YEARS",
    },
  ];

  const activeDestination = destinations[value] ?? destinations[0];

  return (
    <div className="container-moon">
      <h3 className="name">01 PICK YOUR DESTINATION</h3>
      <div className="main-part">
        <div className="left-side-block">
          <img
            src={activeDestination.image}
            alt={activeDestination.title}
            className="moon-image"
          />
        </div>
        <div className="right-side-block">
          <Tabs
              className="tabs-planet"
              value={value}
              sx={{
                "& .MuiTab-root": { color: "#fff", opacity: 1 },
                "& .MuiTab-root.Mui-selected": { color: "#fff" },
              }}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              {destinations.map((d, index) => (
                <Tab key={d.key} className="tab" label={d.label} {...planetTabs(index)} />
              ))}
            </Tabs>
          <h1>{activeDestination.title}</h1>
          <p>{activeDestination.description}</p>
          <hr />
          <div className="info-block">
            <div className="distance">
              <div className="info-h3">AVG. DISTANCE</div>
              <div className="h2">{activeDestination.distanceLabel}</div>
            </div>
            <div className="travel-time">
              <div className="info-h3">EST. TRAVEL TIME</div>
              <div className="h2">{activeDestination.travelTimeLabel}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
