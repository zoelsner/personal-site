"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import dynamic from "next/dynamic"
import { DockMeAppDemo } from "./dockme-app-demo"
import styles from "./lastdock.module.css"

const DockHistory = dynamic(
  () => import("./dockme-preview").then((m) => m.DockHistory),
  {
    loading: () => <p role="status">Loading station history…</p>,
  }
)

function Panel({
  label,
  title,
  name,
  trigger,
  children,
}: {
  label: string
  title: string
  name: "history" | "demo"
  trigger: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const heading = useId()
  const [visible, setVisible] = useState(false)
  return (
    <>
      <button
        className={trigger}
        aria-haspopup="dialog"
        onClick={() => {
          setVisible(true)
          ref.current?.showModal()
          ref.current?.scrollTo(0, 0)
        }}
      >
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={heading}
        className={`${styles.panel} ${styles[name]}`}
        onClose={() => setVisible(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div className={styles.pane}>
          <div className={styles.panelHead}>
            <span className={styles.tag}>LastDock</span>
            <button
              className={styles.underlined}
              onClick={() => ref.current?.close()}
            >
              Close
            </button>
          </div>
          <div className={name === "demo" ? styles.demoGrid : undefined}>
            <h2 id={heading}>{title}</h2>
            {visible && children}
          </div>
        </div>
      </dialog>
    </>
  )
}

export function HistoryButton({ initialWindow }: { initialWindow: string }) {
  const [when, setWhen] = useState(initialWindow)
  return (
    <Panel
      label="Explore dock history"
      name="history"
      title="Dock history"
      trigger={styles.primary}
    >
      <DockHistory when={when} setWhen={setWhen} />
    </Panel>
  )
}

export function DemoButton() {
  return (
    <Panel
      label="Watch demo"
      name="demo"
      title="Inside the app"
      trigger={styles.underlined}
    >
      <DockMeAppDemo />
    </Panel>
  )
}
