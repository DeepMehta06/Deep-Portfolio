import { Fragment } from "react";
import { PHASES } from "../../world/dayCycle.js";

/**
 * Mounted once at the root. Every scene references these filters and
 * gradients by id, which is what makes seven separately-authored scenes read
 * as one illustrator's hand: the same paper tooth, the same wet edge on a
 * brush stroke, the same way light falls off.
 */
export default function WorldDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
    >
      <defs>
        {/* Wet watercolour edge: nudges every contour off true so nothing
            looks like it came out of a vector tool. */}
        <filter id="wet" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <filter id="wet-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="21" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <filter id="wet-strong" x="-16%" y="-16%" width="132%" height="132%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="41" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Pigment granulation inside a wash. */}
        <filter id="granulate" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" result="grain" />
          <feColorMatrix in="grain" type="saturate" values="0" result="g2" />
          <feComponentTransfer in="g2" result="g3">
            <feFuncA type="linear" slope="0.14" intercept="0" />
          </feComponentTransfer>
          <feComposite in="g3" in2="SourceGraphic" operator="in" result="speck" />
          <feBlend in="SourceGraphic" in2="speck" mode="multiply" />
        </filter>

        {/* Atmospheric recession for distant hills and far rooftops. */}
        <filter id="far" x="-8%" y="-8%" width="116%" height="116%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <filter id="far-deep" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="bloom-tight" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Shared light direction. Every scene lights from its own sun but
            falls off the same way. */}
        <linearGradient id="g-timber" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#c89160" />
          <stop offset="48%" stopColor="var(--timber)" />
          <stop offset="100%" stopColor="var(--timber-deep)" />
        </linearGradient>

        <linearGradient id="g-timber-dark" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="var(--timber-deep)" />
          <stop offset="100%" stopColor="var(--timber-dark)" />
        </linearGradient>

        <linearGradient id="g-plaster" x1="0.1" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#f6ebd6" />
          <stop offset="55%" stopColor="var(--plaster)" />
          <stop offset="100%" stopColor="var(--plaster-shade)" />
        </linearGradient>

        <linearGradient id="g-leaf" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="var(--leaf-light)" />
          <stop offset="60%" stopColor="var(--leaf)" />
          <stop offset="100%" stopColor="var(--leaf-deep)" />
        </linearGradient>

        <linearGradient id="g-leaf-dark" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="var(--leaf)" />
          <stop offset="100%" stopColor="#40583d" />
        </linearGradient>

        <linearGradient id="g-ginger" x1="0.15" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#f0b277" />
          <stop offset="55%" stopColor="#dd9354" />
          <stop offset="100%" stopColor="#bf7439" />
        </linearGradient>

        <radialGradient id="g-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff0cc" stopOpacity="0.95" />
          <stop offset="40%" stopColor="var(--lamp)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--lamp)" stopOpacity="0" />
        </radialGradient>


        <linearGradient id="g-hill-near" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#8fa87c" />
          <stop offset="100%" stopColor="#6c8a63" />
        </linearGradient>

        <linearGradient id="g-hill-mid" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#a9bfa4" />
          <stop offset="100%" stopColor="#8aa78c" />
        </linearGradient>



        {/* Golden-hour ground. Warmer and darker than the daytime hills —
            at this hour the light is raking across the field, not falling
            on it from above. */}
        <linearGradient id="g-field" x1="0.1" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#9aa85c" />
          <stop offset="46%" stopColor="#7b8f4c" />
          <stop offset="100%" stopColor="#56703f" />
        </linearGradient>

        <linearGradient id="g-field-mid" x1="0.1" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor="#bcb878" />
          <stop offset="100%" stopColor="#8fa266" />
        </linearGradient>

        <linearGradient id="g-terracotta" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#d9906a" />
          <stop offset="100%" stopColor="#b5643e" />
        </linearGradient>

        <linearGradient id="g-paper" x1="0.1" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#fdf6e8" />
          <stop offset="100%" stopColor="#ecdcbf" />
        </linearGradient>

        {/* Gradients that take their colour from the hour, one set per hour, so
            a scene keeps its own light however far the page has scrolled. */}
        {PHASES.map((h) => (
          <Fragment key={h.id}>
            <radialGradient id={`g-sunshaft-${h.id}`} cx="0.5" cy="0" r="1">
              <stop offset="0%" stopColor={h.lightWarm} stopOpacity="0.5" />
              <stop offset="100%" stopColor={h.lightWarm} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`g-hill-far-${h.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={`color-mix(in srgb, ${h.skyHigh} 55%, #9fb4c4)`} />
              <stop offset="100%" stopColor={`color-mix(in srgb, ${h.skyLow} 42%, #8fa6b8)`} />
            </linearGradient>
            <linearGradient id={`g-mountain-${h.id}`} x1="0" y1="0" x2="0.1" y2="1">
              <stop offset="0%" stopColor="#8a93ab" />
              <stop offset="42%" stopColor={`color-mix(in srgb, ${h.skyHigh} 42%, #7e8aa2)`} />
              <stop offset="100%" stopColor={`color-mix(in srgb, ${h.skyLow} 50%, #93a0ad)`} />
            </linearGradient>
            <linearGradient id={`g-floorfade-${h.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={h.ambient} stopOpacity="0" />
              <stop offset="100%" stopColor={h.ambient} stopOpacity="0.85" />
            </linearGradient>
          </Fragment>
        ))}
      </defs>
    </svg>
  );
}
