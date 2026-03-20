"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { message } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import AddIcon from "@/components/icons/AddIcon";
import { useCreateProject } from "../../hooks";

interface CreateModalProps {
  triggerClassName?: string;
  onProjectCreated?: (name: string) => void;
}

export default function CreateModal({ triggerClassName, onProjectCreated }: CreateModalProps) {
  const [open, setOpen] = useState(false);
  const [projectUrl, setProjectUrl] = useState("");
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const { mutate, isPending } = useCreateProject();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const POPOVER_WIDTH = 268;
  const MARGIN = 8;

  const handleToggle = () => {
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const maxLeft = window.innerWidth - POPOVER_WIDTH - MARGIN;
      setPos({
        top: rect.bottom + MARGIN,
        left: Math.max(MARGIN, Math.min(rect.left, maxLeft)),
      });
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (
        popoverRef.current?.contains(e.target as Node) ||
        triggerRef.current?.contains(e.target as Node)
      )
        return;
      setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  const handleCreate = () => {
    if (!projectUrl.trim()) {
      message.warning("Please enter a project URL");
      return;
    }
    const trimmedUrl = projectUrl.trim();
    mutate(trimmedUrl, {
      onSuccess: () => {
        message.success("Project created successfully");
        setProjectUrl("");
        setOpen(false);
        onProjectCreated?.(trimmedUrl);
      },
      onError: () => {
        message.error("Failed to create project");
      },
    });
  };

  return (
    <>
      <button
        ref={triggerRef}
        onClick={handleToggle}
        type="button"
        className={triggerClassName}
      >
        <div className="flex items-center gap-2 rounded-[100px] capitalize bg-[#F5F8FA] text-[#2B456B] px-4 py-2">
          <span className="shrink-0 flex items-center justify-center">
            <AddIcon size={16} />
          </span>
          project
        </div>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popoverRef}
            style={{ top: pos.top, left: pos.left, position: "fixed" }}
            className="z-[9999] w-[268px] bg-white border border-border rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.10)] p-3"
          >
            <p className="text-[12px] font-medium text-secondary mb-2 px-1">
              Add new project
            </p>
            <div className="flex items-center gap-2 border border-border rounded-full px-3 py-2 bg-[#F5F8FA]">
              <input
                autoFocus
                type="text"
                placeholder="Your Website URL"
                value={projectUrl}
                onChange={(e) => setProjectUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                className="flex-1 min-w-0 text-[13px] text-foreground placeholder-muted outline-none bg-transparent"
              />
              <button
                onClick={handleCreate}
                disabled={isPending}
                className="shrink-0 text-primary hover:text-primary-hover transition-colors disabled:opacity-50"
              >
                <PlusCircleOutlined style={{ fontSize: 18, color: "#3E4FEA" }} />
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
