import CounterButton from "./components/CounterButton";
import TextInput from "./components/TextInput";

export default function Home() {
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
    </main>
  );
}
