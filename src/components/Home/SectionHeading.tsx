export default function SectionHeading({
  title,
  highlight,
  color,
}: {
  title: string;
  highlight: string;
  color: string;
}) {
  return (
    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold text-blue-900">
        {title} <span className={color}>{highlight}</span>
      </h2>
      <div className={`w-20 h-1 mx-auto mt-2 rounded ${color}`} />
    </div>
  );
}
