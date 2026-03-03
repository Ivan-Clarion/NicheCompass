import React from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  number: string;
  bgColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, number, bgColor }) => {
  return (
    <article className={`${bgColor} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative p-8 rounded-lg border-[3px] border-[#111111]`}>
      <div className="w-12 h-12 bg-white flex items-center justify-center mb-6 rounded-lg border-[3px] border-[#111111]">
        <i className={`ti ti-${icon} text-2xl text-[#111111]`} />
      </div>
      <h3 className="text-[#111111] text-xl font-extrabold mb-4">
        {title}
      </h3>
      <p className="text-[#111111] text-sm leading-[1.6] mb-6">
        {description}
      </p>
      <div className="w-full h-0.5 bg-[#111111] mb-4" />
      <div className="text-[#111111] text-5xl font-black">{number}</div>
    </article>
  );
};

export const HowItWorks: React.FC = () => {
  const features = [
    {
      icon: "target",
      title: "FIND HIDDEN NICHES",
      description: "Identify low-competition keywords with high purchase intent before anyone else.",
      number: "01",
      bgColor: "bg-[#FFD700]"
    },
    {
      icon: "chart-bar",
      title: "ANALYZE SENTIMENT",
      description: "AI reads between the lines on Reddit, Twitter, and niche forums to find pain points.",
      number: "02",
      bgColor: "bg-[#00FF88]"
    },
    {
      icon: "rocket",
      title: "VALIDATE INSTANTLY",
      description: "Generate landing page copy and MVP ideas tailored to the specific problem.",
      number: "03",
      bgColor: "bg-[#FF88FF]"
    }
  ];

  return (
    <section id="features" className="px-5 py-20 max-sm:py-10">
      <h2 className="text-[#111111] text-5xl font-black text-center mb-[60px] max-sm:text-[32px]">
        HOW IT WORKS
      </h2>
      <div className="max-w-[1200px] grid grid-cols-3 gap-8 mx-auto max-md:grid-cols-1 max-md:max-w-[500px]">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
};
