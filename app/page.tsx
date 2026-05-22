"use client";

import { useState } from "react";
import CounterButton from "./components/CounterButton";
import TextInput from "./components/TextInput";
import Button from "./components/Button";

export default function Home() {
  const [message, setMessage] = useState("");
  
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Next.js 学習プロジェクト
      </h1>

      {/* カウンターコンポーネント */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">カウンター</h2>
        <CounterButton />
      </section>

      {/* テキスト入力コンポーネント */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">テキスト入力</h2>
        <TextInput />
      </section>

       {/* Button コンポーネントの使用例 */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">ボタンのバリエーション</h2>
        
        {/* 色違いのボタン */}
        <div className="mb-4 space-y-2">
          <Button
            label="青いボタン"
            onClick={() => setMessage("青いボタンが押されました")}
            color="blue"
          />
          <Button
            label="緑のボタン"
            onClick={() => setMessage("緑のボタンが押されました")}
            color="green"
          />
          <Button
            label="赤いボタン"
            onClick={() => setMessage("赤いボタンが押されました")}
            color="red"
          />
        </div>

        {/* サイズ違いのボタン */}
        <div className="mb-4 space-y-2">
          <Button
            label="小さいボタン"
            onClick={() => setMessage("小さいボタンが押されました")}
            size="small"
          />
          <Button
            label="中サイズボタン"
            onClick={() => setMessage("中サイズボタンが押されました")}
            size="medium"
          />
          <Button
            label="大きいボタン"
            onClick={() => setMessage("大きいボタンが押されました")}
            size="large"
          />
        </div>

        {/* メッセージ表示 */}
        {message && (
          <p className="text-lg font-semibold text-blue-600 mt-4">
            {message}
          </p>
        )}
      </section>

    </main>
  );
}
