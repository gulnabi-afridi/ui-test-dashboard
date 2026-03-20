"use client";

import { MOCK_CITATIONS } from "@/lib/constants";
import InfoTooltip from "@/components/InfoTooltip";

const PLATFORM_ICONS: Record<string, string> = {
  Overview: "/icons/overview.svg",
  ChatGPT: "/icons/chatgpt.svg",
  Perplexity: "/icons/perplexity.svg",
  Gemini: "/icons/gemini.svg",
  Copilot: "/icons/copiolt.svg",
};

function PlatformIcon({ name }: { name: string }) {
  const src = PLATFORM_ICONS[name];
  if (!src) return <span className="text-[14px] leading-none">✦</span>;
  return <img src={src} alt={name} width={16} height={16} className="shrink-0" />;
}

function Delta({ value }: { value: number }) {
  const isPositive = value > 0;
  return (
    <span className={`text-[12px] font-medium ${isPositive ? "text-green-500" : "text-orange-400"}`}>
      {isPositive ? "+" : ""}{value}
    </span>
  );
}

export default function AICitations() {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-1 pb-3 mb-4 border-b border-border">
        <h3 className="text-[16px] font-medium text-foreground">AI Citations</h3>
        <InfoTooltip title="AI citation metrics across different platforms" />
      </div>

      <div className="relative rounded-lg border border-border p-4 overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-0 blur-[6px] select-none pointer-events-none">
          {MOCK_CITATIONS.map((item, index) => {
            const mobileFirst = index % 2 === 0;
            const desktopFirst = index % 3 === 0;
            return (
              <div
                key={item.name}
                className={[
                  "flex flex-col gap-1",
                  !mobileFirst ? "border-l border-border pl-5" : "pr-2",
                  desktopFirst
                    ? "sm:border-l-0 sm:pl-0 sm:pr-2"
                    : "sm:border-l sm:border-border sm:pl-5 sm:pr-0",
                ].join(" ")}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <PlatformIcon name={item.name} />
                  <span className="text-[12px] text-secondary font-medium">{item.name}</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[28px] sm:text-[32px] font-bold text-primary leading-none">
                    {item.count}
                  </span>
                  {item.change !== null && <Delta value={item.change} />}
                </div>
                <div className="flex items-center gap-1 text-[12px]">
                  <span className="font-semibold text-primary">{item.pages}</span>
                  <span className="text-secondary">pages</span>
                  <Delta value={item.pagesChange} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-white/60">
          <p className="text-[16px] sm:text-[18px] font-semibold text-foreground">
            AI Citations coming soon
          </p>
        </div>
      </div>
    </div>
  );
}
