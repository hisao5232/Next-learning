"use client";

import { useState } from "react";
import CounterButton from "./components/CounterButton";

export default function Home() {
  return (
    <main className="p-8">
      {/* h1 を大きく、太く */}
      <h1 className="text-4xl font-bold mb-6">
        Next.js 学習プロジェクト
      </h1>

      {/* コンポーネントを呼び出し */}
      <CounterButton />
    </main>
  );
}
