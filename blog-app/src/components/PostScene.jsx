import { getPostScene } from '../postScene'

const INK = 'var(--color-ink)'

// Electrons circle the nucleus: one group moves sideways, the other up and down
function Code() {
  return (
    <>
      {[0, 60, 120].map((angle, index) => (
        <g key={angle} transform={`translate(100 100) rotate(${angle})`}>
          <ellipse rx="88" ry="32" fill="none" stroke="currentColor" strokeWidth="9" />
          <g className="scene-orbit-x" style={{ '--shift': `${index * -0.9}s` }}>
            <g className="scene-orbit-y" style={{ '--shift': `${index * -0.9}s` }}>
              <circle r="10" fill={INK} />
            </g>
          </g>
        </g>
      ))}
      <circle cx="100" cy="100" r="17" fill={INK} className="scene-pulse" />
    </>
  )
}

function Trip() {
  return (
    <>
      <g className="scene-sunrise">
        <g className="scene-turn">
          {[0, 30, 60, 90, 120, 150].map((angle) => (
            <rect
              key={angle}
              x="44"
              y="66"
              width="112"
              height="8"
              rx="4"
              fill="currentColor"
              transform={`rotate(${angle} 100 70)`}
            />
          ))}
          <circle cx="100" cy="70" r="38" fill="currentColor" />
        </g>
      </g>
      <path d="M76 200L142 92L200 200Z" fill={INK} opacity="0.75" />
      <path d="M0 200L62 78L140 200Z" fill={INK} />
      <path d="M62 78L82 110L70 104L61 116L53 104L45 111Z" fill="white" />
      <g className="scene-drift" fill="white">
        <circle cx="118" cy="128" r="11" />
        <circle cx="134" cy="121" r="15" />
        <circle cx="151" cy="128" r="11" />
        <rect x="118" y="125" width="33" height="14" />
      </g>
    </>
  )
}

function Question() {
  return (
    <g className="scene-swing">
      <path
        d="M58 66C58 38 78 22 102 22C128 22 146 40 146 63C146 98 102 94 102 132"
        fill="none"
        stroke="currentColor"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <circle cx="102" cy="176" r="17" fill={INK} className="scene-bounce" />
    </g>
  )
}

function Hello() {
  return (
    <g className="scene-swing">
      <path
        d="M52 20H148C172 20 188 38 188 62V104C188 128 172 146 148 146H100L58 184V146H52C28 146 12 128 12 104V62C12 38 28 20 52 20Z"
        fill="currentColor"
      />
      <ellipse cx="72" cy="70" rx="9" ry="13" fill={INK} className="scene-blink" />
      <ellipse cx="128" cy="70" rx="9" ry="13" fill={INK} className="scene-blink" />
      <path
        d="M66 98C78 122 122 122 134 98"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
      />
    </g>
  )
}

function Writing() {
  return (
    <>
      <circle cx="100" cy="100" r="92" fill="currentColor" />
      <g transform="rotate(-8 100 100)">
        <rect x="50" y="36" width="100" height="128" rx="12" fill="white" />
        {[66, 90, 114, 138].map((y, index) => (
          <path
            key={y}
            d={`M66 ${y}H${index === 3 ? 108 : 134}`}
            pathLength="1"
            stroke={INK}
            strokeWidth="7"
            strokeLinecap="round"
            className="scene-write"
            style={{ '--shift': `${index * 0.45}s` }}
          />
        ))}
        <g className="scene-pencil">
          <path d="M112 138L118 118L166 70L180 84L132 132Z" fill={INK} />
        </g>
      </g>
    </>
  )
}

function Space() {
  return (
    <>
      {[[30, 50], [168, 36], [28, 138], [174, 120]].map(([x, y], index) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="7"
          fill="white"
          className="scene-twinkle"
          style={{ '--shift': `${index * -0.5}s` }}
        />
      ))}
      <g transform="rotate(24 100 100)">
        <g className="scene-hover">
          <path d="M82 146H118L100 192Z" fill="white" className="scene-flame" />
          <path d="M72 96L44 138L74 134ZM128 96L156 138L126 134Z" fill={INK} />
          <path d="M100 10C136 44 136 100 122 146H78C64 100 64 44 100 10Z" fill="currentColor" />
          <circle cx="100" cy="76" r="17" fill={INK} />
        </g>
      </g>
    </>
  )
}

function Plane() {
  return (
    <>
      <g fill="white" className="scene-pass">
        <circle cx="50" cy="150" r="14" />
        <circle cx="70" cy="142" r="19" />
        <circle cx="91" cy="150" r="14" />
        <rect x="50" y="146" width="41" height="18" />
      </g>
      <g className="scene-hover">
        <g transform="rotate(-12 100 95)">
          <path d="M28 88L12 48H34L62 82Z" fill={INK} />
          <path
            d="M26 82H146C172 82 190 92 190 101C190 110 172 116 146 116H54C36 116 26 104 26 82Z"
            fill="currentColor"
          />
          <path d="M84 100H124L76 152H56Z" fill={INK} />
          <path d="M94 82H118L92 46H76Z" fill={INK} />
          <circle cx="156" cy="97" r="6" fill={INK} />
        </g>
      </g>
    </>
  )
}

function Car() {
  return (
    <>
      <path
        d="M-60 172H260"
        stroke="white"
        strokeWidth="8"
        strokeDasharray="28 20"
        className="scene-road"
      />
      <g className="scene-rumble">
        <path
          d="M14 142V108C14 98 22 92 32 90L50 88L74 54C78 48 84 46 90 46H126C132 46 138 48 142 54L162 88C178 90 188 98 188 112V142Z"
          fill="currentColor"
        />
        <path d="M68 86L86 60H100V86ZM110 60H126L144 86H110Z" fill={INK} />
      </g>
      {[56, 146].map((x) => (
        <g key={x} className="scene-wheel">
          <circle cx={x} cy="144" r="22" fill={INK} />
          <path d={`M${x} 130V158M${x - 14} 144H${x + 14}`} stroke="white" strokeWidth="6" />
        </g>
      ))}
    </>
  )
}

function Music() {
  return (
    <>
      <g className="scene-swing">
        <path d="M66 36L160 16V48L82 65V150H66Z" fill="currentColor" />
        <path d="M144 40H160V130H144Z" fill="currentColor" />
        <ellipse cx="58" cy="150" rx="26" ry="20" fill={INK} />
        <ellipse cx="136" cy="130" rx="26" ry="20" fill={INK} />
      </g>
      {[24, 176].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy="84"
          r="9"
          fill="white"
          className="scene-bounce"
          style={{ '--shift': `${index * -0.7}s` }}
        />
      ))}
    </>
  )
}

function Sport() {
  return (
    <>
      <ellipse cx="100" cy="188" rx="46" ry="8" fill={INK} className="scene-shadow" />
      <g className="scene-dribble">
        <g className="scene-wheel">
          <circle cx="100" cy="124" r="56" fill="white" />
          <path d="M100 102L121 117L113 142H87L79 117Z" fill={INK} />
          <path
            d="M100 102V70M121 117L151 105M113 142L132 169M87 142L68 169M79 117L49 105"
            stroke={INK}
            strokeWidth="7"
          />
          <circle cx="100" cy="124" r="56" fill="none" stroke="currentColor" strokeWidth="9" />
        </g>
      </g>
    </>
  )
}

function Game() {
  return (
    <g className="scene-swing">
      <path
        d="M58 56H142C172 56 188 86 192 126C195 158 166 166 150 144L140 130H60L50 144C34 166 5 158 8 126C12 86 28 56 58 56Z"
        fill="currentColor"
      />
      <path d="M60 76V112M42 94H78" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <circle cx="132" cy="106" r="10" fill={INK} className="scene-pulse" />
      <circle cx="154" cy="84" r="10" fill="white" className="scene-pulse" />
    </g>
  )
}

function Food() {
  return (
    <g className="scene-swing">
      <path d="M18 50C70 18 130 18 182 50L104 188Z" fill="currentColor" />
      <path
        d="M18 50C70 18 130 18 182 50"
        fill="none"
        stroke={INK}
        strokeWidth="17"
        strokeLinecap="round"
      />
      {[[72, 76], [124, 82], [98, 124]].map(([x, y], index) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="13"
          fill={index === 1 ? 'white' : INK}
          className="scene-pulse"
          style={{ '--shift': `${index * -0.5}s` }}
        />
      ))}
    </g>
  )
}

function Party() {
  return (
    <>
      <rect x="34" y="96" width="132" height="92" rx="10" fill="currentColor" />
      <rect x="90" y="96" width="20" height="92" fill={INK} />
      <g className="scene-lid">
        <rect x="24" y="72" width="152" height="30" rx="8" fill={INK} />
        <path
          d="M100 72C64 70 48 26 76 26C94 26 100 52 100 72C100 52 106 26 124 26C152 26 136 70 100 72Z"
          fill="none"
          stroke="white"
          strokeWidth="11"
          strokeLinejoin="round"
        />
      </g>
    </>
  )
}

function Santa() {
  return (
    <>
      {[16, 60, 142, 186].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy="60"
          r="6"
          fill="white"
          className="scene-snow"
          style={{ '--shift': `${index * -0.8}s` }}
        />
      ))}
      <g className="scene-nod">
        <circle cx="100" cy="112" r="50" fill="#ffd9c2" />
        <path
          d="M46 108C40 160 68 192 100 192C132 192 160 160 154 108C146 128 126 130 100 130C74 130 54 128 46 108Z"
          fill="white"
        />
        <path d="M48 84C56 34 104 8 164 34C148 40 146 58 152 84Z" fill="#e5263a" />
        <circle cx="166" cy="38" r="15" fill="white" />
        <rect x="38" y="74" width="124" height="24" rx="12" fill="white" />
        <ellipse cx="80" cy="112" rx="6" ry="8" fill={INK} className="scene-blink" />
        <ellipse cx="120" cy="112" rx="6" ry="8" fill={INK} className="scene-blink" />
        <circle cx="100" cy="126" r="9" fill="#e5263a" />
        <path
          d="M84 148C90 160 110 160 116 148"
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    </>
  )
}

function Animal() {
  return (
    <g className="scene-nod">
      <path d="M36 92L34 24L84 56ZM164 92L166 24L116 56Z" fill={INK} />
      <path
        d="M100 46C146 46 172 78 172 114C172 154 140 180 100 180C60 180 28 154 28 114C28 78 54 46 100 46Z"
        fill="currentColor"
      />
      <ellipse cx="72" cy="106" rx="9" ry="13" fill={INK} className="scene-blink" />
      <ellipse cx="128" cy="106" rx="9" ry="13" fill={INK} className="scene-blink" />
      <path d="M88 128H112L100 141Z" fill={INK} />
      <path
        d="M100 140C100 156 82 158 77 148M100 140C100 156 118 158 123 148"
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </g>
  )
}

function Love() {
  return (
    <>
      <path
        d="M100 178C20 122 14 84 22 60C34 24 82 24 100 62C118 24 166 24 178 60C186 84 180 122 100 178Z"
        fill="currentColor"
        className="scene-beat"
      />
      <path
        d="M50 82C50 68 58 60 68 60"
        fill="none"
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        className="scene-beat"
      />
    </>
  )
}

function Money() {
  return (
    <>
      <ellipse cx="100" cy="184" rx="54" ry="9" fill={INK} />
      <g className="scene-coin">
        <circle cx="100" cy="92" r="76" fill={INK} />
        <circle cx="100" cy="92" r="62" fill="currentColor" />
        <path
          d="M124 70C118 54 78 54 78 74C78 96 124 86 124 110C124 130 82 130 76 112M100 46V138"
          fill="none"
          stroke={INK}
          strokeWidth="12"
          strokeLinecap="round"
        />
      </g>
    </>
  )
}

function Movie() {
  return (
    <>
      <rect x="20" y="82" width="160" height="104" rx="12" fill="currentColor" />
      <path d="M86 110L126 134L86 158Z" fill={INK} className="scene-pulse" />
      <g className="scene-clap">
        <rect x="20" y="48" width="160" height="30" rx="6" fill={INK} />
        <path d="M50 48H70L56 78H36ZM98 48H118L104 78H84ZM146 48H166L152 78H132Z" fill="white" />
      </g>
    </>
  )
}

function Study() {
  return (
    <>
      <path d="M8 52H192V172H8Z" fill={INK} />
      <path d="M100 62C76 40 42 38 18 44V160C42 154 76 156 100 176Z" fill="white" />
      <path d="M100 62C124 40 158 38 182 44V160C158 154 124 156 100 176Z" fill="white" />
      <path
        d="M36 76C54 73 70 76 84 84M36 102C54 99 70 102 84 110M36 128C54 125 70 128 84 136"
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M100 62C124 40 158 38 182 44V160C158 154 124 156 100 176Z"
        fill="currentColor"
        className="scene-page"
      />
    </>
  )
}

function Star() {
  return (
    <>
      <g className="scene-turn">
        {[0, 45, 90, 135].map((angle) => (
          <rect
            key={angle}
            x="4"
            y="95"
            width="192"
            height="10"
            rx="5"
            fill="white"
            transform={`rotate(${angle} 100 100)`}
          />
        ))}
      </g>
      <path
        d="M100 22L123 72L178 78L137 115L149 169L100 141L51 169L63 115L22 78L77 72Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="round"
        className="scene-beat"
      />
      <ellipse cx="84" cy="96" rx="6" ry="10" fill={INK} className="scene-blink" />
      <ellipse cx="116" cy="96" rx="6" ry="10" fill={INK} className="scene-blink" />
    </>
  )
}

function Idea() {
  return (
    <>
      {[-70, -35, 0, 35, 70].map((angle, index) => (
        <g key={angle} transform={`rotate(${angle} 100 90)`}>
          <rect
            x="95"
            y="0"
            width="10"
            height="22"
            rx="5"
            fill="white"
            className="scene-twinkle"
            style={{ '--shift': `${index * -0.25}s` }}
          />
        </g>
      ))}
      <path
        d="M100 34C68 34 46 58 46 88C46 114 66 124 72 148H128C134 124 154 114 154 88C154 58 132 34 100 34Z"
        fill="currentColor"
      />
      <path
        d="M84 146V108L100 92L116 108V146"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        strokeLinejoin="round"
        className="scene-twinkle"
      />
      <path d="M74 152H126V166H74ZM82 172H118L110 188H90Z" fill={INK} />
    </>
  )
}

function Rain() {
  return (
    <>
      {[56, 86, 116, 146].map((x, index) => (
        <path
          key={x}
          d={`M${x} 126L${x - 9} 154`}
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
          className="scene-drop"
          style={{ '--shift': `${index * -0.37}s` }}
        />
      ))}
      <g className="scene-sway" fill="currentColor">
        <circle cx="54" cy="88" r="32" />
        <circle cx="96" cy="62" r="44" />
        <circle cx="146" cy="86" r="34" />
        <rect x="54" y="78" width="92" height="42" />
      </g>
    </>
  )
}

function Home() {
  return (
    <>
      {[0, 1, 2].map((index) => (
        <circle
          key={index}
          cx="146"
          cy="36"
          r="11"
          fill="white"
          className="scene-smoke"
          style={{ '--shift': `${index * -1}s` }}
        />
      ))}
      <rect x="134" y="42" width="24" height="50" fill={INK} />
      <path d="M36 94H164V186H36Z" fill="currentColor" />
      <path d="M14 104L100 28L186 104" fill={INK} />
      <rect x="54" y="120" width="34" height="32" rx="4" fill="white" className="scene-twinkle" />
      <path d="M108 186V130H144V186Z" fill={INK} />
    </>
  )
}

function Flower() {
  return (
    <g className="scene-swing">
      <path d="M100 96V194" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path d="M100 168C122 168 142 154 144 130C120 130 102 144 100 168Z" fill={INK} />
      <g className="scene-turn">
        {[0, 45, 90, 135].map((angle) => (
          <ellipse
            key={angle}
            cx="100"
            cy="74"
            rx="68"
            ry="20"
            fill="currentColor"
            transform={`rotate(${angle} 100 74)`}
          />
        ))}
      </g>
      <circle cx="100" cy="74" r="21" fill="white" />
    </g>
  )
}

// For titles without a known topic: the first letter on a shape that differs by title
function Letter({ title }) {
  const letter = title.match(/\p{L}/u)?.[0].toUpperCase() ?? '*'
  const seed = letter.codePointAt(0) + title.trim().split(/\s+/).length
  const petals = 2 + (seed % 4)
  const motions = ['scene-bounce', 'scene-swing', 'scene-beat']

  return (
    <>
      <g className="scene-turn" fill="currentColor">
        {Array.from({ length: petals }, (_, index) => (
          <rect
            key={index}
            x="10"
            y="58"
            width="180"
            height="84"
            rx={seed % 2 ? 42 : 10}
            transform={`rotate(${(180 / petals) * index} 100 100)`}
          />
        ))}
      </g>
      <g className={motions[seed % motions.length]}>
        <text
          x="100"
          y="134"
          textAnchor="middle"
          fontSize="96"
          fill={INK}
          className="font-display font-black"
        >
          {letter}
        </text>
      </g>
    </>
  )
}

const drawings = {
  code: Code,
  space: Space,
  plane: Plane,
  car: Car,
  music: Music,
  sport: Sport,
  game: Game,
  food: Food,
  santa: Santa,
  party: Party,
  animal: Animal,
  love: Love,
  money: Money,
  movie: Movie,
  study: Study,
  star: Star,
  idea: Idea,
  rain: Rain,
  home: Home,
  flower: Flower,
  trip: Trip,
  question: Question,
  hello: Hello,
  letter: Letter,
  writing: Writing,
}

// Decoration only, so it is hidden from screen readers
function PostScene({ post, className = '' }) {
  const Drawing = drawings[getPostScene(post)]

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <Drawing title={post.title} />
    </svg>
  )
}

export default PostScene
