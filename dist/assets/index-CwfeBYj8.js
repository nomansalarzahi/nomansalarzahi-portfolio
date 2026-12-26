(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=[],i=[{label:`ایمیل`,icon:`email`,handle:`nomansalarzahi99@gmail.com`,url:`mailto:nomansalarzahi99@gmail.com`},{label:`اینستاگرام`,icon:`instagram`,handle:`noman_salarzahi`,url:`https://www.instagram.com/noman_salarzahi/`},{label:`تلگرام`,icon:`telegram`,handle:`@nomansalarzahi`,url:`https://t.me/nomansalarzahi`},{label:`لینکدین`,icon:`linkedin`,handle:``,url:``}],t={prefix:`fab`,iconName:`instagram`,icon:[448,512,[],`f16d`,`M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z`]},n={prefix:`fab`,iconName:`linkedin-in`,icon:[448,512,[],`f0e1`,`M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z`]},r={prefix:`fab`,iconName:`telegram`,icon:[512,512,[62462,`telegram-plane`],`f2c6`,`M256 8a248 248 0 1 0 0 496 248 248 0 1 0 0-496zM371 176.7c-3.7 39.2-19.9 134.4-28.1 178.3-3.5 18.6-10.3 24.8-16.9 25.4-14.4 1.3-25.3-9.5-39.3-18.7-21.8-14.3-34.2-23.2-55.3-37.2-24.5-16.1-8.6-25 5.3-39.5 3.7-3.8 67.1-61.5 68.3-66.7 .2-.7 .3-3.1-1.2-4.4s-3.6-.8-5.1-.5c-2.2 .5-37.1 23.5-104.6 69.1-9.9 6.8-18.9 10.1-26.9 9.9-8.9-.2-25.9-5-38.6-9.1-15.5-5-27.9-7.7-26.8-16.3 .6-4.5 6.7-9 18.4-13.7 72.3-31.5 120.5-52.3 144.6-62.3 68.9-28.6 83.2-33.6 92.5-33.8 2.1 0 6.6 .5 9.6 2.9 2 1.7 3.2 4.1 3.5 6.7 .5 3.2 .6 6.5 .4 9.8z`]},a={prefix:`fas`,iconName:`envelope`,icon:[512,512,[128386,9993,61443],`f0e0`,`M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48L48 64zM0 196L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-188-198.4 148.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z`]},o=String.raw`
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
.bot-panel { position: fixed; left: 16px; bottom: 166px; z-index: 20; width: min(22rem, calc(100vw - 32px)); max-height: min(32rem, calc(100vh - 186px)); overflow-y: auto; padding: 1rem; background: var(--tile, #131e24); color: var(--text); border: 1px solid var(--border); border-radius: 10px; box-shadow: 0 18px 40px rgb(0 0 0 / .4); font-size: .95rem; }
.bot-panel[hidden] { display: none; }
.bot-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: .5rem; }
.bot-head small, .bot-hint { color: var(--muted); }
.bot-panel button { font: inherit; color: inherit; background: none; border: 1px solid var(--border); border-radius: 6px; cursor: pointer; padding: .25rem .7rem; }
.bot-panel button:hover, .bot-panel button[aria-pressed="true"] { border-color: #00d1b2; }
.bot-questions { display: grid; gap: .4rem; margin: .6rem 0; }
.bot-questions button { text-align: start; }
.bot-answer { white-space: pre-line; border-inline-start: 2px solid #00d1b2; padding-inline-start: .75rem; }
.bot-answer:empty { display: none; }
.bot-moods { display: flex; flex-wrap: wrap; gap: .3rem; margin-top: .8rem; }
@media (max-width: 45rem) { .bot-btn { width: 124px; height: 124px; } .bot-panel { bottom: 128px; max-height: calc(100vh - 148px); } .inner main { padding-bottom: 6rem; } }
@media (prefers-reduced-motion: reduce) { .bot-btn * { animation: none !important; transition: none !important; } }
`,s=String.raw`<svg id="titaniumRobotSvg" viewBox="0 0 400 400" class="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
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
        </svg>`,ee=[[`هوش مصنوعی چطور کار می‌کند؟`,`هوش مصنوعی امروزی بیشتر بر پایه‌ی «یادگیری ماشین» است. به‌جای اینکه برنامه‌نویس همه‌ی قانون‌ها را یکی‌یکی بنویسد، به مدل تعداد بسیار زیادی مثال نشان داده می‌شود تا الگوها را خودش پیدا کند.
 
۱. داده: متن، عکس یا صدا جمع‌آوری می‌شود.
۲. آموزش: مدل حدس می‌زند، خطایش سنجیده می‌شود و عددهای داخلی‌اش کمی اصلاح می‌شوند. این کار بارها و بارها تکرار می‌شود.
۳. استفاده: مدل آموزش‌دیده روی ورودی تازه پیش‌بینی می‌کند.
 
مدل‌های گفت‌وگو، متن را تکه‌تکه می‌سازند و هر بار محتمل‌ترین ادامه‌ها را می‌سنجند. برای همین روان می‌نویسند، اما ممکن است اشتباه کنند. پاسخ‌های مهم را همیشه بررسی کن.`],[`نعمان کیست؟`,`نعمان سالارزهی علاقه‌مند به فناوری، برنامه‌نویسی و هوش مصنوعی است و در مسیر توسعه‌ی نرم‌افزار یاد می‌گیرد و می‌سازد.
 
مسیرش از iLearn شروع شد و با دوره‌های پارک علم و فناوری و CS50x ادامه پیدا کرد. به ساخت محصول دیجیتال و ربات علاقه دارد و می‌خواهد روزی استارتاپ خودش را راه بیندازد.
 
باورش این است: محدودیت‌ها پایان مسیر نیستند؛ نقطه‌ی شروع نوآوری‌اند.`],[`برنامه‌نویسی را از کجا شروع کنم؟`,`۱. یک هدف کوچک انتخاب کن: صفحه‌ی وب، ربات یا یک ابزار ساده.
۲. یک زبان انتخاب کن: برای وب HTML، CSS و JavaScript؛ برای شروع عمومی Python.
۳. مفاهیم پایه را یاد بگیر: متغیر، شرط، حلقه و تابع.
۴. از همان روزهای اول چیزی بساز، حتی خیلی کوچک.
۵. با Git کارهایت را ذخیره کن.
 
دوره‌ی CS50x شروع خوبی برای فهم پایه‌های علوم کامپیوتر است. هر روز کمی تمرین، بهتر از یک روز طولانی در هفته است.`],[`چطور با نعمان در ارتباط باشم؟`,`خوشحال می‌شوم پیام بدهی!`]],c={normal:`😊`,happy:`😄`,surprised:`😲`,shy:`🤭`,wink:`😉`,excited:`😍`,sleepy:`😴`,thinking:`🤔`};document.head.append(Object.assign(document.createElement(`style`),{textContent:o})),document.body.insertAdjacentHTML(`beforeend`,`
  <div class="bot-panel" id="bot-panel" role="dialog" aria-label="ربات راهنما" hidden>
    <div class="bot-head"><strong>سلام! من ربات راهنمام</strong><button type="button" id="bot-close" aria-label="بستن">✕</button></div>
    <p class="bot-hint">یکی از سؤال‌ها را انتخاب کن.</p>
    <div class="bot-questions"></div>
    <p class="bot-answer" aria-live="polite"></p>
    <div class="bot-moods"></div>
    <small id="bot-status"></small>
  </div>
  <button class="bot-btn" type="button" aria-label="ربات راهنما" aria-expanded="false" aria-controls="bot-panel">${s}</button>`);var l=e=>document.querySelector(e),u=l(`.bot-btn`),d=l(`#bot-panel`),f=l(`.bot-answer`),p=l(`#titaniumRobotSvg`),te=matchMedia(`(prefers-reduced-motion: reduce)`),m={normal:{label:`عادی`,color:`#22d3ee`,coreColor:`#22d3ee`,blush:0,renderEyes:(e,t)=>t?{left:`<rect x="148" y="156" width="32" height="5" rx="2.5" fill="${e}" />`,right:`<rect x="220" y="156" width="32" height="5" rx="2.5" fill="${e}" />`,mouth:``}:{left:`<rect x="150" y="138" width="28" height="36" rx="14" fill="${e}" /><circle cx="159" cy="147" r="4" fill="#ecfeff" opacity="0.85" />`,right:`<rect x="222" y="138" width="28" height="36" rx="14" fill="${e}" /><circle cx="231" cy="147" r="4" fill="#ecfeff" opacity="0.85" />`,mouth:`<path d="M192 184 Q200 189 208 184" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round" opacity="0.7" />`}},happy:{label:`خوشحال و خندان`,color:`#34d399`,coreColor:`#34d399`,blush:.45,renderEyes:e=>({left:`<path d="M148 164 Q164 134 180 164" fill="none" stroke="${e}" stroke-width="7.5" stroke-linecap="round" />`,right:`<path d="M220 164 Q236 134 252 164" fill="none" stroke="${e}" stroke-width="7.5" stroke-linecap="round" />`,mouth:`<path d="M188 182 Q200 194 212 182" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round" />`})},surprised:{label:`متعجب`,color:`#fbbf24`,coreColor:`#fbbf24`,blush:0,renderEyes:e=>({left:`<circle cx="164" cy="154" r="17" fill="${e}" /><circle cx="159" cy="148" r="5" fill="#fffbeb" opacity="0.9" />`,right:`<circle cx="236" cy="154" r="17" fill="${e}" /><circle cx="231" cy="148" r="5" fill="#fffbeb" opacity="0.9" />`,mouth:`<circle cx="200" cy="186" r="6" fill="none" stroke="${e}" stroke-width="3.5" />`})},shy:{label:`خجالتی`,color:`#f472b6`,coreColor:`#f472b6`,blush:.95,renderEyes:e=>({left:`<path d="M150 156 Q164 166 178 156" fill="none" stroke="${e}" stroke-width="5.5" stroke-linecap="round" />`,right:`<path d="M222 156 Q236 166 250 156" fill="none" stroke="${e}" stroke-width="5.5" stroke-linecap="round" />`,mouth:`<path d="M192 184 Q196 188 200 184 Q204 188 208 184" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round" />`})},wink:{label:`چشمک`,color:`#38bdf8`,coreColor:`#38bdf8`,blush:.3,renderEyes:e=>({left:`<rect x="150" y="138" width="28" height="36" rx="14" fill="${e}" /><circle cx="159" cy="147" r="4" fill="#ecfeff" opacity="0.85" />`,right:`<path d="M220 158 Q236 144 252 158" fill="none" stroke="${e}" stroke-width="7" stroke-linecap="round" />`,mouth:`<path d="M190 184 Q202 191 212 182" fill="none" stroke="${e}" stroke-width="3.5" stroke-linecap="round" />`})},excited:{label:`عاشق / ذوق‌زده`,color:`#fb7185`,coreColor:`#fb7185`,blush:.85,renderEyes:e=>({left:`<path d="M164 170 C164 170 144 156 144 143 C144 135 154 132 164 141 C174 132 184 135 184 143 C184 156 164 170 164 170 Z" fill="${e}" />`,right:`<path d="M236 170 C236 170 216 156 216 143 C216 135 226 132 236 141 C246 132 256 135 256 143 C256 156 236 170 236 170 Z" fill="${e}" />`,mouth:`<path d="M190 184 Q200 193 210 184" fill="none" stroke="${e}" stroke-width="3.5" stroke-linecap="round" />`})},sleepy:{label:`خواب‌آلود`,color:`#60a5fa`,coreColor:`#3b82f6`,blush:0,renderEyes:e=>({left:`<path d="M150 160 Q164 166 178 160" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round" opacity="0.65" />`,right:`<path d="M222 160 Q236 166 250 160" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round" opacity="0.65" />`,mouth:`<ellipse cx="200" cy="186" rx="4" ry="3" fill="${e}" opacity="0.55" />`})},thinking:{label:`اسکن / متفکر`,color:`#a78bfa`,coreColor:`#a78bfa`,blush:0,renderEyes:e=>({left:`<rect x="148" y="144" width="32" height="22" rx="8" fill="${e}" /><circle cx="164" cy="155" r="4" fill="#f5f3ff" />`,right:`<rect x="220" y="148" width="32" height="14" rx="7" fill="${e}" />`,mouth:`<line x1="191" y1="185" x2="209" y2="185" stroke="${e}" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />`})}},h=`normal`,g=!1,_,v,y,b;function x(e,t=!1){let n=m[e];h=e,Object.keys(m).forEach(t=>p.classList.toggle(`mood-${t}`,t===e)),[`chestCoreGlow`,`thrusterGlow`,`earGlowLeft`,`earGlowRight`,`antennaTipLeft`].forEach(e=>l(`#${e}`).setAttribute(`fill`,n.coreColor)),l(`#cheekLeft`).style.opacity=l(`#cheekRight`).style.opacity=n.blush;let r=n.renderEyes(n.color,g);if(l(`#eyeLeftSlot`).innerHTML=r.left,l(`#eyeRightSlot`).innerHTML=r.right,l(`#mouthSlot`).innerHTML=r.mouth,l(`#bot-status`).textContent=`حالت: ${n.label}`,document.querySelectorAll(`.bot-moods button`).forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.mood===e)),t){let e=l(`#robotBounceWrapper`);e.classList.remove(`robot-pop`),e.getBoundingClientRect(),e.classList.add(`robot-pop`)}}function S(e,t=2200){clearTimeout(_),x(e,!0),_=setTimeout(()=>x(`normal`),t)}function C(){clearInterval(v),clearTimeout(y),v=setInterval(()=>{let e=[`happy`,`wink`,`thinking`,`shy`];h===`normal`&&S(e[Math.floor(Math.random()*e.length)])},14e3),y=setTimeout(()=>{clearInterval(v),clearTimeout(_),x(`sleepy`)},45e3)}function w(){h===`sleepy`&&S(`surprised`,1200),C()}function T(e){d.hidden=!e,u.setAttribute(`aria-expanded`,e),S(e?`excited`:`wink`,1600)}(function e(){setTimeout(()=>{h===`normal`&&(g=!0,x(`normal`),setTimeout(()=>{g=!1,h===`normal`&&x(`normal`)},130)),e()},2600+Math.random()*3400)})(),u.addEventListener(`click`,()=>{T(d.hidden),C()}),l(`#bot-close`).addEventListener(`click`,()=>{T(!1),u.focus()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&!d.hidden&&(T(!1),u.focus())}),u.addEventListener(`pointerenter`,()=>{d.hidden&&h===`normal`&&S(`happy`)});for(let[e,t]of ee){let n=Object.assign(document.createElement(`button`),{type:`button`,textContent:e});n.addEventListener(`click`,()=>{C(),clearTimeout(b),clearTimeout(_),x(`thinking`,!0),f.textContent=`دارم فکر می‌کنم...`,b=setTimeout(()=>{f.textContent=t,S(`happy`),f.scrollIntoView({block:`start`})},900)}),l(`.bot-questions`).append(n)}for(let[e,t]of Object.entries(c)){let n=Object.assign(document.createElement(`button`),{type:`button`,textContent:t,title:m[e].label});n.dataset.mood=e,n.setAttribute(`aria-label`,m[e].label),n.addEventListener(`click`,()=>{C(),S(e,6e3)}),l(`.bot-moods`).append(n)}var E=0,D=0,O=0,k=0,A=0;function j(){O+=(E-O)*.09,k+=(D-k)*.09,l(`#headTiltGroup`).setAttribute(`transform`,`translate(${(O*6).toFixed(2)}, ${(k*4.5).toFixed(2)})`),l(`#eyesParallaxGroup`).setAttribute(`transform`,`translate(${(O*11).toFixed(2)}, ${(k*8).toFixed(2)})`),A=Math.abs(E-O)+Math.abs(D-k)>.005?requestAnimationFrame(j):0}var M=e=>Math.max(-1,Math.min(1,e));addEventListener(`pointermove`,e=>{if(w(),te.matches)return;let t=p.getBoundingClientRect();E=M((e.clientX-t.left-t.width/2)/(innerWidth*.45)),D=M((e.clientY-t.top-t.height/2)/(innerHeight*.45)),A||=requestAnimationFrame(j)}),addEventListener(`pointerdown`,w),x(`normal`),C();var ne={email:a,instagram:t,telegram:r,linkedin:n};document.head.append(Object.assign(document.createElement(`style`),{textContent:`
  .bot-social { margin-top: .8rem; }
  .bot-social[hidden] { display: none; }
  .bot-social div { display: flex; gap: .6rem; margin-top: .5rem; }
  .bot-social a { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border: 1px solid var(--border); border-radius: 8px; transition: transform .2s, border-color .2s; }
  .bot-social a:hover { transform: translateY(-3px); border-color: #00d1b2; }
  .bot-social svg { width: 1.35rem; height: 1.35rem; fill: currentColor; }
`})),f.insertAdjacentHTML(`afterend`,`<div class="bot-social" hidden><p>با کلیک روی آیکون‌ها می‌توانی وارد شوی 👇</p><div></div></div>`);var N=l(`.bot-social`);for(let{label:e,icon:t,url:n}of i){if(!n)continue;let[r,i,,,a]=ne[t].icon,o=Object.assign(document.createElement(`a`),{href:n,title:e});o.setAttribute(`aria-label`,e),n.startsWith(`http`)&&Object.assign(o,{target:`_blank`,rel:`noopener`}),o.innerHTML=`<svg viewBox="0 0 ${r} ${i}" aria-hidden="true"><path d="${a}"/></svg>`,N.querySelector(`div`).append(o)}var P;document.querySelectorAll(`.bot-questions button`).forEach(e=>{e.addEventListener(`click`,()=>{clearTimeout(P),N.hidden=!0,e.textContent.includes(`ارتباط`)&&(P=setTimeout(()=>N.hidden=!1,900))})});var F={"نعمان سالارزهی | توسعه نرم‌افزار":`Noman Salarzahi | Software Development`,"رفتن به محتوا":`Skip to content`,"درباره‌ی من":`About`,مسیر:`Journey`,پروژه‌ها:`Projects`,نوشته‌ها:`Writing`,ارتباط:`Contact`,"منوی اصلی":`Main menu`,"پرتره‌ی نعمان سالارزهی":`Portrait of Noman Salarzahi`,"محدودیت، نقطه‌ی شروع است":`Limits are where it starts`,"من نعمان سالارزهی‌ام؛ در مسیر توسعه‌ی نرم‌افزار یاد می‌گیرم، می‌سازم و فناوری‌های تازه را کشف می‌کنم.":`I’m Noman Salarzahi. On my path in software development, I learn, build and explore new technology.`,"مسیر من":`My journey`,"ارتباط با من":`Get in touch`,"تکنولوژی برای من فقط ابزار نیست؛ بستری برای ساختن و تغییر است.":`For me, technology is more than a tool. It is a foundation for building and change.`,"آنچه بیش از نوشتن کد برایم اهمیت دارد، فهمیدن مسئله، پیدا کردن راه‌حل و تبدیل ایده به محصولی واقعی است.":`What matters to me beyond writing code is understanding the problem, finding a solution and turning an idea into a real product.`,"می‌خواهم روزی استارتاپ خودم را در حوزه‌ی فناوری راه بیندازم و آنچه یاد گرفته‌ام را به دیگران هم آموزش بدهم.":`One day I want to launch my own tech startup and teach others what I have learned.`,"از کنجکاوی تا مهندسی":`From curiosity to engineering`,"نخستین تجربه‌های جدی من در برنامه‌نویسی و توسعه‌ی نرم‌افزار.":`My first serious experience with programming and software development.`,"پارک علم و فناوری و CS50x":`Science & Technology Park and CS50x`,"گسترش دانش فنی و آشنایی عمیق‌تر با علوم کامپیوتر.":`Broadening my technical knowledge and going deeper into computer science.`,"توسعه‌ی وب":`Web development`,"از مبانی وب تا Front-End و Back-End، با JavaScript و Python.":`From web basics to front end and back end, with JavaScript and Python.`,امروز:`Today`,"هنوز در حال یادگیری‌ام؛ این مسیر نقطه‌ی پایان ندارد.":`I’m still learning. This path has no finish line.`,"روی چه چیزهایی کار می‌کنم":`What I work on`,"مهندسی نرم‌افزار":`Software engineering`,"طراحی ساختار سیستم‌ها و حل مسائل فنی.":`Designing system structures and solving technical problems.`,"وب‌سایت‌ها و سامانه‌هایی سریع، کاربرپسند و توسعه‌پذیر.":`Fast, friendly and scalable websites and web apps.`,"ساخت ربات":`Bot development`,"ربات‌های تلگرامی و تعاملی.":`Telegram and interactive bots.`,"هوش مصنوعی":`Artificial intelligence`,"به‌کارگیری مدل‌ها و ابزارها برای راهکارهای هوشمند.":`Using models and tools to build smart solutions.`,"توسعه‌ی محصول":`Product development`,"از شناخت مسئله تا ساخت، آزمایش و بهبود.":`From understanding the problem to building, testing and improving.`,چشم‌انداز:`Vision`,"محل تولد و امکانات نباید سقف آینده‌ی کسی را تعیین کند.":`Where you are born and what you have should not cap your future.`,"آرزو دارم سهمی در ساختن فرصت‌های یادگیری داشته باشم، تا استعدادها در هر منطقه‌ای مجال رشد پیدا کنند.":`I hope to help create learning opportunities, so talent in every region has room to grow.`,"اولین پروژه‌ها در راه‌اند.":`The first projects are on the way.`,"مشاهده‌ی پروژه":`View project`,ایمیل:`Email`,اینستاگرام:`Instagram`,لینکدین:`LinkedIn`,تلگرام:`Telegram`,به‌زودی:`Coming soon`,"زندگی مدرن با همراهی هوش مصنوعی":`Modern life alongside AI`,"هوش مصنوعی دیگر موضوع فیلم‌های علمی‌تخیلی نیست. وقتی نقشه مسیر خلوت‌تر را پیشنهاد می‌دهد، گوشی چهره‌ات را می‌شناسد یا متنی در چند ثانیه ترجمه می‌شود، احتمالاً پای آن در میان است.":`AI is no longer just science fiction. When a map suggests a quieter route, your phone recognises your face or a text is translated in seconds, AI is probably involved.`,"سرعت این تغییر کم‌سابقه است. طبق گزارش AI Index 2026 دانشگاه استنفورد، هوش مصنوعی مولد در سه سال به ۵۳ درصد پذیرش در میان مردم رسید؛ سریع‌تر از رایانه‌ی شخصی و اینترنت.":`The pace is remarkable. According to Stanford’s AI Index 2026, generative AI reached 53% population adoption within three years, faster than the personal computer or the internet.`,"این همراهی فرصت‌های بزرگی دارد: یادگیری شخصی‌تر، کمک در نوشتن و برنامه‌نویسی، و امکان ساختن چیزهایی که قبلاً به یک تیم نیاز داشتند.":`It brings great opportunities: more personal learning, help with writing and coding, and the chance to build things that once needed a team.`,"اما بی‌خطر هم نیست. همان گزارش می‌گوید رخدادهای ثبت‌شده‌ی مرتبط با هوش مصنوعی در سال ۲۰۲۵ به ۳۶۲ مورد رسید. پاسخ‌ها می‌توانند اشتباه باشند و حریم خصوصی هم اهمیت دارد.":`It is not risk-free. The same report counts 362 documented AI incidents in 2025. Answers can be wrong, and privacy matters.`,"به نظر من سؤال اصلی این نیست که از هوش مصنوعی استفاده کنیم یا نه؛ این است که چطور آگاهانه از آن استفاده کنیم: بپرسیم، بررسی کنیم و فکر کردن را به آن واگذار نکنیم.":`To me the question is not whether to use AI, but how to use it wisely: ask, check, and never hand over our thinking.`,"منبع آمار":`Source of figures`,"نعمان سالارزهی":`Noman Salarzahi`,"ربات راهنما":`Guide robot`,"سلام! من ربات راهنمام":`Hi! I’m your guide robot`,بستن:`Close`,"یکی از سؤال‌ها را انتخاب کن.":`Pick a question.`,"دارم فکر می‌کنم...":`Thinking...`,"هوش مصنوعی چطور کار می‌کند؟":`How does AI work?`,"نعمان کیست؟":`Who is Noman?`,"برنامه‌نویسی را از کجا شروع کنم؟":`Where do I start programming?`,"چطور با نعمان در ارتباط باشم؟":`How can I contact Noman?`,"خوشحال می‌شوم پیام بدهی!":`I’d love to hear from you!`,"با کلیک روی آیکون‌ها می‌توانی وارد شوی 👇":`Click an icon to open it 👇`,"هوش مصنوعی امروزی بیشتر بر پایه‌ی «یادگیری ماشین» است. به‌جای اینکه برنامه‌نویس همه‌ی قانون‌ها را یکی‌یکی بنویسد، به مدل تعداد بسیار زیادی مثال نشان داده می‌شود تا الگوها را خودش پیدا کند. ۱. داده: متن، عکس یا صدا جمع‌آوری می‌شود. ۲. آموزش: مدل حدس می‌زند، خطایش سنجیده می‌شود و عددهای داخلی‌اش کمی اصلاح می‌شوند. این کار بارها و بارها تکرار می‌شود. ۳. استفاده: مدل آموزش‌دیده روی ورودی تازه پیش‌بینی می‌کند. مدل‌های گفت‌وگو، متن را تکه‌تکه می‌سازند و هر بار محتمل‌ترین ادامه‌ها را می‌سنجند. برای همین روان می‌نویسند، اما ممکن است اشتباه کنند. پاسخ‌های مهم را همیشه بررسی کن.":`Most of today’s AI is based on machine learning. Instead of a programmer writing every rule, a model is shown a huge number of examples and finds the patterns itself.

1. Data: text, images or audio are collected.
2. Training: the model guesses, its error is measured and its internal numbers are adjusted slightly, over and over.
3. Use: the trained model makes predictions on new input.

Chat models build text piece by piece, weighing the likeliest continuations. That is why they write fluently but can be wrong. Always check important answers.`,"نعمان سالارزهی علاقه‌مند به فناوری، برنامه‌نویسی و هوش مصنوعی است و در مسیر توسعه‌ی نرم‌افزار یاد می‌گیرد و می‌سازد. مسیرش از iLearn شروع شد و با دوره‌های پارک علم و فناوری و CS50x ادامه پیدا کرد. به ساخت محصول دیجیتال و ربات علاقه دارد و می‌خواهد روزی استارتاپ خودش را راه بیندازد. باورش این است: محدودیت‌ها پایان مسیر نیستند؛ نقطه‌ی شروع نوآوری‌اند.":`Noman Salarzahi is passionate about technology, programming and AI, learning and building on the path of software development.

His journey started at iLearn and continued with courses at the Science & Technology Park and CS50x. He enjoys building digital products and bots, and wants to launch his own startup one day.

His belief: limits are not the end of the road; they are where innovation starts.`,"۱. یک هدف کوچک انتخاب کن: صفحه‌ی وب، ربات یا یک ابزار ساده. ۲. یک زبان انتخاب کن: برای وب HTML، CSS و JavaScript؛ برای شروع عمومی Python. ۳. مفاهیم پایه را یاد بگیر: متغیر، شرط، حلقه و تابع. ۴. از همان روزهای اول چیزی بساز، حتی خیلی کوچک. ۵. با Git کارهایت را ذخیره کن. دوره‌ی CS50x شروع خوبی برای فهم پایه‌های علوم کامپیوتر است. هر روز کمی تمرین، بهتر از یک روز طولانی در هفته است.":`1. Pick a small goal: a web page, a bot or a simple tool.
2. Pick a language: HTML, CSS and JavaScript for the web; Python for a general start.
3. Learn the basics: variables, conditions, loops and functions.
4. Build something from the first days, however small.
5. Save your work with Git.

CS50x is a good start for computer science basics. A little practice every day beats one long day a week.`,عادی:`Normal`,"خوشحال و خندان":`Happy`,متعجب:`Surprised`,خجالتی:`Shy`,چشمک:`Wink`,"عاشق / ذوق‌زده":`In love`,خواب‌آلود:`Sleepy`,"اسکن / متفکر":`Thinking`,"حالت: عادی":`Mood: Normal`,"حالت: خوشحال و خندان":`Mood: Happy`,"حالت: متعجب":`Mood: Surprised`,"حالت: خجالتی":`Mood: Shy`,"حالت: چشمک":`Mood: Wink`,"حالت: عاشق / ذوق‌زده":`Mood: In love`,"حالت: خواب‌آلود":`Mood: Sleepy`,"حالت: اسکن / متفکر":`Mood: Thinking`},I=[`aria-label`,`alt`,`title`],L=new WeakMap,R=new WeakMap,z=document.title,B=e=>e.replace(/\s+/g,` `).trim(),V=document.querySelector(`#theme-toggle`),H=`fa`;function U(e){if(e.nodeType===Node.TEXT_NODE){if(H===`en`){let t=F[B(e.data)];t&&(L.set(e,e.data),e.data=t)}else L.has(e)&&(e.data=L.get(e),L.delete(e))}else if(e.nodeType===Node.ELEMENT_NODE&&e!==V){for(let t of I){let n=R.get(e)||{};if(H===`en`){let r=F[B(e.getAttribute(t)||``)];r&&(n[t]=e.getAttribute(t),R.set(e,n),e.setAttribute(t,r))}else n[t]&&(e.setAttribute(t,n[t]),delete n[t])}e.childNodes.forEach(U)}}function W(e){H=e;let t=H===`en`;document.documentElement.lang=H,document.documentElement.dir=t?`ltr`:`rtl`,document.title=t&&F[z]||z,U(document.body),V.textContent=t?`فا`:`EN`;try{localStorage.setItem(`lang`,H)}catch{}}new MutationObserver(e=>{H===`en`&&e.forEach(e=>e.addedNodes.forEach(U))}).observe(document.body,{childList:!0,subtree:!0}),document.head.append(Object.assign(document.createElement(`style`),{textContent:`
  html[dir="ltr"] body { font-family: "Noto Naskh", Georgia, serif; }
  html[dir="ltr"] .btn::after, html[dir="ltr"] .text-link::after { content: "→"; }
  html[dir="ltr"] .btn:hover::after, html[dir="ltr"] .text-link:hover::after,
  html[dir="ltr"] .timeline li:hover, html[dir="ltr"] .focus__list > div:hover,
  html[dir="ltr"] .contact__list li:hover, html[dir="ltr"] .project:hover { transform: translateX(4px); }
`})),V.addEventListener(`click`,()=>W(H===`fa`?`en`:`fa`));var G=`fa`;try{G=localStorage.getItem(`lang`)||`fa`}catch{}W(G);var K=e=>document.querySelector(e),q=(e,t=``)=>Object.assign(document.createElement(e),{textContent:t}),J={home:[`#home`],about:[`#about`,`.focus`,`.vision`],journey:[`#journey`],projects:[`#projects`],thoughts:[`#thoughts`],contact:[`#contact`],section:[`#thoughts`]},re=document.querySelectorAll(`main > section`);function Y(e){let t=location.hash.slice(1)||`home`;if(!J[t])return;let n=J[t].map(K);re.forEach(e=>e.style.display=n.includes(e)?``:`none`),K(`.footer`).style.display=t===`home`?`none`:``,document.body.classList.toggle(`inner`,t!==`home`),document.querySelectorAll(`.topbar nav a`).forEach(e=>{e.hash===`#${t}`?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}),window.scrollTo({top:0,behavior:`instant`}),e&&(n[0].tabIndex=-1,n[0].focus({preventScroll:!0}))}window.addEventListener(`hashchange`,()=>Y(!0)),Y(!1),e.length&&K(`#project-list`).replaceChildren(...e.map(({title:e,text:t,url:n})=>{let r=q(`article`);return r.className=`project`,r.append(q(`h3`,e),q(`p`,t)),n&&r.append(Object.assign(q(`a`,`مشاهده‌ی پروژه`),{href:n})),r}));var ie={email:a,instagram:t,telegram:r,linkedin:n};K(`#contact-list`).replaceChildren(...i.map(({label:e,icon:t,handle:n,url:r})=>{let i=q(r?`a`:`div`);i.className=`contact__link`;let a=q(`span`,n||`به‌زودی`);a.dir=`auto`,i.append(function(e){let[t,n,,,r]=ie[e].icon,i=`http://www.w3.org/2000/svg`,a=document.createElementNS(i,`svg`);a.setAttribute(`viewBox`,`0 0 ${t} ${n}`),a.setAttribute(`aria-hidden`,`true`);let o=document.createElementNS(i,`path`);return o.setAttribute(`d`,r),a.append(o),a}(t),q(`strong`,e),a),r&&(i.href=r,r.startsWith(`http`)&&Object.assign(i,{target:`_blank`,rel:`noopener`}));let o=q(`li`);return o.append(i),o}));var ae=K(`#home`),X=K(`#hero-bg`),oe=matchMedia(`(pointer: fine) and (prefers-reduced-motion: no-preference)`);ae.addEventListener(`pointermove`,e=>{oe.matches&&(X.style.setProperty(`--mx`,`${(.5-e.clientX/innerWidth)*24}px`),X.style.setProperty(`--my`,`${(.5-e.clientY/innerHeight)*16}px`))});var Z=K(`.topbar`),Q=Object.assign(q(`button`),{type:`button`,className:`menu-btn`});function $(e){Z.classList.toggle(`open`,e),Q.setAttribute(`aria-expanded`,e)}Q.setAttribute(`aria-label`,`منوی اصلی`),Q.setAttribute(`aria-expanded`,`false`),Q.append(q(`span`)),K(`.topbar nav`).before(Q),Q.addEventListener(`click`,()=>$(!Z.classList.contains(`open`))),K(`.topbar nav`).addEventListener(`click`,()=>$(!1)),window.addEventListener(`hashchange`,()=>$(!1)),window.addEventListener(`keydown`,e=>e.key===`Escape`&&$(!1));