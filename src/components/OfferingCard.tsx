import svgPaths from "../imports/svg-8wj6at26tu";

interface OfferingCardProps {
  title: string;
  description: string;
  buttonText: string;
  popular?: boolean;
}

export function OfferingCard({ 
  title, 
  description, 
  buttonText,
  popular = false 
}: OfferingCardProps) {
  return (
    <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg h-[140px] p-6 relative">
      {popular && (
        <div className="absolute -top-3 left-6">
          <div className="bg-[color:var(--color-success-dark)] text-[color:var(--color-primary-foreground)] px-2 py-1 rounded flex items-center gap-1">
            <div className="w-3.5 h-3.5">
              <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                <path d={svgPaths.p3bb39f00} fill="var(--surface)" />
              </svg>
            </div>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[14.4px] tracking-[0.2004px]">Top pick</span>
          </div>
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[28.8px] mb-2">{title}</h3>
          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px]">
            {description}{" "}
            <span className="text-[color:var(--color-brand)] underline">Learn More</span>
          </p>
        </div>
        
        <button className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-3 py-[11.5px] rounded font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] absolute right-6 top-6 hover:bg-[color:var(--color-brand-hover)] transition-colors text-left">
          {buttonText}
        </button>
      </div>
    </div>
  );
}