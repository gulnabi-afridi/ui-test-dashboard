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
          <svg width="100%" viewBox="0 0 200 80" style={{ display: "block" }}>
            <polyline points="0,60 30,55 60,40 90,35 120,30 150,45 180,50 200,55" fill="none" stroke="#0080FF" strokeWidth="2" />
            <polyline points="0,60 30,55 60,40 90,35 120,30 150,45 180,50 200,55 200,80 0,80" fill="#0080FF" opacity="0.1" />
          </svg>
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

      <div className="mt-5 pt-3 border-t border-border">
        <p className="text-[16px] font-medium text-foreground mb-3">AI Citations</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4">
          {MOCK_CITATIONS.map((item) => (
            <div key={item.name} className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-[13px]" style={{ color: item.color }}>✦</span>
                <span className="text-[12px] text-secondary font-medium">{item.name}</span>
              </div>
              <span className="text-[20px] font-bold text-primary">{item.count}</span>
              <span className="text-[11px] text-muted">{item.pages} pages</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
