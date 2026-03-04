import React from 'react';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  bgColor: string;
  buttonStyle: string;
  isPopular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ 
  title, 
  price, 
  period, 
  description, 
  features, 
  bgColor, 
  buttonStyle,
  isPopular = false 
}) => {
  return (
    <article className={`${bgColor} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative p-8 rounded-lg border-[3px] border-[#111111]`}>
      {isPopular && (
        <div className="absolute -translate-x-2/4 bg-[#111111] text-white text-xs font-bold rounded px-4 py-1 left-2/4 -top-3">
          MOST POPULAR
        </div>
      )}
      <h3 className="text-[#111111] text-2xl font-extrabold mb-4">
        {title}
      </h3>
      <div className="flex items-baseline mb-6">
        <span className="text-[#111111] text-5xl font-black">{price}</span>
        <span className="text-[#111111] text-base font-semibold">
          {period}
        </span>
      </div>
      <p className="text-[#111111] text-sm leading-[1.6] mb-6">
        {description}
      </p>
      <ul className="gap-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <i className="ti ti-square-check-filled text-xl text-[#111111] mt-0.5" />
            <span className="text-[#111111] text-sm font-semibold">
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <button className={`w-full ${buttonStyle} text-base font-bold text-center rounded cursor-pointer px-6 py-3.5 border-[3px] border-[#111111] hover:opacity-90 transition-opacity`}>
        GET STARTED
      </button>
    </article>
  );
};

export const Pricing: React.FC = () => {
  const plans = [
    {
      title: "STARTER",
      price: "$0",
      period: "/mo",
      description: "Perfect for hobbyists exploring their first niche idea.",
      features: [
        "3 Niche Reports / mo",
        "Basic Keyword Data",
        "Community Support"
      ],
      bgColor: "bg-[#00FF88]",
      buttonStyle: "bg-white text-[#111111]"
    },
    {
      title: "PRO",
      price: "$49",
      period: "/mo",
      description: "For serious indie hackers shipping products weekly.",
      features: [
        "Unlimited Niche Reports",
        "Sentiment Analysis",
        "Competitor Tracking",
        "Priority Support"
      ],
      bgColor: "bg-[#FFD700]",
      buttonStyle: "bg-[#111111] text-white",
      isPopular: true
    },
    {
      title: "ENTERPRISE",
      price: "$199",
      period: "/mo",
      description: "Scale your agency with automated market research.",
      features: [
        "API Access",
        "White-label Reports",
        "Dedicated Account Manager"
      ],
      bgColor: "bg-[#FF88FF]",
      buttonStyle: "bg-white text-[#111111]"
    }
  ];

  return (
    <section id="pricing" className="bg-[#FFFEF5] px-5 py-20 max-sm:py-10">
      <h2 className="text-[#111111] text-5xl font-black text-center mb-[60px] max-sm:text-[32px]">
        SIMPLE PRICING
      </h2>
      <div className="max-w-[1200px] grid grid-cols-3 gap-8 mx-auto max-md:grid-cols-1 max-md:max-w-[400px]">
        {plans.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </section>
  );
};
