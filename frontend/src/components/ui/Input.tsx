export default function Input({ label, ...props }: any) {
  return (
    <div className="flex flex-col space-y-1">
      {label && <label className="text-sm text-gray-700">{label}</label>}
      <input
        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
        {...props}
      />
    </div>
  );
}
