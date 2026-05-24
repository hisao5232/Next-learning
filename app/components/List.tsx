interface ListItem {
  id: number; // リストアイテムの一意のID
  name: string; // アイテムの名前
  [key: string]: any; // その他のプロパティ
}

interface ListProps {
  items: ListItem[]; // 配列データ
  title?: string; // リストのタイトル（オプション）
}

export default function List({ items, title }: ListProps) {
  return (
    <div>
      {title && <h3 className="text-lg font-bold mb-3">{title}</h3>}

      <div className="space-y-2">
        {/* map で配列をループして表示 */}
        {items.map((item) => (
          <div
            key={item.id} // ← React は key で各要素を識別
            className="p-4 bg-gray-50 border border-gray-200 rounded"
          >
            <p className="font-semibold">{item.name}</p>
            {/* その他のプロパティも表示可能 */}
            {Object.entries(item).map(([key, value]) => {
              // id と name は既に表示したからスキップ
              if (key === "id" || key === "name") return null;
              return (
                <p key={key} className="text-sm text-gray-600">
                  {key}: {String(value)}
                </p>
              );
            })}
          </div>
        ))}
      </div>

      {/* アイテムがない場合 */}
      {items.length === 0 && (
        <p className="text-gray-500">アイテムがありません</p>
      )}
    </div>
  );
}
