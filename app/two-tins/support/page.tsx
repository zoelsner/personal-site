import type { Metadata } from "next"

export const metadata: Metadata = { title: "Two Tins support", description: "Get help with Two Tins or report a problem." }

export default function SupportPage() {
  return <>
    <h1>Need a hand behind the bar?</h1>
    <p>Something not working in Two Tins, or a question about a drink? Email <a href="mailto:zachoelsner@gmail.com?subject=Two%20Tins%20support">zachoelsner@gmail.com</a>.</p>
    <h2>Reporting a problem</h2>
    <p>Tell me which drink you were making, what happened, and your iPhone model and iOS version. A screenshot helps.</p>
    <h2>If shaking doesn’t register</h2>
    <p>Add ice and seal the tins first, then use short, gentle flicks of the wrist. You can also hold the shaker on screen to shake without moving your phone.</p>
    <h2>Sound</h2>
    <p>Bar sounds play even when your iPhone is in Silent Mode. To turn them off and keep only the haptics, open the Behind the bar menu and switch off Sound.</p>
    <h2>Your progress</h2>
    <p>Progress is saved only on your iPhone, so deleting the app deletes it too.</p>
    <h2>Refunds</h2>
    <p>Apple handles App Store purchases. You can request a refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p>
    <p>Two Tins is for adults of legal drinking age. Please drink responsibly.</p>
  </>
}
