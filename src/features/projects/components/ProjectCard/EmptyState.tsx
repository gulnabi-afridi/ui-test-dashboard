"use client";

import { useState } from "react";
import { message } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import AddIcon from "@/components/icons/AddIcon";
import { useCreateProject } from "../../hooks";
import { TAB_BASE, TAB_ACTIVE } from "@/lib/constants";
import InfoTooltip from "@/components/InfoTooltip";
import BlurredPreview from "../SEOInsights/BlurredPreview";

const FIRST_TAB_CORNERS =
  "before:-left-[20px] before:size-3 before:rounded-br-[10px] after:-right-5 after:size-5 after:rounded-bl-[15px]";

interface EmptyStateProps {
  onProjectCreated?: (name: string) => void;
  /** When false, renders only the inner content without the tab row and panel wrapper.
   *  Used by ProjectCard when the add-project tab is active. */
  standalone?: boolean;
}

export default function EmptyState({ onProjectCreated, standalone = true }: EmptyStateProps) {
  const [url, setUrl] = useState("");
  const { mutate, isPending } = useCreateProject();

  const handleCreate = () => {
    if (!url.trim()) {
      message.warning("Please enter a project URL");
      return;
    }
    const trimmedUrl = url.trim();
    mutate(trimmedUrl, {
      onSuccess: () => {
        message.success("Project created successfully");
        setUrl("");
        onProjectCreated?.(trimmedUrl);
      },
      onError: () => {
        message.error("Failed to create project");
      },
    });
  };

  const content = (
    <>
      <h3 className="text-[16px] font-medium flex items-center text-foreground mb-4 gap-1">
        SEO Insights & AI citations
        <InfoTooltip title="Add a project to view SEO and AI citation metrics" />
      </h3>

      <div className="relative rounded-xl overflow-hidden">
        <BlurredPreview />

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 px-4">
          <p className="text-[18px] sm:text-[24px] font-medium text-foreground text-center leading-snug mb-5">
            Add your first project
            <br />
            to view your Statistics
          </p>
          <div className="flex items-center w-full max-w-[362px] border-[1.5px] border-[#3E4FEA] rounded-full px-4 py-2.5 bg-white">
            <input
              type="text"
              placeholder="Your Website URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              className="flex-1 text-[14px] text-foreground placeholder-muted outline-none bg-transparent"
            />
            <button
              onClick={handleCreate}
              disabled={isPending}
              className="ml-2 text-primary hover:text-primary-hover transition-colors disabled:opacity-50"
            >
              <PlusCircleOutlined style={{ fontSize: 20, color: "#3E4FEA" }} />
            </button>
          </div>
        </div>
      </div>
    </>
  );

  if (!standalone) return content;

  return (
    <div>
      <div className="flex items-end overflow-x-auto overflow-y-hidden relative z-10 ml-[19px] pl-5 custom-scrollbar">
        <button className={`${TAB_BASE} ${TAB_ACTIVE} ${FIRST_TAB_CORNERS}`}>
          <div className="flex items-center gap-2 bg-[#3E4FEA1A] text-[#3E4FEA] border border-[#3E4FEA] rounded-[100px] capitalize px-3 sm:px-4 py-2">
            <span className="shrink-0 flex items-center justify-center">
              <AddIcon size={16} />
            </span>
            project
          </div>
          <span className="absolute -bottom-1 left-[2px] w-[calc(100%-4px)] h-[5px] bg-white rounded-t-sm" aria-hidden />
        </button>
      </div>

      <div className="bg-white border border-border rounded-[20px] rounded-tl-[10px] p-4 relative z-0 -mt-[1px]">
        {content}
      </div>
    </div>
  );
}
