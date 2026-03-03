import React from 'react';

export const TrustedBy: React.FC = () => {
  const trustText = "TRUSTED BY 10,000+ FOUNDERS";
  
  return (
    <section className="bg-[#00FF00] overflow-hidden py-4 border-[3px] border-[#111111]" aria-label="Trusted by founders">
      <div className="flex items-center gap-10 animate-scroll">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="text-[#111111] text-base font-extrabold flex items-center gap-2 whitespace-nowrap">
            {trustText}
            <i className="ti ti-star-filled text-xl" />
          </div>
        ))}
      </div>
    </section>
  );
};
