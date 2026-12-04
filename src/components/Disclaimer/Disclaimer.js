import React, { useState, useEffect, useRef } from "react"
import aebLogo from "./aeb-logo.png"
import "./Disclaimer.scss"

// Format an ISO date string like "2026-12-13" into "December 13, 2026"
function formatDate(iso) {
	if (!iso) return ""
	const [year, month, day] = iso.split("-").map(Number)
	const date = new Date(year, month - 1, day)
	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	})
}

const CHAR_DELAY = 30 // ms between characters while typing
const SPIN_MS = 1150 // length of the newsreel spin-in before typing begins

// Masthead copy — tweak these freely.
// The emblem sits inline between the two title words (like "The Daily [crest] Mail").
const TITLE_LEFT = "Bestseller"
const TITLE_RIGHT = "Gazette"
const SLOGAN = "“All the Books That Were Fit to List”"
const KICKER = "EXTRA! EXTRA!"
const HEADLINE = "TIMES RETIRES ITS BOOKS API"
const SUBHEAD = "A beloved data source sunsets after years of faithful service"

function Disclaimer({ snapshotDate, openLibraryUrl, openLibraryReady, onStay }) {
	// typed[0] = first paragraph text so far, typed[1] = second paragraph text so far
	const [typed, setTyped] = useState(["", ""])
	const [activePara, setActivePara] = useState(0)
	const [typingDone, setTypingDone] = useState(false)
	const [buttonsShown, setButtonsShown] = useState(0)
	const skipRef = useRef(false)

	useEffect(() => {
		// Each segment is typed in order; `para` says which paragraph it lands in,
		// `readPause` is how long to hold after it so there's time to read.
		const segments = [
			{
				para: 0,
				text: "The New York Times retired its Books API on January 4, 2027",
				readPause: 1400,
			},
			{ para: 0, text: ", so this list can no longer update live.", readPause: 800 },
			{
				para: 1,
				text: `What you see here is a preserved snapshot of the NYT Hardcover Fiction Best Sellers list from ${formatDate(
					snapshotDate
				)} — kept as a viewable time capsule.`,
				readPause: 400,
			},
		]

		const fullText = [
			segments.filter((s) => s.para === 0).map((s) => s.text).join(""),
			segments.filter((s) => s.para === 1).map((s) => s.text).join(""),
		]

		let cancelled = false
		const timers = []
		const wait = (ms) =>
			new Promise((resolve) => timers.push(setTimeout(resolve, ms)))

		async function run() {
			// Let the newspaper finish spinning in before the presses start.
			await wait(skipRef.current ? 0 : SPIN_MS)

			const built = ["", ""]
			for (const seg of segments) {
				if (cancelled) return
				if (skipRef.current) break
				setActivePara(seg.para)
				for (let i = 0; i < seg.text.length; i++) {
					if (cancelled) return
					if (skipRef.current) break
					built[seg.para] += seg.text[i]
					setTyped([built[0], built[1]])
					await wait(CHAR_DELAY)
				}
				if (skipRef.current) break
				await wait(seg.readPause)
			}
			if (cancelled) return

			setTyped(fullText)
			setActivePara(1)
			setTypingDone(true)

			const quick = skipRef.current
			await wait(quick ? 0 : 350)
			if (cancelled) return
			setButtonsShown(1)
			await wait(quick ? 140 : 550)
			if (cancelled) return
			setButtonsShown(2)
		}

		run()

		return () => {
			cancelled = true
			timers.forEach(clearTimeout)
		}
	}, [snapshotDate])

	const skip = () => {
		skipRef.current = true
	}

	return (
		<div className="disclaimerOverlay" role="dialog" aria-modal="true" onClick={skip}>
			<div className="newspaper">
				{/* ---------- Masthead ---------- */}
				<header className="masthead">
					<div className="earBox earLeft">
						<span className="earBig">LATE</span>
						<span className="earLabel">CITY EDITION</span>
					</div>
					<h1 className="paperName">
						<span className="titleWord">{TITLE_LEFT}</span>
						<img className="inlineLogo" src={aebLogo} alt="AEB" />
						<span className="titleWord">{TITLE_RIGHT}</span>
					</h1>
					<div className="earBox earRight">
						<span className="earLabel">PRICE</span>
						<span className="earBig">TWO CENTS</span>
					</div>
					<p className="slogan">{SLOGAN}</p>
				</header>

				{/* ---------- Folio / dateline bar ---------- */}
				<div className="folio">
					<span>VOL. I · No. 1</span>
					<span>NEW YORK · {formatDate(snapshotDate)}</span>
					<span>WEATHER: FAIR &amp; BOOKISH</span>
				</div>

				{/* ---------- Headline block ---------- */}
				<p className="kicker">{KICKER}</p>
				<h2 className="headline">{HEADLINE}</h2>
				<p className="subhead">{SUBHEAD}</p>

				<div className="headlineRule" />

				{/* ---------- Article body (typed), two newspaper columns ---------- */}
				<div className="article">
					<div className="col">
						<p className="dropcap">
							{typed[0]}
							{!typingDone && activePara === 0 && <span className="typeCursor" />}
						</p>
					</div>
					<div className="col">
						<p>
							{typed[1]}
							{!typingDone && activePara === 1 && <span className="typeCursor" />}
						</p>
					</div>
				</div>

				{/* ---------- Actions ---------- */}
				<div className="disclaimerActions">
					<button
						className={`primary ${buttonsShown >= 1 ? "shown" : ""}`}
						onClick={onStay}
					>
						Continue to the original preservation NYT Bestsellers List
					</button>
					{openLibraryReady ? (
						<a
							className={`secondary ${buttonsShown >= 2 ? "shown" : ""}`}
							href={openLibraryUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							Visit the newly updated Open Library live API list
						</a>
					) : (
						<span
							className={`secondary comingSoon ${buttonsShown >= 2 ? "shown" : ""}`}
							aria-disabled="true"
						>
							The new Open Library live edition — coming soon
						</span>
					)}
				</div>

				{!typingDone && <p className="skipHint">click anywhere to skip</p>}
			</div>
		</div>
	)
}

export default Disclaimer
