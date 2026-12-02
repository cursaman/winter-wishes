"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Kind = "christmas" | "newyear";

const greetings: Record<Kind, { title: string; ornament: string; message: string }> = {
  christmas: {
    title: "메리 크리스마스!",
    ornament: "✶",
    message: "함께한 순간들이 별처럼 빛나는 연말이에요.\n당신의 크리스마스가 포근한 웃음과 사랑으로 가득하길 바랍니다.\n메리 크리스마스! 🎄",
  },
  newyear: {
    title: "새해 복 많이 받으세요!",
    ornament: "✧",
    message: "새로운 한 해가 밝아옵니다.\n바라는 일마다 좋은 빛이 스며들고, 평범한 하루에도 기쁨이 가득하길 바라요.\n새해 복 많이 받으세요! ✨",
  },
};

export default function Home() {
  const [kind, setKind] = useState<Kind>("christmas");
  const [copyLabel, setCopyLabel] = useState("인사말 복사하기");
  const [shareLabel, setShareLabel] = useState("공유하기");
  const [snow, setSnow] = useState<Array<{ left: string; size: string; duration: string; delay: string; drift: string; symbol: string }>>([]);
  const greeting = greetings[kind];

  useEffect(() => {
    if (window.location.hash === "#newyear") setKind("newyear");
    setSnow(Array.from({ length: 34 }, (_, i) => ({
      left: `${Math.random() * 100}%`, size: `${8 + Math.random() * 10}px`,
      duration: `${11 + Math.random() * 17}s`, delay: `${-Math.random() * 25}s`,
      drift: `${(Math.random() - .5) * 130}px`, symbol: i % 4 === 0 ? "✧" : "•",
    })));
  }, []);

  function choose(next: Kind) {
    setKind(next);
    setCopyLabel("인사말 복사하기");
    window.history.replaceState(null, "", `#${next}`);
  }

  async function copyGreeting() {
    try {
      await navigator.clipboard.writeText(greeting.message);
      setCopyLabel("복사했어요!");
      window.setTimeout(() => setCopyLabel("인사말 복사하기"), 2200);
    } catch { setCopyLabel("복사할 수 없어요"); }
  }

  async function shareGreeting() {
    const data = { title: "겨울의 안부", text: greeting.message, url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* dismissed */ }
    } else {
      try {
        await navigator.clipboard.writeText(data.url);
        setShareLabel("링크를 복사했어요!");
        window.setTimeout(() => setShareLabel("공유하기"), 2200);
      } catch { setShareLabel("공유할 수 없어요"); }
    }
  }

  return <>
    <div className="snow" aria-hidden="true">{snow.map((flake, i) => <span key={i} style={{
      "--left": flake.left, "--size": flake.size, "--duration": flake.duration,
      "--delay": flake.delay, "--drift": flake.drift,
    } as React.CSSProperties}>{flake.symbol}</span>)}</div>
    <main className="wrap">
      <header className="top"><div className="brand">겨울의 안부 ✦</div><div className="year">CHRISTMAS · NEW YEAR</div></header>
      <section className="hero" aria-labelledby="heading">
        <div className="eyebrow">A LITTLE WISH FOR YOU</div>
        <h1 id="heading">마음을 전하는<br />가장 따뜻한 계절</h1>
        <p>반짝이는 크리스마스부터 희망찬 새해까지,<br />소중한 사람에게 작은 안부를 건네보세요.</p>
        <div className="stars" aria-hidden="true">✦ ✧ ✦</div>
      </section>
      <div className="scene" aria-label={kind === "christmas" ? "조명이 빛나는 크리스마스 밤 풍경" : "해가 떠오르는 새해 아침 풍경"} role="img">
        <Image className={`scene-image ${kind === "christmas" ? "active" : ""}`} src="/winter-tree-christmas-night.webp" alt="" fill priority sizes="(max-width: 900px) 100vw, 900px" />
        <Image className={`scene-image ${kind === "newyear" ? "active" : ""}`} src="/winter-tree-sunrise.webp" alt="" fill priority sizes="(max-width: 900px) 100vw, 900px" />
        <span className="scene-caption" aria-hidden="true">{kind === "christmas" ? "고요한 크리스마스 밤" : "희망찬 새해 아침"}</span>
      </div>
      <section className="card" aria-label="인사 카드">
        <div className="tabs" role="tablist" aria-label="인사 종류">
          {(["christmas", "newyear"] as const).map((tab) => <button key={tab} className={`tab ${kind === tab ? "active" : ""}`} role="tab" aria-selected={kind === tab} aria-controls="greeting" id={`${tab}-tab`} tabIndex={kind === tab ? 0 : -1} onClick={() => choose(tab)} onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault(); const next = tab === "christmas" ? "newyear" : "christmas";
              choose(next); document.getElementById(`${next}-tab`)?.focus();
            }
          }}>{tab === "christmas" ? "크리스마스 인사" : "새해 인사"}</button>)}
        </div>
        <div id="greeting" className="card-body" role="tabpanel" aria-labelledby={`${kind}-tab`}>
          <div className="ornament" aria-hidden="true">{greeting.ornament}</div>
          <h2>{greeting.title}</h2><div className="message">{greeting.message}</div>
          <div className="actions"><button className="primary" onClick={copyGreeting}>{copyLabel}</button><button className="secondary" onClick={shareGreeting}>{shareLabel}</button></div>
        </div>
      </section>
      <p className="hint">인사말을 복사해 메시지에 붙여 넣거나, 이 페이지를 공유해 마음을 전해보세요.</p>
      <footer className="footer">따뜻한 마음이 오래 머무는 겨울이 되기를 ✦</footer>
    </main>
  </>;
}
