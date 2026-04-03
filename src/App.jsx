import { useEffect, useRef, useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Moon from "./moon/Moon";
import Crew from "./crew/Crew";
import SolarSystem from "./solar/SolarSystem";
import NasaVideos from "./nasa/NasaVideos";
import Technology from "./launch/Technology";

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

function App() {
  const [value, setValue] = useState(0);

  const pendingDestinationScrollRef = useRef(false);

  const bgVideoUrl =
    "https://videos.pexels.com/video-files/1851190/1851190-uhd_2560_1440_25fps.mp4";
  const bgVideoARef = useRef(null);
  const bgVideoBRef = useRef(null);
  const bgActiveIndexRef = useRef(0);
  const bgSwitchTimeoutRef = useRef(null);
  const bgIntervalRef = useRef(null);
  const [bgActiveIndex, setBgActiveIndex] = useState(0);

  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  const handleExplore = () => {
    const target = document.getElementById("solar-system");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleOpenMoonDestination = () => {
    pendingDestinationScrollRef.current = true;
    setValue(1);
  };

  useEffect(() => {
    if (value !== 0) {
      window.clearInterval(bgIntervalRef.current);
      window.clearTimeout(bgSwitchTimeoutRef.current);
      bgIntervalRef.current = null;
      bgSwitchTimeoutRef.current = null;
      bgActiveIndexRef.current = 0;
      setBgActiveIndex(0);
      bgVideoARef.current?.pause?.();
      bgVideoBRef.current?.pause?.();
      return;
    }

    const a = bgVideoARef.current;
    const b = bgVideoBRef.current;
    if (!a || !b) return;

    const fadeMs = 650;
    const switchThresholdSeconds = 0.35;
    const checkEveryMs = 200;
    let isSwitching = false;

    const safePlay = async (el) => {
      try {
        await el.play();
      } catch {
      }
    };

    a.muted = true;
    b.muted = true;

    // Start from a clean state
    a.currentTime = 0;
    b.currentTime = 0;
    b.pause();
    bgActiveIndexRef.current = 0;
    setBgActiveIndex(0);
    void safePlay(a);

    const tick = () => {
      if (isSwitching) return;

      const active = bgActiveIndexRef.current === 0 ? a : b;
      const standby = bgActiveIndexRef.current === 0 ? b : a;

      const duration = active.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      if (duration - active.currentTime <= switchThresholdSeconds) {
        isSwitching = true;

        const doSwitch = () => {
          standby.currentTime = 0;
          void safePlay(standby);

          const nextIndex = bgActiveIndexRef.current === 0 ? 1 : 0;
          bgActiveIndexRef.current = nextIndex;
          setBgActiveIndex(nextIndex);

          window.clearTimeout(bgSwitchTimeoutRef.current);
          bgSwitchTimeoutRef.current = window.setTimeout(() => {
            active.pause();
            active.currentTime = 0;
            isSwitching = false;
          }, fadeMs + 80);
        };

        if (standby.readyState >= 2) {
          doSwitch();
        } else {
          const onCanPlay = () => doSwitch();
          standby.addEventListener("canplay", onCanPlay, { once: true });
          standby.load?.();
        }
      }
    };

    window.clearInterval(bgIntervalRef.current);
    bgIntervalRef.current = window.setInterval(tick, checkEveryMs);

    return () => {
      window.clearInterval(bgIntervalRef.current);
      window.clearTimeout(bgSwitchTimeoutRef.current);
      bgIntervalRef.current = null;
      bgSwitchTimeoutRef.current = null;
    };
  }, [value]);

  useEffect(() => {
    if (value !== 1) return;
    if (!pendingDestinationScrollRef.current) return;

    pendingDestinationScrollRef.current = false;
    const target = document.getElementById("destination");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [value]);

  return (
    <>
      <section id="center">
        <div className= "space">
          {value === 0 && (
            <div className="space-bgVideoWrap" aria-hidden="true">
              <video
                ref={bgVideoARef}
                className={`space-bgVideo ${bgActiveIndex === 0 ? "isActive" : ""}`}
                autoPlay
                muted
                playsInline
                preload="auto"
                tabIndex={-1}
              >
                <source src={bgVideoUrl} type="video/mp4" />
              </video>
              <video
                ref={bgVideoBRef}
                className={`space-bgVideo ${bgActiveIndex === 1 ? "isActive" : ""}`}
                autoPlay
                muted
                playsInline
                preload="auto"
                tabIndex={-1}
              >
                <source src={bgVideoUrl} type="video/mp4" />
              </video>
            </div>
          )}

          <div className="space-content">
            <div className="navbar">
              <img src={logo} alt="Space Logo" />
              <hr />
              <Tabs
                className="tabs"
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
                sx={{
                  "& .MuiTab-root": { color: "#fff", opacity: 1 },
                  "& .MuiTab-root.Mui-selected": { color: "#fff" },
                }}
              >
                <Tab className="tab" label="00 Home" {...a11yProps(0)} />
                <Tab className="tab" label="01 Destination" {...a11yProps(1)} />
                <Tab className="tab" label="02 Crew" {...a11yProps(2)} />
                <Tab className="tab" label="03 Technology" {...a11yProps(3)} />
              </Tabs>
            </div>

            {value === 0 && (
              <div className="main-components">
                <div className="text">
                  <h3>SO, YOU WANT TO TRAVEL TO</h3>
                  <h1>SPACE</h1>
                  <p>
                    Let’s face it; if you want to go to space, you might as well
                    genuinely go to outer space and not hover kind of on the edge
                    of it. Well sit back, and relax because we’ll give you a truly
                    out of this world experience!
                  </p>
                </div>
                <button type="button" className="explore" onClick={handleExplore}>
                  EXPLORE
                </button>
              </div>
            )}
            {value === 1 && (
              <div id="destination">
                <Moon />
              </div>
            )}

            {value === 2 && (
              <div id="crew">
                <Crew />
              </div>
            )}
            {value === 3 && (
              <div id="technology">
                <Technology />
              </div>
            )}
          </div>
        </div>
      </section>
      <SolarSystem onMoonClick={handleOpenMoonDestination} />
      <NasaVideos />
      
    </>
  );
}

export default App;
