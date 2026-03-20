"use client";

import { Spin } from "antd";
import { useProjectMetrics, useTrafficHistory } from "../../hooks";
import { formatNumber } from "@/lib/format";
import DomainGauge from "./DomainGauge";
import TrafficChart from "./TrafficChart";
import MetricChange from "./MetricChange";
import InfoTooltip from "@/components/InfoTooltip";
import AICitations from "./AICitations";

interface SEOInsightsProps {
  project: string;
}

export default function SEOInsights({ project }: SEOInsightsProps) {
  const { data: metricsData, isLoading: metricsLoading } = useProjectMetrics(project);
  const { data: trafficData, isLoading: trafficLoading } = useTrafficHistory(project);

  if (metricsLoading || trafficLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spin size="large" />
      </div>
    );
  }

  const metrics = metricsData?.metrics;
  const oldMetrics = metricsData?.oldMetrics;

  if (!metrics) return null;

  return (
    <div>
      <div className="flex items-start gap-1 pb-3 mb-4 border-b border-border">
        <h3 className="text-[16px] font-medium text-foreground">SEO Insights</h3>
        <InfoTooltip title="Search engine optimization metrics for this project" />
      </div>

      <div className="flex flex-col sm:flex-row">
        <div className="flex-1 flex flex-col gap-3 pb-4 sm:pb-0 sm:pr-4 border-b sm:border-b-0 sm:border-r border-border">
          <div>
            <div className="flex items-start gap-1">
              <p className="text-[14px] text-foreground mb-1">Domain Rating (DR)</p>
              <InfoTooltip title="Domain Rating measures the strength of a website's backlink profile" />
            </div>
            <div className="flex items-justify-center items-center gap-3">
              <span className="text-[32px] font-medium text-primary">{metrics.DR}</span>
              <div className="flex flex-col">
                {oldMetrics && <MetricChange current={metrics.RD} old={oldMetrics.RD} />}
                <span className="text-[14px] font-medium text-foreground">/100</span>
              </div>
            </div>
          </div>
          <DomainGauge value={metrics.DR} />
        </div>

        <div className="flex-1 flex flex-col gap-3 py-4 sm:py-0 sm:px-4 border-b sm:border-b-0 sm:border-r border-border">
          <div>
            <p className="text-[14px] flex items-start gap-1 text-foreground mb-1">
              Organic traffic
              <InfoTooltip title="Estimated monthly organic search traffic" />
            </p>
            <div className="flex items-center gap-3">
              <span className="text-[32px] font-medium text-primary">{formatNumber(metrics.TRAFFIC)}</span>
              {oldMetrics && (
                <MetricChange current={metrics.TRAFFIC} old={oldMetrics.TRAFFIC} format />
              )}
            </div>
          </div>
          {trafficData && <TrafficChart data={trafficData} />}
        </div>

        <div className="flex-1 flex flex-col gap-3 sm:gap-0 sm:justify-between pt-4 sm:pt-0 sm:pl-4">
          <div>
            <p className="text-[14px] flex items-start gap-1 text-secondary mb-1">
              Keywords
              <InfoTooltip title="Number of keywords this site ranks for" />
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-[32px] font-medium text-primary">{metrics.KEYWORDS}</span>
              {oldMetrics && (
                <MetricChange current={metrics.KEYWORDS} old={oldMetrics.KEYWORDS} />
              )}
            </div>
          </div>

          <div className="border-t border-border" />

          <div>
            <p className="text-[14px] flex items-start gap-1 text-secondary mb-1">
              Referring Domains
              <InfoTooltip title="Number of unique domains linking to this site" />
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-[32px] font-medium text-primary">{metrics.RD}</span>
              {oldMetrics && <MetricChange current={metrics.RD} old={oldMetrics.RD} />}
            </div>
          </div>
        </div>
      </div>

      <AICitations />
    </div>
  );
}
