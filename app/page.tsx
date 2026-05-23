"use client";

import { useState } from "react";
import CounterButton from "./components/CounterButton";
import TextInput from "./components/TextInput";
import Button from "./components/Button";
import Modal from "./components/Modal";

export default function Home() {
  const [message, setMessage] = useState("");
  // モーダルの開閉状態を管理
  const [isModalOpen, setIsModalOpen] = useState(false);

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
        </div>

        {/* サイズ違いのボタン */}
        <div className="mb-4 space-y-2">
          <Button
            label="小さいボタン"
            onClick={() => setMessage("小さいボタンが押されました")}
            size="small"
          />
        </div>

        {/* メッセージ表示 */}
        {message && (
          <p className="text-lg font-semibold text-blue-600 mt-4">
            {message}
          </p>
        )}
      </section>

      {/* モーダルセクション */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">モーダル</h2>
        <Button
          label="モーダルを開く"
          onClick={() => setIsModalOpen(true)}
          color="blue"
          size="medium"
        />

        {/* モーダルコンポーネント */}
        <Modal
          isOpen={isModalOpen}
          title="確認ダイアログ"
          onClose={() => setIsModalOpen(false)}
        >
          <p>このモーダルは state で開閉制御されています。</p>
          <p className="mt-2">背景や「×」ボタン、「閉じる」ボタンで閉じられます。</p>
        </Modal>
      </section>

    </main>
  );
}
