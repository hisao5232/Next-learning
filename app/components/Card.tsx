interface CardProps {
  title: string; // カードのタイトル
  description: string; // カードの説明
  children?: React.ReactNode; // カード内の追加コンテンツ（オプション）
}

export default function Card({
  title,
  description,
  children,
}: CardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-4">
      {/* タイトル */}
      <h3 className="text-xl font-bold mb-2">{title}</h3>

      {/* 説明 */}
      <p className="text-gray-600 mb-4">{description}</p>

      {/* 追加コンテンツ */}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
