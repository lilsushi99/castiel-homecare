/** Original filled vector artwork for Castiel. Transparent sky shares the footer mesh. */
export function FooterLandscape() {
  return (
    <div className="castiel-footer-landscape" aria-hidden="true">
      <svg
        viewBox="0 0 1440 350"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        {/* Small, still clouds. No separate sky/background rectangle. */}
        <g fill="#fff" opacity=".72">
          <path d="M185 74c0-14 11-25 25-25 12 0 22 8 24 19 15-8 33 2 33 16h-94c0-7 5-11 12-10Z" />
          <path d="M972 62c0-10 8-18 18-18 11 0 19 9 18 19 12-6 28 2 28 15h-78c0-9 5-16 14-16Z" />
          <path d="M1198 107c0-12 10-21 21-21 13 0 22 11 22 22 15-8 33 1 33 17h-93c0-11 7-18 17-18Z" />
        </g>
        {/* The ridges are filled shapes, with long asymmetric troughs. */}
        <path
          d="M-60 228C80 151 157 116 272 137s136 78 274 56S737 99 861 126s186 92 300 57 230-60 339-15v144H-60Z"
          fill="#a4c4e9"
        />
        <path
          d="M-48 253C77 251 132 202 254 189s159 48 265 37 173-108 302-111c137-4 213 101 325 108s207-65 326-51v153H-48Z"
          fill="#a5a7da"
        />
        <path
          d="M-40 228c126-46 239-66 350-30s156 78 279 51 199-87 316-87 221 47 323 48 178-35 263-26v147H-40Z"
          fill="#73b6bf"
        />
        <path
          d="M-52 292C87 239 132 211 259 218s180 60 303 42 190-83 308-57 168 90 318 63 217-78 314-48v118H-52Z"
          fill="#c0d9bd"
        />
        {/* A distant blue ridge and its near-side turquoise fold. */}
        <path
          d="M850 335c70-53 105-90 170-94 132-6 200-103 347-100l114 21v188H850Z"
          fill="#7c8cc6"
        />
        <path
          d="M1000 334c50-34 70-49 100-54 107-15 159-99 246-105-28 29-48 78-18 132l-328 37Z"
          fill="#8eb6ce"
        />
        {/* The house sits on the crest, not on a floating decorative tile. */}
        <g transform="translate(719 154)">
          <path d="m-3 0 43-27L84 0v54H-3Z" fill="#f6f8f6" />
          <path d="M58-14h13v-22H58Z" fill="#e8edee" />
          <path d="m-12 2 51-35 54 35-7 9-47-30L-5 11Z" fill="#4a527f" />
          <path d="m39-19 47 30v43H39Z" fill="#d5dfe8" />
          <path d="M10 17h16v19H10Z" fill="#9bbac5" />
          <path d="M55 15h17v18H55Z" fill="#818aaf" />
          <path d="M35 25h15v29H35Z" fill="#545e80" />
          <path
            d="M8 56h80"
            stroke="#4e7f76"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        {/* Slender stylised trees. Filled canopies, restrained fine trunks. */}
        <g>
          <path
            d="M400 223v-44m-1 27-12-12m13 0 10-10"
            stroke="#407a75"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M371 178c0-23 14-54 28-54s29 31 29 54c0 16-12 28-29 28s-28-12-28-28Z"
            fill="#75aba0"
          />
          <path
            d="M399 202v-49"
            stroke="#407a75"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M1035 251v-46"
            stroke="#52776c"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M1005 206c0-20 15-52 30-52s31 32 31 52c0 17-13 29-31 29s-30-12-30-29Z"
            fill="#92b68c"
          />
          <path
            d="M1035 230v-48m0 32 12-12"
            stroke="#52776c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M660 233v-36"
            stroke="#477e79"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M637 192c0-17 11-41 23-41s24 24 24 41c0 13-11 23-24 23s-23-10-23-23Z"
            fill="#87b8a4"
          />
          <path
            d="M660 215v-40"
            stroke="#477e79"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M-55 294c102-33 230-39 341-7s186 25 300-9 184-55 310-26 201 65 307 38 180-15 292 14v28c-132-16-221 23-333 8s-174-25-285-10-218 19-331 0-187 0-297 1S43 315-55 342Z"
          fill="#b1d6c5"
          opacity=".9"
        />
        <path
          d="M-31 309c166-20 237 20 369 15s194-25 334-17 248 44 394 25 266-22 403-3"
          stroke="#eff7f3"
          strokeOpacity=".52"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
