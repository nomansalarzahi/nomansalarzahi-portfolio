// ربات شناور: SVG، حالت‌ها و انیمیشن‌ها از طراحی اصلی
import { contacts } from "../data/site.js";
import {
  faInstagram,
  faTelegram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
const CSS = String.raw`
    /* Smooth Floating Physics */
    @keyframes floatBody {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-14px);
      }
    }
 
    @keyframes floatShadow {
      0%, 100% {
        transform: scale(1);
        opacity: 0.58;
      }
      50% {
        transform: scale(0.84);
        opacity: 0.3;
      }
    }
 
    @keyframes handBobLeft {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
      50% { transform: translate(-2px, -6px) rotate(-3deg); }
    }
 
    @keyframes handBobRight {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
      50% { transform: translate(2px, -6px) rotate(3deg); }
    }
 
    @keyframes pulseCore {
      0%, 100% { opacity: 0.85; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.12); }
    }
 
    @keyframes waveHandRight {
      0%, 100% { transform: translate(0px, -22px) rotate(-18deg); }
      25% { transform: translate(6px, -28px) rotate(8deg); }
      50% { transform: translate(2px, -26px) rotate(-16deg); }
      75% { transform: translate(8px, -28px) rotate(12deg); }
    }
 
    @keyframes bouncePop {
      0% { transform: scale(1); }
      30% { transform: scale(1.06, 0.94); }
      60% { transform: scale(0.97, 1.04); }
      100% { transform: scale(1); }
    }
 
    @keyframes zzzFloat1 {
      0% { opacity: 0; transform: translate(0, 12px) scale(0.7); }
      25% { opacity: 0.95; }
      100% { opacity: 0; transform: translate(18px, -32px) scale(1.15); }
    }
 
    @keyframes scanLineMove {
      0% { transform: translateX(-56px); opacity: 0.2; }
      50% { transform: translateX(56px); opacity: 0.95; }
      100% { transform: translateX(-56px); opacity: 0.2; }
    }
 
    .robot-float-group {
      animation: floatBody 4.2s ease-in-out infinite;
      transform-origin: center center;
    }
 
    .robot-shadow {
      animation: floatShadow 4.2s ease-in-out infinite;
      transform-origin: 200px 355px;
    }
 
    .robot-pop {
      animation: bouncePop 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      transform-origin: 200px 210px;
    }
 
    #handLeftGroup {
      transform-origin: 96px 245px;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
      animation: handBobLeft 3.6s ease-in-out infinite;
    }
 
    #handRightGroup {
      transform-origin: 304px 245px;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
      animation: handBobRight 3.8s ease-in-out infinite 0.3s;
    }
 
    /* Mood hand gestures */
    .mood-happy #handLeftGroup {
      animation: none;
      transform: translate(-4px, -24px) rotate(-18deg);
    }
    .mood-happy #handRightGroup {
      animation: waveHandRight 0.9s ease-in-out infinite;
    }
 
    .mood-surprised #handLeftGroup {
      animation: none;
      transform: translate(32px, -44px) rotate(36deg);
    }
    .mood-surprised #handRightGroup {
      animation: none;
      transform: translate(-32px, -44px) rotate(-36deg);
    }
 
    .mood-shy #handLeftGroup {
      animation: none;
      transform: translate(22px, -32px) rotate(28deg);
    }
    .mood-shy #handRightGroup {
      animation: none;
      transform: translate(-22px, -32px) rotate(-28deg);
    }
 
    .mood-excited #handLeftGroup {
      animation: none;
      transform: translate(-8px, -36px) rotate(-32deg);
    }
    .mood-excited #handRightGroup {
      animation: none;
      transform: translate(8px, -36px) rotate(32deg);
    }
 
    .mood-wink #handRightGroup {
      animation: waveHandRight 1.1s ease-in-out infinite;
    }
 
    .mood-sleepy #handLeftGroup {
      animation: none;
      transform: translate(4px, 14px) rotate(10deg);
    }
    .mood-sleepy #handRightGroup {
      animation: none;
      transform: translate(-4px, 14px) rotate(-10deg);
    }
 
    .mood-thinking #handRightGroup {
      animation: none;
      transform: translate(-26px, -38px) rotate(-25deg);
    }
 
    /* Sleepy Zzz */
    .zzz-text {
      opacity: 0;
      pointer-events: none;
    }
    .mood-sleepy .zzz-1 {
      animation: zzzFloat1 2.4s ease-out infinite;
    }
    .mood-sleepy .zzz-2 {
      animation: zzzFloat1 2.4s ease-out infinite 0.8s;
    }
    .mood-sleepy .zzz-3 {
      animation: zzzFloat1 2.4s ease-out infinite 1.6s;
    }
 
    /* Scan line */
    .scan-bar {
      opacity: 0;
      pointer-events: none;
    }
    .mood-thinking .scan-bar {
      opacity: 1;
      animation: scanLineMove 1.8s ease-in-out infinite;
    }
 
    /* Core indicator */
    .chest-core-glow {
      transform-origin: 200px 268px;
      animation: pulseCore 2.6s ease-in-out infinite;
      transition: fill 0.4s ease;
    }
.eye-group { transition: transform .2s cubic-bezier(.22,1,.36,1), opacity .2s; }
.bot-btn { position: fixed; left: 4px; bottom: 0; width: 164px; height: 164px; z-index: 20; padding: 0; border: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.bot-btn svg { width: 100%; height: 100%; overflow: visible; }
.bot-panel { position: fixed; left: 16px; bottom: 166px; z-index: 20; display: flex; flex-direction: column; width: min(23rem, calc(100vw - 32px)); height: min(36rem, calc(100vh - 186px)); height: min(36rem, calc(100dvh - 186px)); overflow: hidden; background: #0e161b; color: #f2f0e9; border: 1px solid #30434a; border-radius: 12px; box-shadow: 0 18px 40px rgb(0 0 0 / .45); font-size: .92rem; }
.bot-panel[hidden], .tg-moods[hidden] { display: none; }
.bot-panel button { font: inherit; color: inherit; cursor: pointer; }
.tg-head { display: flex; align-items: center; gap: .6rem; padding: .55rem .8rem; background: #182630; }
.tg-avatar { display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%; background: #00d1b2; font-size: 1.3rem; }
.tg-name { flex: 1; line-height: 1.5; }
.tg-name small { display: block; color: #00d1b2; }
.tg-icon { background: none; border: 0; width: 2rem; height: 2rem; border-radius: 50%; }
.tg-icon:hover { background: #263943; }
.tg-body { position: relative; flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: .5rem; padding: .8rem; background: radial-gradient(#1b2b33 1px, transparent 1px) 0 0 / 18px 18px; }
.tg-msg { flex-shrink: 0; max-width: 86%; padding: .45rem .75rem .25rem; border-radius: 14px; line-height: 1.85; animation: tg-in .25s ease-out; }
.tg-msg p { white-space: pre-line; }
.tg-msg time { display: block; text-align: end; font-size: .7rem; opacity: .6; }
.tg-bot { align-self: flex-end; background: #1f3039; border-bottom-left-radius: 4px; }
.tg-user { align-self: flex-start; background: #0d5c50; border-bottom-right-radius: 4px; }
[dir="ltr"] .tg-bot { align-self: flex-start; }
[dir="ltr"] .tg-user { align-self: flex-end; }
[dir="ltr"] .tg-bot { border-radius: 14px 14px 14px 4px; }
[dir="ltr"] .tg-user { border-radius: 14px 14px 4px 14px; }
[dir="rtl"] .tg-bot { border-radius: 14px 14px 14px 4px; }
[dir="rtl"] .tg-user { border-radius: 14px 14px 4px 14px; }
.tg-typing { display: flex; gap: 4px; padding: .8rem .9rem; }
.tg-typing i { width: 7px; height: 7px; border-radius: 50%; background: #aab8b5; animation: tg-dot 1s infinite; }
.tg-typing i:nth-child(2) { animation-delay: .15s; }
.tg-typing i:nth-child(3) { animation-delay: .3s; }
.tg-social { display: flex; gap: .5rem; margin: .5rem 0; }
.tg-social a { display: grid; place-items: center; width: 2.6rem; height: 2.6rem; border-radius: 50%; background: #2b424d; transition: background-color .2s, transform .2s; }
.tg-social a:hover { background: #00d1b2; color: #081312; transform: translateY(-2px); }
.tg-social svg { width: 1.25rem; height: 1.25rem; fill: currentColor; }
.tg-keys { display: grid; grid-template-columns: 1fr 1fr; gap: .35rem; padding: .5rem; background: #182630; }
.tg-keys button { background: #263943; border: 0; border-radius: 8px; padding: .4rem .5rem; line-height: 1.6; font-size: .82rem; }
.tg-keys button:hover { background: #31505c; }
.tg-keys button:disabled { opacity: .5; cursor: wait; }
.tg-moods { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: .25rem; padding: .4rem; background: #182630; }
.tg-moods button { background: none; border: 1px solid #30434a; border-radius: 8px; padding: .1rem .4rem; }
.tg-moods button[aria-pressed="true"] { border-color: #00d1b2; }
.tg-moods small { width: 100%; text-align: center; color: #aab8b5; }
@keyframes tg-in { from { opacity: 0; transform: translateY(8px); } }
@keyframes tg-dot { 50% { transform: translateY(-4px); opacity: .5; } }
@media (max-width: 45rem) { .bot-btn { width: 124px; height: 124px; } .bot-panel { left: 8px; bottom: 128px; width: calc(100vw - 16px); height: calc(100vh - 148px); height: calc(100dvh - 148px); } .inner main { padding-bottom: 6rem; } }
@media (prefers-reduced-motion: reduce) { .bot-btn *, .bot-panel * { animation: none !important; transition: none !important; } }
`;

const SVG = String.raw`<svg id="titaniumRobotSvg" viewBox="0 0 400 400" class="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <!-- Brushed Titanium Body Gradients -->
            <linearGradient id="titaniumHead" x1="15%" y1="8%" x2="88%" y2="95%">
              <stop offset="0%" stop-color="#f8fafc" />
              <stop offset="16%" stop-color="#d7dee7" />
              <stop offset="38%" stop-color="#9ca6b5" />
              <stop offset="62%" stop-color="#cfd6df" />
              <stop offset="82%" stop-color="#7c8798" />
              <stop offset="100%" stop-color="#4b5563" />
            </linearGradient>
 
            <linearGradient id="titaniumRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
              <stop offset="30%" stop-color="#cbd5e1" stop-opacity="0.4" />
              <stop offset="70%" stop-color="#64748b" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#f1f5f9" stop-opacity="0.7" />
            </linearGradient>
 
            <linearGradient id="titaniumTorso" x1="12%" y1="10%" x2="88%" y2="92%">
              <stop offset="0%" stop-color="#f1f5f9" />
              <stop offset="22%" stop-color="#bcc5d1" />
              <stop offset="48%" stop-color="#8b95a5" />
              <stop offset="72%" stop-color="#b4becb" />
              <stop offset="100%" stop-color="#475569" />
            </linearGradient>
 
            <linearGradient id="titaniumDarkJoint" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#4b5563" />
              <stop offset="45%" stop-color="#1f2937" />
              <stop offset="100%" stop-color="#0f172a" />
            </linearGradient>
 
            <linearGradient id="earPodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e2e8f0" />
              <stop offset="40%" stop-color="#8e99a8" />
              <stop offset="80%" stop-color="#475569" />
              <stop offset="100%" stop-color="#1e293b" />
            </linearGradient>
 
            <!-- Hand metallic gradient -->
            <radialGradient id="titaniumHand" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#f8fafc" />
              <stop offset="35%" stop-color="#cbd5e1" />
              <stop offset="72%" stop-color="#7c8798" />
              <stop offset="100%" stop-color="#334155" />
            </radialGradient>
 
            <!-- Deep Smoked Black OLED Curved Glass Visor -->
            <radialGradient id="oledGlass" cx="48%" cy="34%" r="68%">
              <stop offset="0%" stop-color="#1e293b" />
              <stop offset="35%" stop-color="#0c111a" />
              <stop offset="75%" stop-color="#05070c" />
              <stop offset="100%" stop-color="#020305" />
            </radialGradient>
 
            <!-- Curved Glass Specular Highlights -->
            <linearGradient id="glassReflectionTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32" />
              <stop offset="45%" stop-color="#bae6fd" stop-opacity="0.08" />
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
            </linearGradient>
 
            <linearGradient id="glassReflectionSide" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
            </linearGradient>
 
            <!-- Floor Floating Shadow -->
            <radialGradient id="floorShadowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.65" />
              <stop offset="55%" stop-color="#020617" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#020617" stop-opacity="0" />
            </radialGradient>
 
            <!-- Ambient glow under chin/neck -->
            <radialGradient id="neckAO" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stop-color="#000000" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#000000" stop-opacity="0" />
            </radialGradient>
 
            <!-- Subtle brushed metal horizontal micro-grain pattern -->
            <pattern id="brushedMetal" width="40" height="4" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0.8" x2="40" y2="0.8" stroke="#ffffff" stroke-opacity="0.06" stroke-width="0.6" />
              <line x1="0" y1="2.4" x2="40" y2="2.4" stroke="#000000" stroke-opacity="0.07" stroke-width="0.5" />
            </pattern>
 
            <!-- OLED Dot Matrix / Pixel Scanline Texture -->
            <pattern id="oledMatrix" width="5" height="5" patternUnits="userSpaceOnUse">
              <circle cx="2.5" cy="2.5" r="0.65" fill="#38bdf8" fill-opacity="0.06" />
            </pattern>
 
            <!-- Glowing Eye Bloom Filter -->
            <filter id="cyanBloom" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5.5" result="blur1" />
              <feGaussianBlur stdDeviation="11" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
 
            <!-- Soft Drop Shadow for Depth -->
            <filter id="softDepth" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000000" flood-opacity="0.45" />
            </filter>
 
            <!-- Visor Clip Path -->
            <clipPath id="visorClip">
              <rect x="118" y="106" width="164" height="106" rx="44" ry="44" />
            </clipPath>
 
            <!-- Blush Cheek Gradient -->
            <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fb7185" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#f43f5e" stop-opacity="0" />
            </radialGradient>
 
            <!-- Scan bar gradient -->
            <linearGradient id="scanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0" />
              <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.85" />
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
            </linearGradient>
          </defs>
 
          <!-- Floating Shadow beneath Robot -->
          <ellipse class="robot-shadow" cx="200" cy="355" rx="76" ry="15" fill="url(#floorShadowGrad)" />
 
          <!-- Floating Body Master Wrapper -->
          <g class="robot-float-group">
            <g id="robotBounceWrapper">
 
              <!-- ===== TORSO & CHEST CORE ===== -->
              <g id="torsoGroup" filter="url(#softDepth)">
                <!-- Neck collar / dark gimbal ring -->
                <rect x="174" y="218" width="52" height="22" rx="9" fill="url(#titaniumDarkJoint)" />
                <ellipse cx="200" cy="222" rx="26" ry="7" fill="#0f172a" />
 
                <!-- Lower hovering thruster base ring -->
                <ellipse cx="200" cy="305" rx="34" ry="11" fill="url(#titaniumDarkJoint)" />
                <ellipse id="thrusterGlow" cx="200" cy="307" rx="22" ry="6" fill="#22d3ee" opacity="0.65" filter="url(#cyanBloom)" />
 
                <!-- Main Sleek Contoured Titanium Torso -->
                <path d="M142 246 C142 226, 258 226, 258 246 L248 292 C243 310, 224 316, 200 316 C176 316, 157 310, 152 292 Z"
                      fill="url(#titaniumTorso)" stroke="url(#titaniumRim)" stroke-width="1.2" />
 
                <!-- Brushed texture overlay on torso -->
                <path d="M142 246 C142 226, 258 226, 258 246 L248 292 C243 310, 224 316, 200 316 C176 316, 157 310, 152 292 Z"
                      fill="url(#brushedMetal)" />
 
                <!-- Ambient Occlusion under Head/Chin -->
                <ellipse cx="200" cy="238" rx="44" ry="14" fill="url(#neckAO)" />
 
                <!-- Hairline metallic panel seams on torso -->
                <path d="M164 242 C164 268, 174 294, 184 313" fill="none" stroke="#334155" stroke-opacity="0.45" stroke-width="1" />
                <path d="M236 242 C236 268, 226 294, 216 313" fill="none" stroke="#334155" stroke-opacity="0.45" stroke-width="1" />
                <path d="M150 264 Q200 280 250 264" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="0.8" />
 
                <!-- Subtle side micro-screws -->
                <circle cx="155" cy="252" r="1.4" fill="#334155" />
                <circle cx="245" cy="252" r="1.4" fill="#334155" />
 
                <!-- Chest Core Glass Emblem -->
                <circle cx="200" cy="268" r="14" fill="url(#titaniumDarkJoint)" stroke="#cbd5e1" stroke-opacity="0.35" stroke-width="1" />
                <circle cx="200" cy="268" r="9.5" fill="#05080f" />
                <circle id="chestCoreGlow" class="chest-core-glow" cx="200" cy="268" r="6" fill="#22d3ee" filter="url(#cyanBloom)" />
                <circle cx="200" cy="268" r="2.8" fill="#ecfeff" opacity="0.9" />
              </g>
 
              <!-- ===== LEFT ARTICULATED FLOATING HAND ===== -->
              <g id="handLeftGroup" filter="url(#softDepth)">
                <!-- Shoulder floating socket -->
                <circle cx="122" cy="254" r="9" fill="url(#titaniumDarkJoint)" opacity="0.85" />
                <circle cx="122" cy="254" r="4" fill="#22d3ee" opacity="0.55" />
                <!-- Sculpted Cute Titanium Hand/Mitten -->
                <path d="M112 248 C104 238, 86 242, 82 256 C78 271, 86 286, 98 286 C109 286, 118 274, 118 260 Z"
                      fill="url(#titaniumHand)" stroke="url(#titaniumRim)" stroke-width="1" />
                <!-- Thumb nub -->
                <ellipse cx="114" cy="256" rx="5.5" ry="9" transform="rotate(-24 114 256)" fill="url(#titaniumHand)" stroke="#e2e8f0" stroke-opacity="0.4" stroke-width="0.7" />
                <!-- Inner dark pad -->
                <ellipse cx="98" cy="266" rx="8" ry="10" fill="#1e293b" opacity="0.3" />
                <!-- Hand accent light -->
                <circle cx="96" cy="265" r="2.5" fill="#22d3ee" opacity="0.75" />
              </g>
 
              <!-- ===== RIGHT ARTICULATED FLOATING HAND ===== -->
              <g id="handRightGroup" filter="url(#softDepth)">
                <!-- Shoulder floating socket -->
                <circle cx="278" cy="254" r="9" fill="url(#titaniumDarkJoint)" opacity="0.85" />
                <circle cx="278" cy="254" r="4" fill="#22d3ee" opacity="0.55" />
                <!-- Sculpted Cute Titanium Hand/Mitten -->
                <path d="M288 248 C296 238, 314 242, 318 256 C322 271, 314 286, 302 286 C291 286, 282 274, 282 260 Z"
                      fill="url(#titaniumHand)" stroke="url(#titaniumRim)" stroke-width="1" />
                <!-- Thumb nub -->
                <ellipse cx="286" cy="256" rx="5.5" ry="9" transform="rotate(24 286 256)" fill="url(#titaniumHand)" stroke="#e2e8f0" stroke-opacity="0.4" stroke-width="0.7" />
                <!-- Inner dark pad -->
                <ellipse cx="302" cy="266" rx="8" ry="10" fill="#1e293b" opacity="0.3" />
                <!-- Hand accent light -->
                <circle cx="304" cy="265" r="2.5" fill="#22d3ee" opacity="0.75" />
              </g>
 
              <!-- ===== HEAD GROUP (TRACKS MOUSE WITH PARALLAX) ===== -->
              <g id="headTiltGroup" filter="url(#softDepth)">
 
                <!-- Left Metallic Ear / Antenna Pod -->
                <g id="earLeft">
                  <rect x="82" y="138" width="22" height="44" rx="10" fill="url(#earPodGrad)" stroke="url(#titaniumRim)" stroke-width="0.9" />
                  <rect x="78" y="147" width="7" height="26" rx="3.5" fill="#1e293b" />
                  <rect id="earGlowLeft" x="79.5" y="152" width="3" height="16" rx="1.5" fill="#22d3ee" filter="url(#cyanBloom)" />
                  <!-- Tiny antenna tip -->
                  <line x1="92" y1="138" x2="92" y2="118" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" />
                  <circle id="antennaTipLeft" cx="92" cy="115" r="4.5" fill="#22d3ee" filter="url(#cyanBloom)" />
                </g>
 
                <!-- Right Metallic Ear / Antenna Pod -->
                <g id="earRight">
                  <rect x="296" y="138" width="22" height="44" rx="10" fill="url(#earPodGrad)" stroke="url(#titaniumRim)" stroke-width="0.9" />
                  <rect x="315" y="147" width="7" height="26" rx="3.5" fill="#1e293b" />
                  <rect id="earGlowRight" x="317.5" y="152" width="3" height="16" rx="1.5" fill="#22d3ee" filter="url(#cyanBloom)" />
                </g>
 
                <!-- Outer Brushed Titanium Squircle Helmet -->
                <rect x="98" y="84" width="204" height="148" rx="64" ry="64" fill="url(#titaniumHead)" stroke="url(#titaniumRim)" stroke-width="1.6" />
                <rect x="98" y="84" width="204" height="148" rx="64" ry="64" fill="url(#brushedMetal)" />
 
                <!-- Top specular crown rim highlight -->
                <path d="M138 92 C170 84, 230 84, 262 92" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.72" />
 
                <!-- Subtle chamfered hairline seam on helmet top -->
                <path d="M132 106 C158 95, 242 95, 268 106" fill="none" stroke="#334155" stroke-opacity="0.35" stroke-width="0.9" />
 
                <!-- Recessed Metallic Bezel around Glass Visor -->
                <rect x="113" y="101" width="174" height="116" rx="48" ry="48" fill="#1e293b" stroke="#94a3b8" stroke-opacity="0.4" stroke-width="1.2" />
 
                <!-- Deep Smoked Black Curved OLED Glass Visor -->
                <rect x="118" y="106" width="164" height="106" rx="44" ry="44" fill="url(#oledGlass)" />
 
                <!-- Elements clipped cleanly inside OLED glass -->
                <g clip-path="url(#visorClip)">
                  <!-- Dot-Matrix Pixel Grid overlay -->
                  <rect x="118" y="106" width="164" height="106" fill="url(#oledMatrix)" />
 
                  <!-- Scan bar for thinking mode -->
                  <rect class="scan-bar" x="180" y="106" width="38" height="106" fill="url(#scanGrad)" />
 
                  <!-- Cute Blushing Cheeks (visible in shy / happy / excited) -->
                  <ellipse id="cheekLeft" cx="144" cy="182" rx="16" ry="9" fill="url(#blushGrad)" opacity="0" style="transition: opacity 0.35s ease;" />
                  <ellipse id="cheekRight" cx="256" cy="182" rx="16" ry="9" fill="url(#blushGrad)" opacity="0" style="transition: opacity 0.35s ease;" />
 
                  <!-- Eyes Container (parallax tracks cursor) -->
                  <g id="eyesParallaxGroup" filter="url(#cyanBloom)">
                    <!-- Dynamic SVG Eyes injected & updated by JS -->
                    <g id="eyeLeftSlot" class="eye-group"></g>
                    <g id="eyeRightSlot" class="eye-group"></g>
                    <g id="mouthSlot" class="eye-group"></g>
                  </g>
 
                  <!-- Top Curved Glass Specular Reflection -->
                  <path d="M126 122 C152 104, 248 104, 274 122 C268 140, 132 140, 126 122 Z" fill="url(#glassReflectionTop)" />
 
                  <!-- Diagonal Subtle Glass Sheen -->
                  <path d="M118 106 L166 106 L132 212 L118 212 Z" fill="url(#glassReflectionSide)" opacity="0.65" />
 
                  <!-- Bottom inner glass bounce rim -->
                  <path d="M144 206 Q200 214 256 206" fill="none" stroke="#38bdf8" stroke-opacity="0.22" stroke-width="2" />
                </g>
 
                <!-- Tiny mic/sensor dots on chin bezel -->
                <circle cx="192" cy="224" r="1.4" fill="#334155" />
                <circle cx="200" cy="224" r="1.4" fill="#334155" />
                <circle cx="208" cy="224" r="1.4" fill="#334155" />
 
                <!-- Floating Sleepy Zzz -->
                <g fill="#7dd3fc" font-family="Vazirmatn, sans-serif" font-weight="700" filter="url(#cyanBloom)">
                  <text class="zzz-text zzz-1" x="282" y="102" font-size="16">Z</text>
                  <text class="zzz-text zzz-2" x="298" y="88" font-size="21">Z</text>
                  <text class="zzz-text zzz-3" x="314" y="72" font-size="14">z</text>
                </g>
              </g>
            </g>
          </g>
        </svg>`;

// سؤال‌ها و جواب‌ها: برای افزودن، یک مورد جدید بنویس
const QA = [
  [
    "هوش مصنوعی چطور کار می‌کند؟",
    `هوش مصنوعی امروزی بیشتر بر پایه‌ی «یادگیری ماشین» است. به‌جای اینکه برنامه‌نویس همه‌ی قانون‌ها را یکی‌یکی بنویسد، به مدل تعداد بسیار زیادی مثال نشان داده می‌شود تا الگوها را خودش پیدا کند.
 
۱. داده: متن، عکس یا صدا جمع‌آوری می‌شود.
۲. آموزش: مدل حدس می‌زند، خطایش سنجیده می‌شود و عددهای داخلی‌اش کمی اصلاح می‌شوند. این کار بارها و بارها تکرار می‌شود.
۳. استفاده: مدل آموزش‌دیده روی ورودی تازه پیش‌بینی می‌کند.
 
مدل‌های گفت‌وگو، متن را تکه‌تکه می‌سازند و هر بار محتمل‌ترین ادامه‌ها را می‌سنجند. برای همین روان می‌نویسند، اما ممکن است اشتباه کنند. پاسخ‌های مهم را همیشه بررسی کن.`,
  ],
    ["نعمان کیست؟", `نعمان سالارزهی متولد ۱۳۸۴ از استان سیستان و بلوچستان است.

مسیرش را از آیولرن (aiolearn) شروع کرد و با دوره‌های پارک علم و فناوری و CS50x ادامه داد. با JavaScript و Python به‌سوی توسعه‌دهنده‌ی فول‌استک شدن حرکت می‌کند و از هوش مصنوعی در رشد پروژه‌هایش کمک می‌گیرد.`],
  ["برنامه‌نویسی را از کجا شروع کنم؟", `🔹 مرحله ۱: مبانی برنامه‌نویسی
• برنامه‌نویسی چیست؟
• الگوریتم و فلوچارت
• متغیرها (Variables)
• انواع داده‌ها (Data Types)
• ورودی و خروجی (Input / Output)
• عملگرهای ریاضی، مقایسه‌ای و منطقی
• دستورات شرطی (If / Else)
• حلقه‌ها (Loops)
• توابع (Functions)

🔹 مرحله ۲: انتخاب زبان
پیشنهاد برای شروع: Python
• آشنایی با کتابخانه‌ها
• کار با فایل‌ها
• مدیریت خطاها
• برنامه‌نویسی شیءگرا (OOP)

🔹 مرحله ۳: ابزارها
• VS Code
• Git و GitHub
• ترمینال (Terminal)
• آشنایی با محیط توسعه (IDE)

🔹 مرحله ۴: انتخاب مسیر تخصصی
• وب Front-End: HTML, CSS, JavaScript
• وب Back-End: Python, Django, FastAPI
• هوش مصنوعی: Python, NumPy, Pandas
• اپلیکیشن موبایل: Flutter, Dart
• برنامه‌ی دسکتاپ: Python, PyQt
• امنیت سایبری: Linux, Networking, Python

🔹 مرحله ۵: پایگاه داده
• SQL، SQLite، MySQL، PostgreSQL
• طراحی و مدیریت دیتابیس

🔹 مرحله ۶: پروژه‌ی واقعی
۱. ماشین‌حساب
۲. دفترچه‌ی مخاطبین
۳. سیستم مدیریت کاربران
۴. وب‌سایت شخصی
۵. فروشگاه اینترنتی
۶. ربات پیام‌رسان
۷. سیستم مدیریت اطلاعات

🔹 مرحله ۷: ورود به بازار کار
• ساخت نمونه‌کار (Portfolio)
• فعالیت در GitHub
• انجام پروژه‌های واقعی
• کار با مشتری
• کسب درآمد از برنامه‌نویسی`],
  [
    "برنامه‌نویسی را از کجا شروع کنم؟",
    `۱. یک هدف کوچک انتخاب کن: صفحه‌ی وب، ربات یا یک ابزار ساده.
۲. یک زبان انتخاب کن: برای وب HTML، CSS و JavaScript؛ برای شروع عمومی Python.
۳. مفاهیم پایه را یاد بگیر: متغیر، شرط، حلقه و تابع.
۴. از همان روزهای اول چیزی بساز، حتی خیلی کوچک.
۵. با Git کارهایت را ذخیره کن.
 
دوره‌ی CS50x شروع خوبی برای فهم پایه‌های علوم کامپیوتر است. هر روز کمی تمرین، بهتر از یک روز طولانی در هفته است.`,
  ],
  ["چطور با نعمان در ارتباط باشم؟", "خوشحال می‌شوم پیام بدهی!", "contact"],
];

const ICONS = {
  normal: "😊",
  happy: "😄",
  surprised: "😲",
  shy: "🤭",
  wink: "😉",
  excited: "😍",
  sleepy: "😴",
  thinking: "🤔",
};

document.head.append(
  Object.assign(document.createElement("style"), { textContent: CSS }),
);
document.body.insertAdjacentHTML(
  "beforeend",
  `
  <div class="bot-panel" id="bot-panel" role="dialog" aria-label="ربات راهنما" hidden>
    <div class="tg-head">
      <span class="tg-avatar" aria-hidden="true">🤖</span>
      <div class="tg-name"><strong>ربات راهنما</strong><small id="tg-status">آنلاین</small></div>
      <button type="button" class="tg-icon" id="tg-mood" aria-label="حالت‌های من">🙂</button>
      <button type="button" class="tg-icon" id="tg-new" aria-label="گفت‌وگوی جدید">↻</button>
      <button type="button" class="tg-icon" id="bot-close" aria-label="بستن">✕</button>
    </div>
    <div class="tg-body" aria-live="polite"></div>
    <div class="bot-moods tg-moods" hidden><small id="bot-status"></small></div>
    <div class="tg-keys"></div>
  </div>
  <button class="bot-btn" type="button" aria-label="ربات راهنما" aria-expanded="false" aria-controls="bot-panel">${SVG}</button>`,
);

const $ = (s) => document.querySelector(s);
const button = $(".bot-btn"),
  panel = $("#bot-panel"),
  chat = $(".tg-body");
const svg = $("#titaniumRobotSvg");
const still = matchMedia("(prefers-reduced-motion: reduce)");

const MOODS = {
  normal: {
    label: "عادی",
    color: "#22d3ee",
    coreColor: "#22d3ee",
    blush: 0,
    renderEyes: (c, isBlinking) => {
      if (isBlinking) {
        return {
          left: `<rect x="148" y="156" width="32" height="5" rx="2.5" fill="${c}" />`,
          right: `<rect x="220" y="156" width="32" height="5" rx="2.5" fill="${c}" />`,
          mouth: "",
        };
      }
      return {
        left: `<rect x="150" y="138" width="28" height="36" rx="14" fill="${c}" /><circle cx="159" cy="147" r="4" fill="#ecfeff" opacity="0.85" />`,
        right: `<rect x="222" y="138" width="28" height="36" rx="14" fill="${c}" /><circle cx="231" cy="147" r="4" fill="#ecfeff" opacity="0.85" />`,
        mouth: `<path d="M192 184 Q200 189 208 184" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="0.7" />`,
      };
    },
  },
  happy: {
    label: "خوشحال و خندان",
    color: "#34d399",
    coreColor: "#34d399",
    blush: 0.45,
    renderEyes: (c) => ({
      left: `<path d="M148 164 Q164 134 180 164" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round" />`,
      right: `<path d="M220 164 Q236 134 252 164" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round" />`,
      mouth: `<path d="M188 182 Q200 194 212 182" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" />`,
    }),
  },
  surprised: {
    label: "متعجب",
    color: "#fbbf24",
    coreColor: "#fbbf24",
    blush: 0,
    renderEyes: (c) => ({
      left: `<circle cx="164" cy="154" r="17" fill="${c}" /><circle cx="159" cy="148" r="5" fill="#fffbeb" opacity="0.9" />`,
      right: `<circle cx="236" cy="154" r="17" fill="${c}" /><circle cx="231" cy="148" r="5" fill="#fffbeb" opacity="0.9" />`,
      mouth: `<circle cx="200" cy="186" r="6" fill="none" stroke="${c}" stroke-width="3.5" />`,
    }),
  },
  shy: {
    label: "خجالتی",
    color: "#f472b6",
    coreColor: "#f472b6",
    blush: 0.95,
    renderEyes: (c) => ({
      left: `<path d="M150 156 Q164 166 178 156" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round" />`,
      right: `<path d="M222 156 Q236 166 250 156" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round" />`,
      mouth: `<path d="M192 184 Q196 188 200 184 Q204 188 208 184" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" />`,
    }),
  },
  wink: {
    label: "چشمک",
    color: "#38bdf8",
    coreColor: "#38bdf8",
    blush: 0.3,
    renderEyes: (c) => ({
      left: `<rect x="150" y="138" width="28" height="36" rx="14" fill="${c}" /><circle cx="159" cy="147" r="4" fill="#ecfeff" opacity="0.85" />`,
      right: `<path d="M220 158 Q236 144 252 158" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" />`,
      mouth: `<path d="M190 184 Q202 191 212 182" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" />`,
    }),
  },
  excited: {
    label: "عاشق / ذوق‌زده",
    color: "#fb7185",
    coreColor: "#fb7185",
    blush: 0.85,
    renderEyes: (c) => ({
      left: `<path d="M164 170 C164 170 144 156 144 143 C144 135 154 132 164 141 C174 132 184 135 184 143 C184 156 164 170 164 170 Z" fill="${c}" />`,
      right: `<path d="M236 170 C236 170 216 156 216 143 C216 135 226 132 236 141 C246 132 256 135 256 143 C256 156 236 170 236 170 Z" fill="${c}" />`,
      mouth: `<path d="M190 184 Q200 193 210 184" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" />`,
    }),
  },
  sleepy: {
    label: "خواب‌آلود",
    color: "#60a5fa",
    coreColor: "#3b82f6",
    blush: 0,
    renderEyes: (c) => ({
      left: `<path d="M150 160 Q164 166 178 160" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity="0.65" />`,
      right: `<path d="M222 160 Q236 166 250 160" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity="0.65" />`,
      mouth: `<ellipse cx="200" cy="186" rx="4" ry="3" fill="${c}" opacity="0.55" />`,
    }),
  },
  thinking: {
    label: "اسکن / متفکر",
    color: "#a78bfa",
    coreColor: "#a78bfa",
    blush: 0,
    renderEyes: (c) => ({
      left: `<rect x="148" y="144" width="32" height="22" rx="8" fill="${c}" /><circle cx="164" cy="155" r="4" fill="#f5f3ff" />`,
      right: `<rect x="220" y="148" width="32" height="14" rx="7" fill="${c}" />`,
      mouth: `<line x1="191" y1="185" x2="209" y2="185" stroke="${c}" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />`,
    }),
  },
};

let currentMood = "normal",
  isBlinking = false;
let moodTimer, idleTimer, sleepTimer, answerTimer;
const socialIcons = {
  email: faEnvelope,
  instagram: faInstagram,
  telegram: faTelegram,
  linkedin: faLinkedinIn,
};

function applyMood(name, pop = false) {
  const cfg = MOODS[name];
  currentMood = name;
  Object.keys(MOODS).forEach((k) =>
    svg.classList.toggle(`mood-${k}`, k === name),
  );
  [
    "chestCoreGlow",
    "thrusterGlow",
    "earGlowLeft",
    "earGlowRight",
    "antennaTipLeft",
  ].forEach((id) => $(`#${id}`).setAttribute("fill", cfg.coreColor));
  $("#cheekLeft").style.opacity = $("#cheekRight").style.opacity = cfg.blush;
  const face = cfg.renderEyes(cfg.color, isBlinking);
  $("#eyeLeftSlot").innerHTML = face.left;
  $("#eyeRightSlot").innerHTML = face.right;
  $("#mouthSlot").innerHTML = face.mouth;
  $("#bot-status").textContent = `حالت: ${cfg.label}`;
  document
    .querySelectorAll(".bot-moods button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.mood === name));
  if (pop) {
    const wrap = $("#robotBounceWrapper");
    wrap.classList.remove("robot-pop");
    void wrap.getBoundingClientRect();
    wrap.classList.add("robot-pop");
  }
}

// یک حالت را نشان بده و بعد به حالت عادی برگرد
function react(name, ms = 2200) {
  clearTimeout(moodTimer);
  applyMood(name, true);
  moodTimer = setTimeout(() => applyMood("normal"), ms);
}

function resetIdle() {
  clearInterval(idleTimer);
  clearTimeout(sleepTimer);
  idleTimer = setInterval(() => {
    const playful = ["happy", "wink", "thinking", "shy"];
    if (currentMood === "normal")
      react(playful[Math.floor(Math.random() * playful.length)]);
  }, 14000);
  sleepTimer = setTimeout(() => {
    clearInterval(idleTimer);
    clearTimeout(moodTimer);
    applyMood("sleepy");
  }, 45000);
}

function wake() {
  if (currentMood === "sleepy") react("surprised", 1200);
  resetIdle();
}

(function blink() {
  setTimeout(
    () => {
      if (currentMood === "normal") {
        isBlinking = true;
        applyMood("normal");
        setTimeout(() => {
          isBlinking = false;
          if (currentMood === "normal") applyMood("normal");
        }, 130);
      }
      blink();
    },
    2600 + Math.random() * 3400,
  );
})();

function toggle(open) {
  panel.hidden = !open;
  button.setAttribute("aria-expanded", open);
  react(open ? "excited" : "wink", 1600);
}
button.addEventListener("click", () => {
  toggle(panel.hidden);
  resetIdle();
});
$("#bot-close").addEventListener("click", () => {
  toggle(false);
  button.focus();
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !panel.hidden) {
    toggle(false);
    button.focus();
  }
});
button.addEventListener("pointerenter", () => {
  if (panel.hidden && currentMood === "normal") react("happy");
});

function addMessage(who, text) {
  const message = document.createElement("div");
  message.className = `tg-msg tg-${who}`;
  const time = new Date().toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  message.append(
    Object.assign(document.createElement("p"), { textContent: text }),
    Object.assign(document.createElement("time"), { textContent: time }),
  );
  chat.append(message);
  chat.scrollTop = chat.scrollHeight;
  return message;
}

function contactButtons() {
  const box = document.createElement("div");
  const links = Object.assign(document.createElement("div"), {
    className: "tg-social",
  });
  for (const { label, icon, url } of contacts) {
    if (!url) continue;
    const [width, height, , , path] = socialIcons[icon].icon;
    const link = Object.assign(document.createElement("a"), {
      href: url,
      title: label,
    });
    link.setAttribute("aria-label", label);
    if (url.startsWith("http"))
      Object.assign(link, { target: "_blank", rel: "noopener" });
    link.innerHTML = `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><path d="${path}"/></svg>`;
    links.append(link);
  }
  box.append(
    Object.assign(document.createElement("p"), {
      textContent: "با کلیک روی آیکون‌ها می‌توانی وارد شوی 👇",
    }),
    links,
  );
  return box;
}

const keys = document.querySelectorAll(".tg-keys");
const lockKeys = (locked) =>
  keys[0].querySelectorAll("button").forEach((b) => (b.disabled = locked));

function newChat() {
  clearTimeout(answerTimer);
  lockKeys(false);
  $("#tg-status").textContent = "آنلاین";
  chat.replaceChildren();
  addMessage("bot", "سلام! 👋 من ربات راهنمام. یکی از دکمه‌های پایین را بزن.");
}

for (const [question, text, type] of QA) {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    textContent: question,
  });
  b.addEventListener("click", () => {
    resetIdle();
    clearTimeout(moodTimer);
    applyMood("thinking", true);
    lockKeys(true);
    addMessage("user", question);
    const typing = Object.assign(document.createElement("div"), {
      className: "tg-msg tg-bot tg-typing",
    });
    typing.innerHTML = "<i></i><i></i><i></i>";
    chat.append(typing);
    chat.scrollTop = chat.scrollHeight;
    $("#tg-status").textContent = "در حال نوشتن…";
    answerTimer = setTimeout(() => {
      typing.remove();
      const message = addMessage("bot", text);
      if (type === "contact")
        message.querySelector("time").before(contactButtons());
      chat.scrollTop = message.offsetTop - 60;
      $("#tg-status").textContent = "آنلاین";
      lockKeys(false);
      react("happy");
    }, 1100);
  });
  $(".tg-keys").append(b);
}
$("#tg-new").addEventListener("click", () => {
  newChat();
  react("wink", 1600);
});
$("#tg-mood").addEventListener(
  "click",
  () => ($(".tg-moods").hidden = !$(".tg-moods").hidden),
);
newChat();

for (const [name, icon] of Object.entries(ICONS)) {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    textContent: icon,
    title: MOODS[name].label,
  });
  b.dataset.mood = name;
  b.setAttribute("aria-label", MOODS[name].label);
  b.addEventListener("click", () => {
    resetIdle();
    react(name, 6000);
  });
  $(".bot-moods").append(b);
}

// دنبال‌کردن موس
let tx = 0,
  ty = 0,
  x = 0,
  y = 0,
  frame = 0;
function follow() {
  x += (tx - x) * 0.09;
  y += (ty - y) * 0.09;
  $("#headTiltGroup").setAttribute(
    "transform",
    `translate(${(x * 6).toFixed(2)}, ${(y * 4.5).toFixed(2)})`,
  );
  $("#eyesParallaxGroup").setAttribute(
    "transform",
    `translate(${(x * 11).toFixed(2)}, ${(y * 8).toFixed(2)})`,
  );
  frame =
    Math.abs(tx - x) + Math.abs(ty - y) > 0.005
      ? requestAnimationFrame(follow)
      : 0;
}
const clamp = (v) => Math.max(-1, Math.min(1, v));
addEventListener("pointermove", (e) => {
  wake();
  if (still.matches) return;
  const r = svg.getBoundingClientRect();
  tx = clamp((e.clientX - r.left - r.width / 2) / (innerWidth * 0.45));
  ty = clamp((e.clientY - r.top - r.height / 2) / (innerHeight * 0.45));
  if (!frame) frame = requestAnimationFrame(follow);
});
addEventListener("pointerdown", wake);

applyMood("normal");
resetIdle();
