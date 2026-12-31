export function RoomIllustration() {
  return (
    <svg
      className="booking-room"
      viewBox="0 0 1200 650"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="room-wall" x2="0" y2="1">
          <stop stopColor="#eaf0fa" />
          <stop offset="1" stopColor="#d3e0ef" />
        </linearGradient>
        <linearGradient id="room-floor" x2="1" y2="1">
          <stop stopColor="#d7e2ed" />
          <stop offset="1" stopColor="#a9bdce" />
        </linearGradient>
        <linearGradient id="room-light" x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity=".8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern
          id="room-grain"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="2" r=".5" fill="#fff" opacity=".3" />
        </pattern>
      </defs>
      <path fill="url(#room-wall)" d="M0 0h1200v480H0z" />
      <path fill="url(#room-floor)" d="M0 480h1200v170H0z" />
      <path
        d="M0 485h1200M80 650l250-165M650 650l-20-165M1160 650L920 485"
        stroke="#8fa8bf"
        opacity=".35"
      />
      <rect
        x="710"
        y="45"
        width="360"
        height="305"
        rx="3"
        fill="#c0d4e8"
        stroke="#f6f9ff"
        strokeWidth="14"
      />
      <path d="M890 45v305M710 196h360" stroke="#f6f9ff" strokeWidth="10" />
      <path
        d="M720 335q42-145 80-44 40-184 83-42 47-165 83-34 48-138 94 15v110H720"
        fill="#9dbfb2"
        opacity=".45"
      />
      <path
        d="M704 350h375l121 290H520z"
        fill="url(#room-light)"
        opacity=".5"
      />
      <path
        d="M670 30h35v350h-48q30-135 13-350M1081 30h39v350h-53q-12-138 14-350"
        fill="#c5d1e1"
      />
      <ellipse cx="853" cy="548" rx="290" ry="44" fill="#a2b6c8" opacity=".3" />
      <rect x="632" y="366" width="411" height="133" rx="35" fill="#8da5bd" />
      <rect x="637" y="407" width="201" height="91" rx="23" fill="#b5c7d8" />
      <rect x="840" y="407" width="201" height="91" rx="23" fill="#b5c7d8" />
      <rect x="601" y="419" width="54" height="102" rx="22" fill="#a0b5cb" />
      <rect x="1021" y="419" width="54" height="102" rx="22" fill="#a0b5cb" />
      <path d="M634 516v22M1043 516v22" stroke="#738ba3" strokeWidth="11" />
      <rect
        x="701"
        y="379"
        width="67"
        height="65"
        rx="15"
        fill="#dae4ee"
        transform="rotate(-9 701 379)"
      />
      <rect
        x="941"
        y="385"
        width="59"
        height="60"
        rx="13"
        fill="#c9d9e7"
        transform="rotate(8 941 385)"
      />
      <ellipse cx="802" cy="568" rx="147" ry="34" fill="#c5d1dd" />
      <path
        d="M723 559l-10 57M891 559l14 57"
        stroke="#8c9fb2"
        strokeWidth="9"
      />
      <ellipse cx="807" cy="550" rx="118" ry="25" fill="#ebf0f7" />
      <rect x="778" y="527" width="55" height="9" rx="2" fill="#a3b8cd" />
      <path d="M847 535h23l-3-27h-18z" fill="#f2f7fb" />
      <path d="M858 511v-31" stroke="#789c86" strokeWidth="3" />
      <path
        d="M858 498q-28-21-22-28 22 0 22 28M858 491q24-29 28-16-3 18-28 16"
        fill="#91b3a2"
      />
      <path
        d="M1130 509V282m0 161q-65-15-49-53 40 1 49 53m0-63q51-7 51-49-43 8-51 49m0-50q-46-13-34-47 30 2 34 47"
        fill="#8fae9f"
        stroke="#789c8a"
        strokeWidth="4"
      />
      <path d="M1105 487h53l-9 60h-35z" fill="#e6edf5" />
      <path
        d="M142 440V185m-48 8h98l-15-74h-68z"
        fill="#e4edf7"
        stroke="#a9bdd1"
        strokeWidth="5"
      />
      <rect
        x="285"
        y="116"
        width="120"
        height="152"
        rx="3"
        fill="#f2f6fb"
        stroke="#b5c8d9"
        strokeWidth="9"
      />
      <path d="M314 230q15-104 58-70v70" fill="#b9cde2" />
      <circle cx="370" cy="146" r="14" fill="#9db9d7" />
      <path fill="url(#room-grain)" d="M0 0h1200v650H0z" />
    </svg>
  );
}
