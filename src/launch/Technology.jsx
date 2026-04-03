import { useCallback, useMemo, useState } from "react";
import "./Technology.css";

import capsule from "../assets/capsule.png";
import spaceport from "../assets/spaceport.png";
import vehicle from "../assets/vehicle.png";

export default function Technology() {
    const technology = useMemo(
        () => [
            {
                number: "1",
                key: "vehicle",
                role: "THE TERMINOLOGY…",
                name: "LAUNCH VEHICLE",
                bio:
                    "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
                image: vehicle,
            },
            {
                number: "2",
                key: "spaceport",
                role: "THE TERMINOLOGY…",
                name: "SPACEPORT",
                bio:
                    "A spaceport or cosmodrome is a site for launching spacecraft. Our spaceport is equipped with the latest technology to support space missions.",
                image: spaceport,
            },
            {
                number: "3",
                key: "capsule",
                role: "THE TERMINOLOGY…",
                name: "SPACE CAPSULE",
                bio:
                    "A space capsule is a crewed spacecraft designed to carry astronauts to and from space. Our capsule is equipped with the latest technology to support space missions.",
                image: capsule,
            },
        ],
        []
    );

    const [activeIndex, setActiveIndex] = useState(0);
    const activeMember = technology[activeIndex] ?? technology[0];

    const goTo = useCallback(
        (nextIndex) => {
            const normalized = ((nextIndex % technology.length) + technology.length) % technology.length;
            setActiveIndex(normalized);
        },
        [technology.length]
    );

    const onDotsKeyDown = (e) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(activeIndex - 1);
        }
        if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(activeIndex + 1);
        }
        if (e.key === "Home") {
            e.preventDefault();
            goTo(0);
        }
        if (e.key === "End") {
            e.preventDefault();
            goTo(technology.length - 1);
        }
    };

    return (
        <section className="crew" aria-label="Crew">
            <div className="crew-wrapper">
                <h3 className="crew-title">03 SPACE LAUNCH 101</h3>

                <div className="crew-grid">
                    <div className="crew-copy">
                        <div className="crew-role" aria-label="Role">
                            {activeMember.role}
                        </div>
                        <h1 className="crew-name">{activeMember.name}</h1>
                        <p className="crew-bio">{activeMember.bio}</p>

                        <div
                            className="tech-dots"
                            role="tablist"
                            aria-label="Select technology"
                            onKeyDown={onDotsKeyDown}
                        >
                            {technology.map((member, index) => {
                                const isActive = index === activeIndex;
                                return (
                                    <button
                                        key={member.key}
                                        type="button"
                                        className={isActive ? "tech-dot isActive" : "tech-dot"}
                                        onClick={() => goTo(index)}
                                        role="tab"
                                        aria-selected={isActive}
                                        aria-label={`Show ${member.name}`}
                                    >
                                        <span>{member.number}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="crew-media" aria-label="Crew portrait">
                        <img className="crew-image" src={activeMember.image} alt={activeMember.name} />
                    </div>
                </div>
            </div>
        </section>
    );
}
