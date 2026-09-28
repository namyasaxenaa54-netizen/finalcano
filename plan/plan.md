# Animation Performance Fix

Fix choppy and slow scrolling animations throughout the CanoCrystal website on both desktop and mobile devices.

## Current Issue

The Lenis smooth scroll implementation is causing laggy, choppy scrolling performance across the entire site on both desktop and mobile browsers.

## Who It's For

End users experiencing poor scrolling performance, resulting in a degraded browsing experience.

## Core Features and Experience

- Smooth, performant page scrolling without lag
- Responsive scroll behavior on desktop (mouse wheel)
- Native-feeling scroll on mobile touch devices
- No frame drops or stuttering during scroll
- Optimized animation performance for all hover effects

## User Flow

1. User visits any page on the website
2. User scrolls using mouse wheel (desktop) or touch gesture (mobile)
3. Page scrolls smoothly without choppy frame drops
4. Hover effects on brand cards and buttons animate smoothly
5. Page transitions feel fluid and responsive

## UI/UX Feel

Professional, smooth, and performant - scroll interactions should feel native and effortless without artificial delays or stuttering.

## Implementation Phases

### Phase 1: Performance Optimization (MVP - Build Now)
- Optimize Lenis scroll settings for performance
- Reduce duration from 1.5s to 1.0s
- Use optimized easing function (exponential decay)
- Disable smooth scroll on touch devices (use native)
- Add CSS performance optimizations (will-change, transform)
- Reduce animation complexity on hover effects

### Phase 2: Future Enhancements
- Implement scroll-based animations with intersection observer
- Add progressive enhancement for high-refresh-rate displays
- Advanced GPU acceleration strategies

### Phase 3: Advanced Features
- Parallax effects with performance monitoring
- Custom scroll snap points
- Gesture-based navigation

## Assumptions

- The primary issue is Lenis smooth scroll configuration being too heavy
- Mobile devices benefit from native touch scrolling
- Duration of 1.0s provides good balance of smoothness and responsiveness
- Disabling smoothTouch on mobile will improve performance
- CSS transforms and will-change properties will optimize rendering
- Current hover effects don't need complete removal, just optimization
