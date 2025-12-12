import { ReactNode } from 'react';

interface DivisionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  accentColor: string;
  gradient: string;
  glowColor: string;
}

function DivisionCard({ icon, title, description, gradient, glowColor }: DivisionCardProps) {
  return (
    <div className="group relative">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full transition-all duration-500 group-hover:border-gray-700 group-hover:transform group-hover:-translate-y-2">
        <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${gradient} mb-6 group-hover:shadow-lg group-hover:shadow-${glowColor}/50 transition-all duration-500`}>
          {icon}
        </div>

        <h3 className="text-3xl font-bold mb-4 text-white">
          Illuminated {title}
        </h3>

        <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
          {description}
        </p>

        <div className="mt-8 flex items-center text-sm font-medium text-gray-500 group-hover:text-gray-300 transition-colors">
          <span>Explore</span>
          <svg
            className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default DivisionCard;
