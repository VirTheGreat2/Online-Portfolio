"use client";

import React, { useEffect } from "react";

const CONFIG = {
  enabled: true,
  approachZone: 0.12, // Fraction of viewport height before boundary where resistance starts
  pullDistance: 0.22, // Distance beyond rest position required to trigger a snap commit
  minGain: 0.3,      // Minimum resistance speed gain
  snapDuration: 0.9, // Duration (seconds) for snap glide
  releaseDuration: 0.3, // Duration (seconds) for release bounce back
  lockAfterSnap: 700,   // Lock duration in ms after snap
};

export default function SectionSnap() {
  useEffect(() => {
    if (!CONFIG.enabled) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    // Check fine pointer / hover (desktop mouse/trackpad vs touch)
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    let isAnimating = false;
    let lockTimeout: NodeJS.Timeout | null = null;
    let animId: number | null = null;

    const getSections = () => {
      return Array.from(document.querySelectorAll("[data-snap-section]")) as HTMLElement[];
    };

    let sections = getSections();

    const handleResize = () => {
      sections = getSections();
    };

    window.addEventListener("resize", handleResize);

    // ResizeObserver for dynamic content changes
    const resizeObserver = new ResizeObserver(() => {
      sections = getSections();
    });
    sections.forEach((s) => resizeObserver.observe(s));

    // Wheel event handler
    const handleWheel = (e: WheelEvent) => {
      if (isAnimating) {
        e.preventDefault();
        return;
      }

      // Do not intercept if over a nested scrollable container or inputs/dialogs
      let target = e.target as HTMLElement | null;
      while (target && target !== document.body) {
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "DETAILS") {
          return;
        }
        const overflowY = window.getComputedStyle(target).overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && target.scrollHeight > target.clientHeight) {
          // Inside a scrollable element
          const canScrollUp = target.scrollTop > 0;
          const canScrollDown = target.scrollTop < target.scrollHeight - target.clientHeight;
          if ((e.deltaY < 0 && canScrollUp) || (e.deltaY > 0 && canScrollDown)) {
            return;
          }
        }
        target = target.parentElement;
      }

      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Find current active section
      let currentIndex = 0;
      let minDistance = Infinity;

      sections.forEach((sec, idx) => {
        const rect = sec.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(sec);
        const scrollMarginTop = parseFloat(computedStyle.scrollMarginTop) || 0;
        const restTop = sec.offsetTop - scrollMarginTop;
        const distance = Math.abs(scrollY - restTop);
        if (distance < minDistance) {
          minDistance = distance;
          currentIndex = idx;
        }
      });

      const currentSec = sections[currentIndex];
      if (!currentSec) return;

      const computedStyle = window.getComputedStyle(currentSec);
      const scrollMarginTop = parseFloat(computedStyle.scrollMarginTop) || 0;
      const restTop = currentSec.offsetTop - scrollMarginTop;
      const sectionHeight = currentSec.offsetHeight;
      const isTall = sectionHeight > vh + 50;

      // If section is taller than viewport, allow normal scrolling inside unless at boundaries
      if (isTall) {
        const atTopBoundary = scrollY <= restTop + 5 && e.deltaY < 0;
        const atBottomBoundary = scrollY >= restTop + sectionHeight - vh - 5 && e.deltaY > 0;
        if (!atTopBoundary && !atBottomBoundary) {
          return; // Allow normal free scrolling inside tall sections
        }
      }

      // Normalize deltaY
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 40; // lines
      else if (e.deltaMode === 2) delta *= vh; // pages

      // Determine direction
      const direction = delta > 0 ? 1 : -1;
      const targetIndex = currentIndex + direction;

      if (targetIndex < 0 || targetIndex >= sections.length) {
        return; // Page ends
      }

      const targetSec = sections[targetIndex];
      const targetStyle = window.getComputedStyle(targetSec);
      const targetScrollMargin = parseFloat(targetStyle.scrollMarginTop) || 0;
      const targetRestTop = targetSec.offsetTop - targetScrollMargin;

      e.preventDefault();

      // Smooth custom scroll transition (Glide / Release)
      const startScroll = window.scrollY;
      const distanceToTarget = targetRestTop - startScroll;

      // Simple smooth animation function
      const startTime = performance.now();
      const duration = CONFIG.snapDuration * 1000;

      isAnimating = true;

      const animateScroll = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease-out cubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);

        window.scrollTo(0, startScroll + distanceToTarget * easeProgress);

        if (progress < 1) {
          animId = requestAnimationFrame(animateScroll);
        } else {
          isAnimating = false;
          if (lockTimeout) clearTimeout(lockTimeout);
          lockTimeout = setTimeout(() => {
            isAnimating = false;
          }, CONFIG.lockAfterSnap);
        }
      };

      animId = requestAnimationFrame(animateScroll);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", handleWheel);
      resizeObserver.disconnect();
      if (animId) cancelAnimationFrame(animId);
      if (lockTimeout) clearTimeout(lockTimeout);
    };
  }, []);

  return null;
}
