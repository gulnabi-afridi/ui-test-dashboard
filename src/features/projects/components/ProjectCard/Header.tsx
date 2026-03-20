"use client";

export default function Header() {
  return (
    <div className="flex items-center justify-between mb-4 sm:mb-0">
      <h2 className="text-[20px] sm:text-[24px] font-medium text-foreground">Projekte</h2>
      <div className="flex items-center gap-2">
        <button className="flex items-center justify-center h-[42px] gap-1.5 px-2.5 sm:px-3 bg-[#F5F8FA] py-1.5 rounded-full sm:rounded-[30px] text-[16px] font-medium text-foreground hover:bg-background transition-colors">
          <img src="/icons/trend-up.svg" alt="Trend" width={22} height={22} />
          <span className="hidden sm:inline">Detailed Analytics</span>
        </button>
        <button className="w-[42px] h-[42px] rounded-full bg-[#F5F8FA] flex items-center justify-center hover:bg-background transition-colors">
          <img src="/icons/export.svg" alt="Export" width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
