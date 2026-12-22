interface TechIconProps {
  iconId: string;
}

/**
 * Compact crisp brand badges for keyboard-style skill tiles.
 */
export function TechIcon({ iconId }: TechIconProps) {
  switch (iconId) {
    case "js":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f7df1e] font-mono text-[10px] font-bold text-zinc-950">
          JS
        </span>
      );
    case "ts":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#3178c6] font-mono text-[10px] font-bold text-white">
          TS
        </span>
      );
    case "react":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f2537] text-[#38bdf8]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        </span>
      );
    case "nextjs":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white font-mono text-[10px] font-extrabold text-zinc-950">
          N
        </span>
      );
    case "reactflow":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#e54826]/20 text-[#ff6b4a]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="6" height="5" rx="1.5" />
            <rect x="15" y="15" width="6" height="5" rx="1.5" />
            <path d="M9 6.5h3.5a2 2 0 0 1 2 2v7a2 2 0 0 0 2 2H15" />
          </svg>
        </span>
      );
    case "tailwind":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f292e] text-[#2dd4bf]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z" />
          </svg>
        </span>
      );
    case "html":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#e34f26] font-mono text-[9px] font-bold text-white">
          H5
        </span>
      );
    case "css":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#264de4] font-mono text-[9px] font-bold text-white">
          C3
        </span>
      );
    case "python":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1f3447] font-mono text-[10px] font-bold text-[#ffd43b]">
          Py
        </span>
      );
    case "node":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#183320] font-mono text-[9px] font-bold text-[#4ade80]">
          JS
        </span>
      );
    case "express":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-200 font-mono text-[10px] font-bold text-zinc-950">
          ex
        </span>
      );
    case "fastapi":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#009688] text-white">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
          </svg>
        </span>
      );
    case "socketio":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-100 text-zinc-950">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" />
          </svg>
        </span>
      );
    case "ws":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2b1a12] font-mono text-[9px] font-bold text-[#fb923c]">
          WS
        </span>
      );
    case "rest":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2a1512] font-mono text-[9px] font-bold text-[#e54826]">
          API
        </span>
      );
    case "jwt":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2b1424] font-mono text-[9px] font-bold text-[#f472b6]">
          JWT
        </span>
      );
    case "mongodb":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#133221] text-[#22c55e]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M12 2c2.5 3.6 4.5 6.8 4.5 10.6 0 3.3-1.8 5.9-4.5 7.4-2.7-1.5-4.5-4.1-4.5-7.4C7.5 8.8 9.5 5.6 12 2z" />
          </svg>
        </span>
      );
    case "postgres":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#182940] font-mono text-[9px] font-bold text-[#60a5fa]">
          PG
        </span>
      );
    case "redis":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#3a1212] font-mono text-[9px] font-bold text-[#ef4444]">
          RD
        </span>
      );
    case "aws":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2b200e] font-mono text-[9px] font-bold text-[#f59e0b]">
          AWS
        </span>
      );
    case "docker":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#102b3d] font-mono text-[9px] font-bold text-[#38bdf8]">
          DK
        </span>
      );
    case "actions":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1f2242] font-mono text-[9px] font-bold text-[#818cf8]">
          CI
        </span>
      );
    case "linux":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2a2510] font-mono text-[9px] font-bold text-[#facc15]">
          LX
        </span>
      );
    case "firebase":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#33210b] font-mono text-[9px] font-bold text-[#fbbf24]">
          FB
        </span>
      );
    case "openai":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f2e24] font-mono text-[9px] font-bold text-[#34d399]">
          AI
        </span>
      );
    case "langchain":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#102c25] font-mono text-[9px] font-bold text-[#6ee7b7]">
          LC
        </span>
      );
    case "pinecone":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f2736] font-mono text-[9px] font-bold text-[#38bdf8]">
          PC
        </span>
      );
    case "agents":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#311410] font-mono text-[9px] font-bold text-[#ff6b4a]">
          AG
        </span>
      );
    case "n8n":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#36111c] font-mono text-[9px] font-bold text-[#fb7185]">
          n8n
        </span>
      );
    case "google":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#16273d] font-mono text-[10px] font-bold text-[#60a5fa]">
          G
        </span>
      );
    case "jest":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#34161e] font-mono text-[9px] font-bold text-[#f87171]">
          JT
        </span>
      );
    case "git":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#361c10] font-mono text-[9px] font-bold text-[#fb923c]">
          Git
        </span>
      );
    case "postman":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#381d0f] font-mono text-[9px] font-bold text-[#fb923c]">
          PM
        </span>
      );
    case "angular":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#3a0a15] font-mono text-[9px] font-bold text-[#ff4d6d]">
          NG
        </span>
      );
    case "scss":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#361529] font-mono text-[8.5px] font-bold text-[#f472b6]">
          SCSS
        </span>
      );
    case "figma":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2e1612] font-mono text-[9px] font-bold text-[#fb7185]">
          FG
        </span>
      );
    case "redux":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#24163c] font-mono text-[9px] font-bold text-[#a78bfa]">
          RDX
        </span>
      );
    case "zustand":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2f1e0e] font-mono text-[9px] font-bold text-[#fbbf24]">
          ZUS
        </span>
      );
    case "reactquery":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#381216] font-mono text-[9px] font-bold text-[#f87171]">
          RQ
        </span>
      );
    case "graphql":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#38112d] font-mono text-[9px] font-bold text-[#f472b6]">
          GQL
        </span>
      );
    case "webpack":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#122738] font-mono text-[9px] font-bold text-[#7dd3fc]">
          WP
        </span>
      );
    case "mysql":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f2933] font-mono text-[9px] font-bold text-[#38bdf8]">
          SQL
        </span>
      );
    case "vitest":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2b240c] font-mono text-[9px] font-bold text-[#facc15]">
          VT
        </span>
      );
    case "supertest":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0e2d24] font-mono text-[9px] font-bold text-[#34d399]">
          ST
        </span>
      );
    case "agile":
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#102636] font-mono text-[9px] font-bold text-[#38bdf8]">
          AGL
        </span>
      );
    default:
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1f2c14] font-mono text-[9px] font-bold text-[#a3e635]">
          OA
        </span>
      );
  }
}
