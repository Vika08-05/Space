import { useCallback, useMemo, useState } from "react";
import "./Crew.css";

import douglas from "../assets/douglas.png";
import mark from "../assets/mark.png";
import victor from "../assets/victor.png";
import anoushen from "../assets/anoushen.png";

export default function Crew() {
	const crew = useMemo(
		() => [
			{
				key: "douglas",
				role: "Commander",
				name: "Douglas Hurley",
				bio:
					"Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
				image: douglas,
			},
			{
				key: "mark",
				role: "Mission Specialist",
				name: "Mark Shuttleworth",
				bio:
					"Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
				image: mark,
			},
			{
				key: "victor",
				role: "Pilot",
				name: "Victor Glover",
				bio:
					"Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer. ",
				image: victor,
			},
			{
				key: "anoushen",
				role: "Flight Engineer",
				name: "Anousheh Ansari",
				bio:
					"Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space. ",
				image: anoushen,
			},
		],
		[]
	);

	const [activeIndex, setActiveIndex] = useState(0);
	const activeMember = crew[activeIndex] ?? crew[0];

	const goTo = useCallback(
		(nextIndex) => {
			const normalized = ((nextIndex % crew.length) + crew.length) % crew.length;
			setActiveIndex(normalized);
		},
		[crew.length]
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
			goTo(crew.length - 1);
		}
	};

	return (
		<section className="crew" aria-label="Crew">
			<div className="crew-wrapper">
				<h3 className="crew-title">02 MEET YOUR CREW</h3>

				<div className="crew-grid">
					<div className="crew-copy">
						<div className="crew-role" aria-label="Role">
							{activeMember.role}
						</div>
						<h1 className="crew-name">{activeMember.name}</h1>
						<p className="crew-bio">{activeMember.bio}</p>

						<div
							className="crew-dots"
							role="tablist"
							aria-label="Select crew member"
							onKeyDown={onDotsKeyDown}
						>
							{crew.map((member, index) => {
								const isActive = index === activeIndex;
								return (
									<button
										key={member.key}
										type="button"
										className={isActive ? "crew-dot isActive" : "crew-dot"}
										onClick={() => goTo(index)}
										role="tab"
										aria-selected={isActive}
										aria-label={`Show ${member.name}`}
									/>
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
