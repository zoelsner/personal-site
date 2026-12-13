"use client"

import { useEffect, useRef } from "react"
import { mount } from "./explainer-script"
import "./explainer.css"

const APP_URL = "https://farmtopeople-staging.up.railway.app"
const VIDEO_SRC =
  "https://xwio06u3kk8ffotz.public.blob.vercel-storage.com/v15044gf0000d6ib0sfog65v2rtgvua0.mp4#t=0.5"

function OpenApp({ hidden }: { hidden?: boolean }) {
  return (
    <a
      className="action"
      hidden={hidden}
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      Open the app
      <svg viewBox="0 0 24 20" className="arrow" aria-hidden="true">
        <path d="M5 17 19 3M6 3h13v13" />
      </svg>
    </a>
  )
}

export function Explainer() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => mount(ref.current), [])

  return (
    <div className="ftpx" ref={ref}>
      <article aria-label="Farm to People meal planner">
        <header>
          <div className="name">Farm to People</div>
          <nav aria-label="Chapters">
            <button aria-label="Chapter 1, The weekly box">01</button>
            <button aria-label="Chapter 2, The cart">02</button>
            <button aria-label="Chapter 3, The dinners">03</button>
            <button aria-label="Chapter 4, Saved recipes">04</button>
          </nav>
        </header>
        <div className="scene">
          <div className="copy" aria-live="polite">
            <section>
              <h1>I kept wasting half the box.</h1>
              <p>
                By the time I figured out what went with the kale and pomelo, it
                was too late to add the fish.
              </p>
              <p>
                So I built a meal planner that reads my weekly Farm to People
                cart before the cutoff.
              </p>
            </section>
            <section hidden>
              <h2>Read the cart before it locks</h2>
              <p id="note"></p>
              <div id="timeline" role="group" aria-label="Sample order timeline">
                <div className="slide">
                  <i></i>
                  <i></i>
                  <i></i>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="0"
                    aria-label="Order timeline"
                  />
                </div>
                <div className="ticklabels">
                  <button>Cart read</button>
                  <button>Add sea bass</button>
                  <button>Order locks</button>
                </div>
              </div>
            </section>
            <section hidden>
              <h2>Three dinners from one box</h2>
              <div className="menu" role="group" aria-label="Choose a dinner"></div>
              <button className="read">Read recipe</button>
            </section>
            <section hidden>
              <h2>Still there after the order locks</h2>
              <p>
                After the cutoff, Farm to People’s cart page empties out. The
                app still reads the locked order and keeps the plan, so all
                three recipes are there when I cook.
              </p>
              <div id="try">Try the three sample dinners without signing in.</div>
            </section>
          </div>
          <figure className="art" role="group" aria-label="Illustrated order">
            <svg className="layer rear" viewBox="0 0 520 470" aria-hidden="true">
              <g stroke="#674c2d" strokeWidth="1.5" strokeLinejoin="round">
                <path fill="#b08856" d="M34 166 117 106 375 126 312 209 59 258Z" />
                <path fill="#d6b487" d="m117 106-9-45 255 21 12 44Z" />
                <path fill="#c69f71" d="m34 166-24-25 86-58 21 23Z" />
                <path fill="#deb989" d="m375 126 46 14-89 65-40-22Z" />
              </g>
            </svg>
            <div id="contents"></div>
            <svg className="layer front" viewBox="0 0 520 470" aria-hidden="true">
              <g stroke="#5c4228" strokeWidth="1.6" strokeLinejoin="round">
                <path fill="#bc905e" d="M292 183 375 126 371 257 292 323Z" />
                <path fill="#dcb789" d="M34 166 292 183 292 323 39 296Z" />
                <path
                  d="M35 169 292 187 374 130M37 177l3 63m245-52 1 73M43 289l121 13"
                  fill="none"
                  strokeWidth=".95"
                />
                <path
                  fill="#493823"
                  d="M319 194q0-5 6-10l20-14c8-5 9 8 3 13l-22 16q-7 5-7-5Z"
                />
                <path
                  fill="none"
                  stroke="#ead0ab"
                  d="M320 199q3 4 7 1l21-16q6-5 4-11"
                />
              </g>
              <g fill="none" stroke="#795430" strokeLinecap="round">
                <path d="M42 296l11-9 20 1m-24 4 47 5m-60-122 12 1m11-1 24 2m186 5 15 3m-248-7 7 6m247 1-9 7m14-8 2 54m70-93-2 39m-24 14 13-11m-17 15 11-8m-23 20 6-5m-11-14 4-6m-1 12 9-4m-29-12 14-10m-10 4 12-11" />
                <path
                  d="M38 252l4 17 1 24m-2-18 5 9M46 179l42 3m15 1 84 5m4 1 3 .5m4-.5 53 4m44 11 3-9m1 6-2 27m71-46-1 36M19 145l11 6m-7-7 8 5m342-15 16 3"
                  strokeWidth=".75"
                />
              </g>
              <path
                d="M40 168l249 17M295 183l75-52"
                fill="none"
                stroke="#6b4929"
                strokeDasharray="1 3.5"
                strokeWidth="3"
              />
              <g transform="matrix(1 .085 0 1 55 190)" fill="#23392b">
                <text
                  style={{ fontFamily: "var(--font-paytone), sans-serif" }}
                  y="22"
                  fontSize="22"
                  letterSpacing="-.2"
                >
                  Farm to People
                </text>
                <path
                  d="M2 67h26M7 62V43m-5 6 5-6 5 6m10 13V43m-5 6 5-6 5 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  fill="none"
                />
              </g>
            </svg>
            <div id="dinners"></div>
            <svg className="labels" viewBox="0 0 520 470" aria-hidden="true"></svg>
            <button id="add" hidden aria-label="Add sea bass to the sample cart"></button>
            <figcaption className="caption" hidden></figcaption>
          </figure>
        </div>
        <section className="recipe" hidden aria-label="Recipe">
          <div>
            <h2 tabIndex={-1}></h2>
            <p className="meta"></p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" />
          </div>
          <div>
            <dl>
              <dt>From the box</dt>
              <dd></dd>
              <dt>On hand</dt>
              <dd></dd>
            </dl>
            <ol></ol>
          </div>
        </section>
        <footer>
          <span className="mono">Independent project</span>
          <button className="back" hidden></button>
          <button className="restart" hidden>
            Start over
          </button>
          <button className="action" id="next"></button>
          <OpenApp hidden />
        </footer>
        <section className="demo" aria-labelledby="demo-title">
          <div>
            <h2 id="demo-title">The real app</h2>
            <p>
              If you have a Farm to People account, it plans around your real
              cart. It suggests swaps and add-ons, and only changes the cart
              after you confirm the item and price.
            </p>
            <OpenApp />
          </div>
          <figure className="phone">
            <video
              src={VIDEO_SRC}
              controls
              playsInline
              preload="metadata"
              aria-label="Screen recording of the meal planner app"
            ></video>
          </figure>
        </section>
      </article>
    </div>
  )
}
