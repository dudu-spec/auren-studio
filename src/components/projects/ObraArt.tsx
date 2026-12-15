/**
 * Ilustrações vetoriais de "obra" para o portfólio da Casa Verde.
 * Desenhadas em código (sem fotos) para manter o caráter de projeto conceito:
 * linhas finas na cor do acento, silhueta arquitetônica e horizonte urbano.
 */

type Variant = 0 | 1 | 2 | 3;

export function ObraArt({ variant, className = "" }: { variant: number; className?: string }) {
  const v = (variant % 4) as Variant;

  return (
    <svg
      viewBox="0 0 400 250"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMax meet"
    >
      <g
        stroke="var(--accent)"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
        vectorEffect="non-scaling-stroke"
      >
        {/* horizonte / cidade ao fundo */}
        <g opacity="0.35">
          <path d="M0 200h400" />
          <path d="M18 200V172M30 200V186M44 200V164M58 200V180" />
          <path d="M340 200V176M354 200V188M368 200V168M382 200V182" />
        </g>

        {v === 0 && (
          <g>
            {/* casa térrea com telhado inclinado */}
            <path d="M92 200V112h216v88" />
            <path d="M74 112 200 52l126 60" />
            <path d="M92 200h216" />
            <rect x="112" y="130" width="46" height="34" />
            <rect x="176" y="130" width="46" height="34" />
            <rect x="240" y="130" width="46" height="34" />
            <path d="M188 200v-36h24v36" />
            <path d="M263 200v-20h16v20" />
            <path d="M129 130v34M119 147h32" opacity="0.5" />
            <path d="M193 130v34M183 147h32" opacity="0.5" />
            <path d="M257 130v34M247 147h32" opacity="0.5" />
            <path d="M262 86V64h13v22" />
          </g>
        )}

        {v === 1 && (
          <g>
            {/* torre comercial com blocos laterais */}
            <path d="M146 200V58h108v142" />
            <path d="M254 200V104h64v96" />
            <path d="M82 200V148h64v52" />
            <path d="M64 200h272" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={160 + c * 23}
                  y={74 + r * 30}
                  width="13"
                  height="18"
                  opacity="0.75"
                />
              )),
            )}
            {[0, 1].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`s${r}-${c}`}
                  x={266 + c * 17}
                  y={118 + r * 28}
                  width="10"
                  height="16"
                  opacity="0.6"
                />
              )),
            )}
            <path d="M288 104V96M272 96h32" opacity="0.6" />
            <path d="M96 162h36M96 176h36" opacity="0.6" />
            <rect x="182" y="182" width="34" height="18" opacity="0.8" />
          </g>
        )}

        {v === 2 && (
          <g>
            {/* galpão com telhado serrilhado */}
            <path d="M64 200V132l48-26 48 26 48-26 48 26 48-26 24 13v81" />
            <path d="M64 200h272" />
            <path d="M112 106v26M208 106v26M304 106v26" opacity="0.45" />
            <rect x="92" y="152" width="44" height="40" />
            <rect x="152" y="152" width="44" height="40" />
            <rect x="212" y="152" width="44" height="40" />
            <path d="M272 200v-34h20v34" />
            <path d="M282 166v34" opacity="0.5" />
            <path d="M72 132h48M120 132h48" opacity="0.4" />
            <path d="M92 168h44M152 168h44M212 168h44" opacity="0.4" />
          </g>
        )}

        {v === 3 && (
          <g>
            {/* retrofit: casa em obras com andaimes */}
            <path d="M96 200V114h204v86" />
            <path d="M78 114 198 58l120 56" />
            <path d="M96 200h204" />
            <rect x="120" y="134" width="42" height="30" opacity="0.8" />
            <rect x="178" y="134" width="42" height="30" opacity="0.8" />
            <path d="M182 200v-34h30v34" opacity="0.8" />
            <g opacity="0.45">
              <path d="M84 200V108M312 200V108M84 130h228M84 160h228M84 190h228" />
              <path d="M84 108 312 200M312 108 84 200" strokeDasharray="4 6" opacity="0.5" />
            </g>
            <path d="M232 148h10v10h-10z" opacity="0.5" />
          </g>
        )}
      </g>

      {/* base luminosa */}
      <ellipse cx="200" cy="204" rx="150" ry="10" fill="var(--accent)" opacity="0.07" />
    </svg>
  );
}
