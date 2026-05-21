"use client";

import { useState } from "react";

export default function CounterButton() {
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* カウント表示 */}
      <p className="text-2xl mb-4">{count}</p>

      {/* ボタン */}
      <button
        onClick={() => setCount(count + 1)}
        className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        カウントアップ
      </button>
    </div>
  );
}
