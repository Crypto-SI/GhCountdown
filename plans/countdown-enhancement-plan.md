# Countdown Enhancement Plan

## Overview
Add months and weeks to the countdown display, and implement a click interaction on the days card to show the total days remaining.

## Current State
The countdown currently displays 4 time units: days, hours, minutes, and seconds in a 2x4 grid (mobile) / 4-column grid (desktop).

## Changes Required

### 1. Update TimeLeft Interface (`src/lib/countdown.ts`)
Add `months` and `weeks` properties to the interface:
```typescript
export interface TimeLeft {
  months: number;
  weeks: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
```

### 2. Update calculateTimeLeft Function (`src/lib/countdown.ts`)
Calculate months and weeks from the time difference:
- **Months**: Calculate based on the difference in months between current date and target date
- **Weeks**: Calculate remaining weeks after accounting for months
- **Days**: Calculate remaining days after accounting for months and weeks

### 3. Update CountdownTimer Component (`src/components/CountdownTimer.tsx`)

#### Display Changes
- Add months card (with Ghana flag color - yellow)
- Add weeks card (with Ghana flag color - red)
- Keep existing days, hours, minutes, seconds cards
- Change grid layout to `grid-cols-2` (3 rows x 2 columns) for all screen sizes

#### Interaction Changes
- Add state: `showTotalDays` (boolean)
- Add click handler to days card to toggle `showTotalDays`
- When `showTotalDays` is true:
  - Display "Total Days: X" instead of just the number
  - Change label to indicate this is the total
- Add visual indicator (cursor-pointer) to show days card is clickable

## Implementation Flow

```mermaid
flowchart TD
    A[User opens app] --> B[useCountdown hook calculates time]
    B --> C[calculateTimeLeft computes months, weeks, days, hours, minutes, seconds]
    C --> D[CountdownTimer renders all 6 cards]
    D --> E{User clicks days card?}
    E -->|No| F[Display normal days value]
    E -->|Yes| G[Toggle showTotalDays state]
    G --> H{showTotalDays is true?}
    H -->|Yes| I[Display Total Days: X]
    H -->|No| F
    I --> J[User clicks again to toggle back]
    J --> F
```

## File Changes Summary

| File | Changes |
|------|---------|
| `src/lib/countdown.ts` | Add months/weeks to TimeLeft interface, update calculateTimeLeft logic |
| `src/components/CountdownTimer.tsx` | Add months/weeks cards, add click interaction, update grid layout |

## Color Scheme for New Cards
- **Months**: Yellow (Ghana flag color) - `border-yellow-400/50`, `text-yellow-400`
- **Weeks**: Red (Ghana flag color) - `border-red-500/50`, `text-red-500`

## Notes
- The total days value is already calculated as `timeLeft.days` in the current implementation
- The click interaction will be a simple toggle between showing the remaining days (after months/weeks) and the total days
