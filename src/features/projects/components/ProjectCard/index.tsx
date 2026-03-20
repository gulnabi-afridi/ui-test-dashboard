"use client";

import { useState, useEffect } from "react";
import { GlobalOutlined } from "@ant-design/icons";
import { useProjects } from "../../hooks";
import { TAB_BASE, TAB_INACTIVE, TAB_ACTIVE, TAB_ACTIVE_FIRST, TAB_ACTIVE_OTHER, getProjectIcon } from "@/lib/constants";
import SEOInsights from "../SEOInsights";
import Skeleton from "./Skeleton";
import CreateModal from "./CreateModal";
import Header from "./Header";
import EmptyState from "./EmptyState";

export default function ProjectCard() {
  const { data: projects, isLoading } = useProjects();
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewEmpty, setPreviewEmpty] = useState(false);
  const [pendingSelect, setPendingSelect] = useState<string | null>(null);

  useEffect(() => {
    if (!pendingSelect || !projects || projects.length === 0) return;
    const idx = projects.findIndex((p) => p.PROJECT === pendingSelect);
    if (idx !== -1) {
      setActiveIndex(idx);
      setPreviewEmpty(false);
      setPendingSelect(null);
    }
  }, [projects, pendingSelect]);

  useEffect(() => {
    if (projects && projects.length > 0 && activeIndex >= projects.length) {
      setActiveIndex(projects.length - 1);
    }
  }, [projects, activeIndex]);

  if (isLoading) {
    return <Skeleton />;
  }

  if (!projects || projects.length === 0 || previewEmpty) {
    return (
      <div className="bg-white rounded-[20px] p-3 w-full max-w-[800px]">
        <div className="px-4 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="flex-1 min-w-0">
              <Header />
            </div>
            {projects && projects.length > 0 && (
              <button
                onClick={() => setPreviewEmpty(false)}
                className="self-end sm:self-auto sm:ml-3 shrink-0 text-[11px] sm:text-[12px] text-[#3E4FEA] bg-[#3E4FEA1A] border border-[#3E4FEA] px-3 py-1 rounded-full"
              >
                ← Back
              </button>
            )}
          </div>
        </div>
        <EmptyState onProjectCreated={(name) => setPendingSelect(name)} />
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, projects.length - 1);
  const activeProject = projects[safeIndex];

  if (!activeProject) return null;

  return (
    <div className="bg-white rounded-[20px] p-3 w-full max-w-[800px]">
      <div className="px-4 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <div className="flex-1 min-w-0">
            <Header />
          </div>
          <button
            onClick={() => setPreviewEmpty(true)}
            className="self-end sm:self-auto sm:ml-3 shrink-0 text-[11px] sm:text-[12px] text-secondary bg-[#F5F8FA] border border-[#E9EAEB] px-3 py-1 rounded-full hover:bg-[#eef0f3] transition-colors"
          >
            Preview empty
          </button>
        </div>
      </div>

      <div className="flex items-end overflow-x-auto overflow-y-hidden relative z-10 ml-[19px] custom-scrollbar">
        {projects.map((project, index) => {
          const icon = getProjectIcon(project.PROJECT);
          const isActive = index === activeIndex;
          return (
            <button
              key={project.PROJECT}
              onClick={() => setActiveIndex(index)}
              className={`${TAB_BASE} ${isActive ? TAB_ACTIVE : TAB_INACTIVE} ${isActive && index === 0 ? TAB_ACTIVE_FIRST : ""} ${isActive && index !== 0 ? TAB_ACTIVE_OTHER : ""}`}
            >
              <div className={`flex items-center gap-2 rounded-[100px] capitalize px-3 sm:px-4 py-2 ${isActive ? "bg-[#3E4FEA1A] text-[#3E4FEA] border-[1.5px] border-[#3E4FEA]" : "bg-[#F5F8FA] text-[#2B456B]"}`}>
                <span className="shrink-0 flex items-center justify-center">
                  {project.THUMBNAIL ? (
                    <img src={project.THUMBNAIL} alt="" className="w-[18px] h-[18px] rounded-full object-cover" />
                  ) : icon ? (
                    <img src={icon.src} alt="" width={18} height={18} />
                  ) : (
                    <GlobalOutlined />
                  )}
                </span>
                <span>{project.PROJECT.length > 12 ? project.PROJECT.slice(0, 12) + "…" : project.PROJECT}</span>
              </div>
              {isActive && (
                <span
                  className="absolute -bottom-1 left-[2px] w-[calc(100%-4px)] h-[5px] bg-white rounded-t-sm"
                  aria-hidden
                />
              )}
            </button>
          );
        })}
        <CreateModal triggerClassName={`${TAB_BASE} ${TAB_INACTIVE}`} onProjectCreated={(name) => setPendingSelect(name)} />
      </div>

      <div
        key={activeProject.PROJECT}
        className="bg-white border border-border rounded-[20px] rounded-tl-[10px] p-4 relative z-0 -mt-[1px]"
      >
        <SEOInsights project={activeProject.PROJECT} />
      </div>
    </div>
  );
}
