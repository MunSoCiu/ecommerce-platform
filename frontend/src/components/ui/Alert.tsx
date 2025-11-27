export default function Alert({ type, title, message }: any) {
  const colors = {
    success: "bg-green-100 text-green-800 border-green-300",
    error: "bg-red-100 text-red-800 border-red-300",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
  };
  return (
    <div className={`border-l-4 p-4 rounded-md ${colors[type]}`}>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p>{message}</p>
    </div>
  );
}
