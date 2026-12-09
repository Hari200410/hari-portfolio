interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="text-center mb-16">
      <p className="text-cyan-400 uppercase tracking-[0.4em] text-sm">
        Portfolio
      </p>

      <h2 className="text-5xl font-bold text-white mt-2">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}

      <div className="w-24 h-1 bg-cyan-400 mx-auto mt-6 rounded-full"></div>
    </div>
  );
}