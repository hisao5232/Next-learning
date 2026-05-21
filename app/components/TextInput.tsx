"use client";

import { useState } from "react";

export default function TextInput() {
  // 入力値の状態管理
  const [input, setInput] = useState("");
  // 送信されたテキストを保存する state
  const [submitted, setSubmitted] = useState("");

  // 送信ボタン押下時の処理
  const handleSubmit = () => {
    console.log("送信されたテキスト:", input);
    // 送信されたテキストを別の state に保存
    setSubmitted(input);
    // 送信後、入力欄をクリア（任意）
    setInput("");
  };

  return (
    <div>
      <label htmlFor="textInput" className="block text-lg font-semibold mb-2">
        テキスト入力ラベル
      </label>

      {/* テキスト入力欄 */}
      <input
        id="textInput"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="何か入力してみてください..."
        className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
      />

      {/* 送信ボタン */}
      <button
        onClick={handleSubmit}
        className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 mb-4"
      >
        送信
      </button>

      {/* 送信されたテキストを表示 */}
      <p className="text-lg">
        送信されたテキスト: <span className="font-bold text-blue-600">{submitted}</span>
      </p>
    </div>
  );
}
