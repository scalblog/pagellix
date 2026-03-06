"use client"

import { useEffect, useState } from "react"

const SECTIONS = ["hero", "services", "portfolio", "articles", "contact"]

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    for (const id of SECTIONS) {
      const element = document.getElementById(id)
      if (!element) continue

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id)
          }
        },
        { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
      )

      observer.observe(element)
      observers.push(observer)
    }

    return () => {
      for (const observer of observers) {
        observer.disconnect()
      }
    }
  }, [])

  return activeSection
}
