"use client";

import { Tooltip } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";

interface InfoTooltipProps {
  title: string;
}

export default function InfoTooltip({ title }: InfoTooltipProps) {
  return (
    <Tooltip title={title}>
      <InfoCircleOutlined className="ml-1 cursor-help" style={{ color: "#ABABAB", fontSize: 12, width: 12, height: 12 }} />
    </Tooltip>
  );
}
