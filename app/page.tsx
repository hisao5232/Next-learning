"use client";

import { useState } from "react";
import CounterButton from "./components/CounterButton";
import TextInput from "./components/TextInput";
import Button from "./components/Button";
import Modal from "./components/Modal";
import Card from "./components/Card";
import List from "./components/List";

export default function Home() {
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // サンプルデータ
  const users = [
    { id: 1, name: "太郎", age: 25, city: "東京" },
    { id: 2, name: "花子", age: 30, city: "大阪" },
    { id: 3, name: "次郎", age: 28, city: "京都" },
    { id: 4, name: "美咲", age: 26, city: "福岡" },
  ];

  const products = [
    { id: 1, name: "ノートPC", price: 120000, stock: 5 },
    { id: 2, name: "マウス", price: 3000, stock: 15 },
    { id: 3, name: "キーボード", price: 8000, stock: 8 },
  ];

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Next.js 学習プロジェクト
      </h1>

      {/* カウンターセクション */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">カウンター</h2>
        <Card
          title="シンプルカウンター"
          description="ボタンをクリックしてカウント数を増やします"
        >
          <CounterButton />
        </Card>
      </section>

      {/* テキスト入力セクション */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">テキスト入力</h2>
        <Card
          title="テキスト入力フォーム"
          description="テキストを入力して送信できます"
        >
          <TextInput />
        </Card>
      </section>

      {/* ボタンのバリエーション */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">ボタンのバリエーション</h2>

        <Card
          title="色違いのボタン"
          description="異なる色のボタンを試してみてください"
        >
          <div className="space-y-2">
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
        </Card>

        <Card
          title="サイズ違いのボタン"
          description="異なるサイズのボタンを試してみてください"
        >
          <div className="space-y-2">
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
        </Card>

        {message && (
          <div className="mt-4 p-4 bg-blue-100 border border-blue-400 rounded">
            <p className="text-lg font-semibold text-blue-600">
              {message}
            </p>
          </div>
        )}
      </section>

      {/* モーダルセクション */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">モーダル</h2>
        <Card
          title="モーダルデモ"
          description="ボタンをクリックするとモーダルが表示されます"
        >
          <Button
            label="モーダルを開く"
            onClick={() => setIsModalOpen(true)}
            color="blue"
            size="medium"
          />
        </Card>

        {/* モーダルコンポーネント */}
        <Modal
          isOpen={isModalOpen}
          title="確認ダイアログ"
          onClose={() => setIsModalOpen(false)}
        >
          <p>このモーダルは state で開閉制御されています。</p>
          <p className="mt-2">「×」ボタンや「閉じる」ボタンで閉じられます。</p>
        </Modal>
      </section>

      {/* List セクション */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">リスト表示</h2>

        <Card
          title="ユーザー一覧"
          description="複数のユーザー情報をリストで表示"
        >
          <List items={users} title="登録ユーザー" />
        </Card>

        <Card
          title="商品一覧"
          description="複数の商品情報をリストで表示"
        >
          <List items={products} title="取扱商品" />
        </Card>
      </section>
      
    </main>
  );
}
