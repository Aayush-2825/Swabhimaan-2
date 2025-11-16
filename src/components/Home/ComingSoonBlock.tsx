export default function ComingSoonBlock({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full border mx-auto">
      <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
      <span className="text-sm font-medium">{text}</span>
    </div>
  );
}
