import { useId } from "react";

/**
 * Procedural material studies (SVG filters) used as art-direction stand-ins
 * until campaign photography is produced. They are resolution-independent,
 * weigh a few hundred bytes and are rendered on the server.
 *
 * Every usage is labelled "Concept render" in the UI and has a matching
 * photography prompt in docs/IMAGE_PROMPTS.md.
 */

type TexProps = { className?: string; seed?: number };

const Frame = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <svg
    viewBox="0 0 600 600"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    aria-hidden
    focusable="false"
  >
    {children}
  </svg>
);

/** Silky body-cream macro: displaced noise lit with diffuse + specular light. */
export function CreamTexture({ className, seed = 11 }: TexProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Frame className={className}>
      <defs>
        <filter id={`c${id}`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="3" seed={seed} result="n" />
          <feDisplacementMap in="n" in2="n" scale="140" xChannelSelector="R" yChannelSelector="G" result="sw" />
          <feGaussianBlur in="sw" stdDeviation="5" result="b" />
          <feDiffuseLighting in="b" surfaceScale="16" diffuseConstant="1.1" lightingColor="#f5ecdc" result="d">
            <feDistantLight azimuth="225" elevation="50" />
          </feDiffuseLighting>
          <feSpecularLighting in="b" surfaceScale="16" specularConstant=".55" specularExponent="35" lightingColor="#fffaf0" result="s">
            <feDistantLight azimuth="225" elevation="55" />
          </feSpecularLighting>
          <feComposite in="s" in2="d" operator="arithmetic" k1="0" k2="1" k3="0.6" k4="0" result="lit" />
          <feColorMatrix in="lit" type="matrix" values="1.02 0 0 0 0.02  0 0.98 0 0 0.01  0 0 0.9 0 0  0 0 0 1 0" />
        </filter>
        <radialGradient id={`v${id}`} cx="50%" cy="45%" r="75%">
          <stop offset=".4" stopColor="#3a2a1a" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1c10" stopOpacity=".5" />
        </radialGradient>
      </defs>
      <rect x="-120" y="-120" width="840" height="840" filter={`url(#c${id})`} />
      <rect width="600" height="600" fill={`url(#v${id})`} />
    </Frame>
  );
}

/** Dark Nero marble with bronze veining. */
export function MarbleTexture({ className, seed = 21 }: TexProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Frame className={className}>
      <defs>
        <filter id={`m${id}`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.005" numOctaves="2" seed="4" result="warp" />
          <feTurbulence type="turbulence" baseFrequency="0.01 0.004" numOctaves="4" seed={seed} result="n" />
          <feDisplacementMap in="n" in2="warp" scale="160" xChannelSelector="R" yChannelSelector="G" result="w" />
          <feColorMatrix in="w" type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.53  0 0 0 0 0.40  -5 0 0 0 0.72" result="veins" />
          <feGaussianBlur in="veins" stdDeviation=".6" result="vb" />
          <feComposite in="vb" in2="SourceGraphic" operator="over" />
        </filter>
        <radialGradient id={`g${id}`} cx="40%" cy="30%" r="90%">
          <stop offset="0" stopColor="#27231f" />
          <stop offset="1" stopColor="#0b0a09" />
        </radialGradient>
      </defs>
      <rect x="-120" y="-120" width="840" height="840" fill={`url(#g${id})`} filter={`url(#m${id})`} />
    </Frame>
  );
}

/** Warm travertine with horizontal banding and pores. */
export function TravertineTexture({ className, seed = 9, tone = "light" }: TexProps & { tone?: "light" | "warm" }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [a, b] = tone === "light" ? ["#e6dbc7", "#bba98b"] : ["#c9b393", "#8d7556"];
  return (
    <Frame className={className}>
      <defs>
        <filter id={`t${id}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.035" numOctaves="5" seed={seed} result="n" />
          <feDiffuseLighting in="n" surfaceScale="1.6" lightingColor="#efe6d6" result="d">
            <feDistantLight azimuth="250" elevation="60" />
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="d" mode="multiply" />
        </filter>
        <linearGradient id={`tg${id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill={`url(#tg${id})`} filter={`url(#t${id})`} />
    </Frame>
  );
}

/** Molten amber resin glow. */
export function AmberTexture({ className, seed = 8 }: TexProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Frame className={className}>
      <defs>
        <filter id={`r${id}`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.004" numOctaves="2" seed={seed} result="n" />
          <feGaussianBlur stdDeviation="10" result="b" />
          <feSpecularLighting in="b" surfaceScale="22" specularConstant=".9" specularExponent="18" lightingColor="#ffd590" result="s">
            <fePointLight x="160" y="140" z="300" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceGraphic" operator="arithmetic" k1="0" k2="0.7" k3="1" k4="0" />
        </filter>
        <radialGradient id={`rg${id}`} cx="40%" cy="35%" r="80%">
          <stop offset="0" stopColor="#b8651a" />
          <stop offset=".5" stopColor="#6a300a" />
          <stop offset="1" stopColor="#1a0903" />
        </radialGradient>
      </defs>
      <rect x="-120" y="-120" width="840" height="840" fill={`url(#rg${id})`} filter={`url(#r${id})`} />
    </Frame>
  );
}

/** Incense haze: soft luminous smoke on transparent ground. */
export function SmokeTexture({ className, seed = 14 }: TexProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Frame className={className}>
      <defs>
        <filter id={`s${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves="4" seed={seed} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .95  0 0 0 0 .9  0 0 0 0 .82  1.6 0 0 0 -0.78" />
        </filter>
      </defs>
      <rect width="600" height="600" filter={`url(#s${id})`} />
    </Frame>
  );
}
