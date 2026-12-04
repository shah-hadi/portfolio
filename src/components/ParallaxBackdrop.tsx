export function ParallaxBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Distant mountain ridge layer (slowest) */}
      <div className="parallax-track-slow absolute bottom-0 left-0 flex h-[48vh] w-[200%] opacity-[0.14]">
        {[0, 1].map((idx) => (
          <svg
            key={idx}
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            className="h-full w-1/2 shrink-0 fill-[#2b303c]"
          >
            <path d="M0,360 L0,235 L110,165 L230,220 L370,120 L515,205 L660,105 L820,195 L980,130 L1120,210 L1275,140 L1440,235 L1440,360 Z" />
          </svg>
        ))}
      </div>

      {/* Mid pine ridge silhouettes */}
      <div className="parallax-track-mid absolute bottom-0 left-0 flex h-[34vh] w-[200%] opacity-[0.22]">
        {[0, 1].map((idx) => (
          <svg
            key={idx}
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            className="h-full w-1/2 shrink-0 fill-[#1c2029]"
          >
            <path d="M0,280 L0,205 L45,205 L62,155 L78,205 L118,205 L142,135 L165,205 L210,205 L228,162 L245,205 L310,205 L335,120 L360,205 L415,205 L430,170 L446,205 L520,205 L548,132 L575,205 L635,205 L655,152 L676,205 L750,205 L780,115 L810,205 L870,205 L890,160 L910,205 L990,205 L1018,138 L1045,205 L1120,205 L1142,155 L1164,205 L1245,205 L1272,126 L1300,205 L1375,205 L1395,165 L1414,205 L1440,205 L1440,280 Z" />
          </svg>
        ))}
      </div>

      {/* Foreground dark cedar treeline */}
      <div className="parallax-track-fast absolute bottom-0 left-0 flex h-[22vh] w-[200%] opacity-[0.38]">
        {[0, 1].map((idx) => (
          <svg
            key={idx}
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-1/2 shrink-0 fill-[#111319]"
          >
            <path d="M0,200 L0,155 L30,155 L42,110 L54,155 L95,155 L112,92 L128,155 L175,155 L188,122 L202,155 L265,155 L284,88 L302,155 L360,155 L378,116 L396,155 L465,155 L488,95 L510,155 L580,155 L598,125 L616,155 L690,155 L712,84 L735,155 L810,155 L828,118 L845,155 L920,155 L942,96 L965,155 L1040,155 L1058,124 L1076,155 L1155,155 L1178,90 L1200,155 L1280,155 L1298,120 L1316,155 L1395,155 L1415,104 L1440,155 L1440,200 Z" />
          </svg>
        ))}
      </div>

      {/* Top and bottom dark canvas fades to preserve foreground text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(13,14,18,0.85) 0%, rgba(13,14,18,0.28) 42%, rgba(13,14,18,0.72) 82%, rgba(13,14,18,0.96) 100%)',
        }}
      />
    </div>
  );
}
