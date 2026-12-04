import React, { useState, useEffect, useReducer } from "react"
import Slide from "./components/Slide/Slide"
import Disclaimer from "./components/Disclaimer/Disclaimer"
import nytSnapshot from "./data/nytSnapshot.json"
import "./App.scss"

// Flip to true once the Open Library edition is actually deployed.
// While false, the Open Library links show "coming soon" instead of 404ing.
const OPEN_LIBRARY_READY = false
// TODO: set this to the deployed Open Library project URL before flipping READY on.
const OPEN_LIBRARY_URL = "https://mercury80hg.github.io/Open-Library-Best-Sellers-List/"

// The NYT Books API was retired, so the list is no longer fetched live.
// This app now reads a preserved snapshot captured while the API was still active.
const snapshotResults = nytSnapshot.results
const snapshotDate = snapshotResults.published_date // e.g. "2026-12-13"
const hardcoverFiction = snapshotResults.lists.find(
	(list) => list.list_name_encoded === "hardcover-fiction"
)

function App() {
	const [bookData, setBookData] = useState([])
	const [loading, setLoading] = useState(true)
	const [showDisclaimer, setShowDisclaimer] = useState(true)

	//lifecycle for loading the preserved NYT snapshot (formerly a live API fetch)
	useEffect(() => {
		setBookData([...hardcoverFiction.books].reverse())
		setLoading(false)
	}, [])

	//lifecycle of keystrokes
	useEffect(() => {
		window.addEventListener(
			"keydown",
			(ev) => {
				if(ev.key === "ArrowRight") {
					handleNext()
				} else if (ev.key === "ArrowLeft") {
					handlePrev()
				}
			})
	}, [])


	//renaming of API data for integration into carousel
	let slides = bookData

	//first slides index: actually ends up being opposite since data needed to be reversed
	const initialState = {
		slideIndex: slides.length - 1,
	}

	//reducer for the slides and slide movement logic
	const slidesReducer = (state, event) => {
		if (event.type === "PREV") {
			return {
				...state,
				slideIndex:
					state.slideIndex === -1 ? -1 : (state.slideIndex + 1) % slides.length,
			}
		}
		if (event.type === "NEXT") {
			return {
				...state,
				slideIndex:
					state.slideIndex === 0 - slides.length ? -1 : state.slideIndex - 1,
			}
		}
	}

	// state for moving the slides forward or back
	const [state, dispatch] = useReducer(slidesReducer, initialState)

	//function for state change of slide movement named in order to be reused
	const handleNext = () => dispatch({ type: "NEXT" })
	const handlePrev = () => dispatch({ type: "PREV" })

	//not a real slide, exists on the background simulating a first slide on desktop view
	const headerSlide = (
		<div className="headerSlide">
			<h1>New York Times</h1>
			<h3>Best Sellers List</h3>
		</div>
	)

	return (
		<div>
			{showDisclaimer && (
				<Disclaimer
					snapshotDate={snapshotDate}
					openLibraryUrl={OPEN_LIBRARY_URL}
					openLibraryReady={OPEN_LIBRARY_READY}
					onStay={() => setShowDisclaimer(false)}
				/>
			)}

			{loading ? (
				<h1>Loading...</h1>
			) : (
				<>
					{/* persistent link out to the new Open Library edition */}
					{OPEN_LIBRARY_READY ? (
						<a
							className="openLibraryLink"
							href={OPEN_LIBRARY_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							Open Library edition →
						</a>
					) : (
						<span className="openLibraryLink comingSoon">
							Open Library edition · coming soon
						</span>
					)}

					<div className="slides">
						{state.slideIndex === -1 ? headerSlide : (
							<button onClick={handlePrev} aria-label="Previous book">
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M15 5l-7 7 7 7" />
								</svg>
							</button>
						)}

						{[...slides].map((slide, i) => {
							let offset = slides.length + (state.slideIndex - i)
							return <Slide slide={slide} offset={offset} key={i} />
						})}

						<button
							onClick={handleNext}
							aria-label={
								state.slideIndex === 0 - slides.length
									? "Back to start"
									: "Next book"
							}
						>
							{state.slideIndex === 0 - slides.length ? (
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M20 12a8 8 0 1 1-2.3-5.6" />
									<path d="M20 3.5V7h-3.5" />
								</svg>
							) : (
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M9 5l7 7-7 7" />
								</svg>
							)}
						</button>
					</div>
				</>
			)}
		</div>
	)
}

export default App
