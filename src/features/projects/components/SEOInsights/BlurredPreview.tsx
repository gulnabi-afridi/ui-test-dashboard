"use client";

import { MOCK_CITATIONS } from "@/lib/constants";

export default function BlurredPreview() {
  return (
    <div className="blur-[6px] select-none pointer-events-none opacity-60">
      <div className="flex flex-col sm:flex-row">
        <div className="flex-1 flex flex-col gap-3 pb-4 sm:pb-0 sm:pr-4 border-b sm:border-b-0 sm:border-r border-border">
          <div>
            <p className="text-[14px] text-foreground mb-1">Domain Rating (DR)</p>
            <div className="flex items-center gap-3">
              <span className="text-[32px] font-medium text-primary">77</span>
              <div className="flex flex-col">
                <span className="text-[13px] text-green-500">+3</span>
                <span className="text-[14px] font-medium text-foreground">/100</span>
              </div>
            </div>
          </div>
          <svg width="100%" viewBox="0 0 200 118" style={{ display: "block" }}>
            <path d="M 20 100 A 80 80 0 1 1 180 100" fill="none" stroke="#E9EAEB" strokeWidth="18" strokeLinecap="round" />
            <path d="M 20 100 A 80 80 0 0 1 100 20" fill="none" stroke="#0080FF" strokeWidth="18" strokeLinecap="round" opacity="0.5" />
          </svg>
        </div>

        <div className="flex-1 flex flex-col gap-3 py-4 sm:py-0 sm:px-4 border-b sm:border-b-0 sm:border-r border-border">
          <div>
            <p className="text-[14px] text-foreground mb-1">Organic traffic</p>
            <div className="flex items-center gap-3">
              <span className="text-[32px] font-medium text-primary">429.9K</span>
              <span className="text-[13px] text-green-500">+31.8K</span>
            </div>
          </div>
          <div className="w-full h-[140px]">
            <svg
              className="h-full w-full"
              viewBox="0 0 200 80"
              preserveAspectRatio="xMidYMid meet"
              style={{ display: "block" }}
            >
              <polyline points="0,60 30,55 60,40 90,35 120,30 150,45 180,50 200,55" fill="none" stroke="#0080FF" strokeWidth="2" />
              <polyline points="0,60 30,55 60,40 90,35 120,30 150,45 180,50 200,55 200,80 0,80" fill="#0080FF" opacity="0.1" />
            </svg>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-3 sm:gap-0 sm:justify-between pt-4 sm:pt-0 sm:pl-4">
          <div>
            <p className="text-[14px] text-secondary mb-1">Keywords</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[32px] font-medium text-primary">273</span>
              <span className="text-[13px] text-green-500">+97</span>
            </div>
          </div>
          <div className="border-t border-border" />
          <div>
            <p className="text-[14px] text-secondary mb-1">Referring Domains</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[32px] font-medium text-primary">561</span>
              <span className="text-[13px] text-green-500">+12</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center gap-1 pb-3 mb-4 border-b border-border">
          <h3 className="text-[16px] font-medium text-foreground">AI Citations</h3>
        </div>

        <div className="relative rounded-lg border border-border p-4 overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-0">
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
                    <span className="text-[13px]" style={{ color: item.color }}>
                      ✦
                    </span>
                    <span className="text-[12px] text-secondary font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[28px] sm:text-[32px] font-bold text-primary leading-none">{item.count}</span>
                    {item.change !== null && (
                      <span
                        className={`text-[12px] font-medium ${item.change > 0 ? "text-green-500" : "text-orange-400"}`}
                      >
                        {item.change > 0 ? "+" : ""}
                        {item.change}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[12px]">
                    <span className="font-semibold text-primary">{item.pages}</span>
                    <span className="text-secondary">pages</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
