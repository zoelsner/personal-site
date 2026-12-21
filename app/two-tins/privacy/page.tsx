import type { Metadata } from "next"

export const metadata: Metadata = { title: "Two Tins privacy", description: "Two Tins collects no data. What stays on your iPhone, and how to delete it." }

export default function PrivacyPage() {
  return <>
    <h1>Your privacy in Two Tins.</h1>
    <p>Last updated 21 December 2026.</p>
    <p>Two Tins is operated by Zach Oelsner as an individual.</p>
    <p>Two Tins collects no data. It has no accounts, advertising, analytics or tracking, and it makes no network requests. Questions? Email <a href="mailto:zachoelsner@gmail.com?subject=Two%20Tins%20privacy">zachoelsner@gmail.com</a>.</p>
    <h2>What stays on your iPhone</h2>
    <p>The app saves your current drink, your Craft progress, the bottles you mark in My Bar, and your room, measurement and sound settings on your device. None of it is sent to me. If you back up your iPhone, Apple may include it in that backup.</p>
    <h2>Motion</h2>
    <p>Two Tins reads your iPhone’s motion sensors while a drink is ready to shake, so that moving the phone shakes the cocktail. The readings are used in the moment and are not stored or shared.</p>
    <h2>Deleting your data</h2>
    <p>Delete the app to remove everything it has saved on your iPhone.</p>
    <h2>Apple and this website</h2>
    <p>Apple handles your App Store purchase and, if you have agreed to share them, may give me crash reports and usage figures that don’t identify you. These help pages are hosted on Zach’s website, which uses Vercel Analytics and Speed Insights; that is separate from the app.</p>
    <h2>Changes</h2>
    <p>If how Two Tins handles information changes, this page will be updated and the date above will change.</p>
  </>
}
