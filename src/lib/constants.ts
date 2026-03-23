export const TAB_BASE =
  "group shrink-0 relative h-full overflow-visible rounded-none rounded-t-[20px] py-2 border px-3 flex items-center cursor-pointer transition-colors";

export const TAB_INACTIVE = "border-transparent border-b-border text-secondary hover:text-foreground";

export const TAB_ACTIVE =
  "bg-white border-border border-b-transparent z-10 text-foreground before:content-[''] before:absolute before:-bottom-px before:border-b before:border-r before:border-border before:shadow-[5px_5px_0_0_#ffffff] after:content-[''] after:absolute after:-bottom-px after:border-b after:border-l after:border-border after:shadow-[-5px_5px_0_0_#ffffff]";

export const TAB_ACTIVE_FIRST =
  "sm:before:-left-[9.80%] before:-left-[10.3%] before:size-5 before:rounded-br-[15px] after:-right-5 after:size-5    after:rounded-bl-[15px]";

export const TAB_ACTIVE_OTHER =
  "before:-left-4 before:size-4 before:rounded-br-[15px] after:-right-5 after:size-5 after:rounded-bl-[15px]";

export const PROJECT_ICONS: Record<string, { src: string; width: number; height: number }> = {
  "ahoi-schiff": { src: "/icons/shiff.svg", width: 15.18, height: 15.18 },
  tableo: { src: "/icons/tableo.svg", width: 15.11, height: 15.11 },
  "21run": { src: "/icons/run.svg", width: 14.11, height: 14.11 },
};

export const MOCK_CITATIONS = [
  { name: "Overview", color: "var(--color-primary)", count: 57, change: -33, pages: 33, pagesChange: -23 },
  { name: "ChatGPT", color: "#10B981", count: 95, change: 8, pages: 33, pagesChange: 12 },
  { name: "Perplexity", color: "#8B5CF6", count: 73, change: null, pages: 58, pagesChange: -3 },
  { name: "Gemini", color: "#6366F1", count: 0, change: null, pages: 33, pagesChange: 20 },
  { name: "Copilot", color: "#3B82F6", count: 26, change: null, pages: 33, pagesChange: -19 },
];

export function getProjectIcon(projectName: string) {
  const key = projectName.toLowerCase();
  for (const [match, icon] of Object.entries(PROJECT_ICONS)) {
    if (key.includes(match)) return icon;
  }
  return null;
}
