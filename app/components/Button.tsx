interface ButtonProps {
  label: string; // ボタンのテキスト
  onClick: () => void; // クリック時の処理
  color?: "blue" | "green" | "red"; // ボタンの色（デフォルト: blue）
  size?: "small" | "medium" | "large"; // ボタンのサイズ（デフォルト: medium）
}

export default function Button({
  label,
  onClick,
  color = "blue",
  size = "medium",
}: ButtonProps) {
  // 色別の className を定定義
  const colorClasses = {
    blue: "bg-blue-500 hover:bg-blue-600",
    green: "bg-green-500 hover:bg-green-600",
    red: "bg-red-500 hover:bg-red-600",
  };

  // サイズ別の className を定義
  const sizeClasses = {
    small: "px-3 py-1 text-sm",
    medium: "px-6 py-2 text-base",
    large: "px-8 py-3 text-lg",
  };

  return (
    <button
      onClick={onClick}
      className={`${colorClasses[color]} ${sizeClasses[size]} text-white rounded transition-colors`}
    >
      {label}
    </button>
  );
}
