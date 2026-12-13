import { getImageProps } from "next/image"

// Reuse the three original paintings for the plates, thumbnails and garnishes.
// All the cutouts below share the same 540-unit coordinate system.
function painting(name: string) {
  return getImageProps({
    src: "/food-illustrations/" + name + ".jpg",
    width: 540,
    height: 540,
    alt: "",
  }).props.src
}

export function Watercolors() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <image
          id="platepic0"
          href={painting("mushroom-pasta")}
          width="540"
          height="540"
        />
        <image
          id="platepic1"
          href={painting("sea-bass")}
          width="540"
          height="540"
        />
        <image
          id="platepic2"
          href={painting("pork-chops")}
          width="540"
          height="540"
        />
        <clipPath id="bowl">
          <path d="M26 268C26 132 133 35 267 35C399 35 506 131 506 266C506 399 406 505 266 504C134 505 26 404 26 268Z" />
        </clipPath>
        <g id="pasta">
          <use href="#platepic0" clipPath="url(#bowl)" />
        </g>
        <radialGradient id="bone" cx=".62" cy=".31" r=".7">
          <stop stopColor="#fffaf0" />
          <stop offset=".75" stopColor="#ffedcf" />
          <stop offset="1" stopColor="#edc698" />
        </radialGradient>
        <g id="china">
          <use href="#pasta" />
          <path
            d="M55 257C60 137 149 62 266 61C393 61 480 150 478 267C478 397 373 473 263 473C154 473 45 383 55 257"
            fill="url(#bone)"
          />
          <ellipse
            cx="266"
            cy="267"
            rx="216"
            ry="210"
            fill="none"
            stroke="#b29667"
            strokeWidth="3"
            opacity=".44"
          />
          <ellipse
            cx="266"
            cy="267"
            rx="205"
            ry="198"
            fill="none"
            stroke="#bd905d"
            strokeDasharray="3 14.5"
            strokeWidth="4"
            strokeLinecap="round"
            opacity=".55"
          />
        </g>
        <clipPath id="fillet">
          <path d="M1 230L14 231L23 238L37 222L52 217L72 242L88 251L76 230L58 219L48 192L33 174L34 159Q59 125 107 112L131 102L154 100L182 107L218 115L266 124L285 106L308 103L342 99L380 111L401 136L409 113L419 117L409 148L423 153L453 134L479 150L499 188L523 224Q534 240 509 260L486 263L478 263L501 285L518 285L533 306L526 331L520 344L519 370L495 390L458 407L424 412L391 407L350 428L379 447L405 445L402 456L334 446L329 470L306 473L287 451L253 450L225 424L214 421L182 436L125 447L76 429Q35 410 56 366L14 354L7 350L18 323L45 298L50 282L17 280L3 259Z" />
        </clipPath>
        <g id="bass">
          <use href="#china" />
          <g transform="translate(61 37) scale(.76 .81)">
            <use href="#platepic1" clipPath="url(#fillet)" />
          </g>
        </g>
        <clipPath id="chop">
          <path d="M81 110L91 77L116 51L150 38L172 18L199 11L220 21L239 19L253 34L264 43L269 33L251 27L256 9L279 15L275 0L289 4L302 2L318 6L329 2L334 4L342 1L349 10L356 4L364 11L367 4L396 37L417 52L437 41L441 51L428 61L435 79L450 75L456 84L441 93L446 111L464 97L455 117L420 128L448 143L433 155L425 174L400 193L366 198L349 187L308 211L280 231L248 239L197 241L160 223L145 206L130 186L127 165L98 142Z" />
        </clipPath>
        <g id="chops">
          <use href="#china" />
          <g transform="translate(-5 118) scale(1.005 1.21)">
            <use href="#platepic2" clipPath="url(#chop)" />
            <use
              href="#herb"
              transform="translate(260 31) rotate(59) scale(.56 .73) translate(-74 -65)"
            />
          </g>
        </g>
        <clipPath id="fruit">
          <path d="M452 306Q473 284 500 292L501 299Q477 297 465 319Q526 324 521 392C515 440 460 481 406 472C360 465 317 424 337 374C343 336 385 283 431 297Z" />
        </clipPath>
        <g id="apple">
          <use href="#platepic2" clipPath="url(#fruit)" />
        </g>
        <clipPath id="citrus">
          <path d="M52 379Q57 367 87 362Q128 359 166 340Q180 335 199 327Q223 331 226 357Q223 402 188 425Q113 479 54 401Z" />
        </clipPath>
        <g id="pomelo">
          <use href="#platepic1" clipPath="url(#citrus)" />
        </g>
        <clipPath id="seg">
          <path d="M416 239Q397 211 413 174L447 136Q470 128 485 162Q492 199 521 225Q529 230 514 249Q460 281 416 239Z" />
        </clipPath>
        <g id="segment">
          <use href="#platepic1" clipPath="url(#seg)" />
        </g>
        <clipPath id="parmesan">
          <path d="M131 349L144 331L143 321L177 281L182 286L191 269L206 276L211 269L242 299L233 309L216 345L202 372L194 378L174 365L163 357L156 364Z" />
        </clipPath>
        <g id="parm">
          <use href="#platepic0" clipPath="url(#parmesan)" />
        </g>
        <clipPath id="port">
          <path d="M213 343Q268 307 291 363Q296 384 270 392L253 393L238 426L210 420L216 399L235 369L219 373L206 368Z" />
        </clipPath>
        <g id="shroom">
          <use href="#platepic0" clipPath="url(#port)" />
        </g>
        <clipPath id="vein">
          <path d="M159 154Q171 166 186 168Q222 176 238 230L246 248L259 286L284 319L280 329L256 309L246 290L224 286L211 269L206 273Q182 249 168 212L151 179Z" />
        </clipPath>
        <g id="leaf">
          <use href="#platepic0" clipPath="url(#vein)" />
        </g>
        <linearGradient id="greens" x1=".12" y1=".9" x2=".9" y2=".3">
          <stop stopColor="#364929" />
          <stop offset=".26" stopColor="#5e8331" />
          <stop offset=".57" stopColor="#bbbd54" />
          <stop offset=".8" stopColor="#8b9a2b" />
          <stop offset="1" stopColor="#4c6f28" />
        </linearGradient>
        <linearGradient id="stem" x1="0" y1=".1" x2=".2" y2="1">
          <stop stopColor="#88a038" />
          <stop offset=".36" stopColor="#dca298" />
          <stop offset=".57" stopColor="#fae2b9" />
          <stop offset="1" stopColor="#fffae9" />
        </linearGradient>
        <g id="ramp" stroke="#495c26" strokeWidth="1" strokeLinejoin="round">
          <path
            d="M37 134Q39 165 20 186Q13 194 18 198Q25 206 35 190Q49 166 43 134Z"
            fill="url(#stem)"
            stroke="#a78350"
          />
          <path
            d="M40 148C43 115 -8 80 35 4C24 45 88 61 40 148"
            fill="url(#greens)"
          />
          <path
            d="M41 145Q41 92 84 78C124 65 110 40 140 26C110 117 74 90 41 145Z"
            fill="url(#greens)"
          />
          <g fill="none" strokeLinecap="round">
            <path
              d="M22 196q18-12 19-51M42 147C43 108 66 102 98 84Q122 67 137 34M40 147C54 61 22 61 34 10"
              stroke="#fbea96"
              strokeWidth="2.2"
              opacity=".82"
            />
            <path
              d="M39 138C43 105 15 59 30 25M50 116Q69 97 87 90M40 124C46 84 28 72 31 44M49 109C61 75 43 69 38 48M65 103L114 69M83 99Q113 90 125 65"
              opacity=".6"
            />
            <path
              d="M20 198l-8 11m10-11-2 12m-1-13-12 5m11-4-5 17"
              stroke="#b07941"
              strokeWidth="1.2"
            />
          </g>
        </g>
        <g id="herb" fill="none" strokeLinecap="round">
          <path
            d="M14 161Q95 91 93 10M39 137Q69 105 134 92M55 116Q55 69 34 38"
            stroke="#61752b"
            strokeWidth="3"
          />
          <g
            stroke="#64742a"
            strokeWidth="1.8"
            transform="translate(57 111) rotate(0)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <g
            stroke="#778834"
            strokeWidth="1.8"
            transform="translate(63 97) rotate(3)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <g
            stroke="#687e33"
            strokeWidth="1.8"
            transform="translate(69 83) rotate(6)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <g
            stroke="#64742a"
            strokeWidth="1.8"
            transform="translate(75 69) rotate(9)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <g
            stroke="#778834"
            strokeWidth="1.8"
            transform="translate(81 55) rotate(12)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <g
            stroke="#687e33"
            strokeWidth="1.8"
            transform="translate(87 41) rotate(15)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <g
            stroke="#64742a"
            strokeWidth="1.8"
            transform="translate(93 27) rotate(18)"
          >
            <path d="M1 0Q14-25 36-32M7-12L15-29M17-20L34-23M-1 0Q-8-31-20-37M-9-22L-9-39M-4-14L-22-28" />
          </g>
          <path
            d="M53 104L25 80M46 72L17 57M52 90L41 45M43 58L51 30M40 54L20 24M69 119L94 93M89 107L119 77M69 118L119 119M88 107L148 97M106 100L145 72M79 111L128 109M26 80L15 65M34 87L7 80"
            stroke="#9a9d32"
            strokeWidth="2"
          />
        </g>
      </defs>
    </svg>
  )
}

const bounds = {
  pasta: "17 24 500 490",
  bass: "17 24 500 490",
  chops: "17 24 500 490",
  shroom: "202 323 92 108",
  leaf: "149 146 143 190",
  parm: "126 263 117 122",
  ramp: "0 0 145 220",
  pomelo: "47 320 185 130",
  segment: "399 129 130 141",
  apple: "321 278 208 205",
  herb: "0 -41 150 210",
}
export type Illustration = keyof typeof bounds
export function Drawing({ part }: { part: Illustration }) {
  return (
    <svg aria-hidden="true" viewBox={bounds[part]}>
      <use href={"#" + part} />
    </svg>
  )
}
export function Basket() {
  return (
    <svg viewBox="0 0 54 43" aria-hidden="true">
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      >
        <path d="M7 23C1 12 16 5 21 17Q30 14 31 23M14 13Q14 9 10 8M18 14q8-1 6-7-6 1-6 7" />
        <path d="M27 17q-1-9 5-15 4 2 4 12 5-9 13-9 2 10-7 12 10-1 11 4l-5 3M33 23l9-12" />
        <path d="M2 22l50-1-6 17-37 2z" strokeWidth="2.6" />
        <path d="M6 29l43-1M13 31l3 8m5-9 1 8m7-9v8m10-7-2 8M12 22l1 5m7-4 1 4m8-4v4m12-4-1 3" />
      </g>
    </svg>
  )
}

const edge =
  Array.from({ length: 240 }, (_, i) => {
    const angle = (i * Math.PI) / 120
    const radius = 58.2 + 2.5 * Math.cos(22 * angle)
    return (
      (i ? "L" : "M") +
      (63 + Math.cos(angle) * radius).toFixed(2) +
      " " +
      (63 + Math.sin(angle) * radius).toFixed(2)
    )
  }).join("") + "Z"
export function TimeStamp({ minutes }: { minutes: number }) {
  return (
    <svg viewBox="0 0 126 126" aria-hidden="true">
      <defs>
        <path id="arc" d="M21 65A42 42 0 1 1 105 65" />
      </defs>
      <path fill="var(--ink)" d={edge} />
      <circle
        cx="63"
        cy="63"
        r="52"
        stroke="var(--paper)"
        strokeWidth="1"
        fill="none"
      />
      <g fill="var(--paper)" textAnchor="middle">
        <text
          fontFamily="var(--font-outfit), sans-serif"
          fontSize="13"
          letterSpacing="1.4"
          fontWeight="600"
        >
          <textPath href="#arc" startOffset="50%">
            READY IN
          </textPath>
        </text>
        <text
          x="62"
          y="80"
          fontFamily="var(--font-display),Georgia"
          fontSize="59"
          letterSpacing="-3"
        >
          {minutes}
        </text>
        <text
          x="63"
          y="99"
          fontSize="13"
          fontFamily="var(--font-outfit),sans-serif"
          fontWeight="650"
          letterSpacing="1.3"
        >
          MIN
        </text>
        <g transform="translate(21 61)">
          <path d="M0 -6Q1 -1 5 0Q1 1 0 6Q-1 1-5 0Q-1 -1 0-6Z" />
        </g>
        <g transform="translate(105 61)">
          <path d="M0 -6Q1 -1 5 0Q1 1 0 6Q-1 1-5 0Q-1 -1 0-6Z" />
        </g>
      </g>
    </svg>
  )
}
