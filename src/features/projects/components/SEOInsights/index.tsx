"use client";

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

function SEOInsightsSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border">
        <div className="h-5 w-28 bg-gray-200 rounded" />
      </div>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 mb-6">
        <div className="flex-1 flex flex-col gap-3 pb-4 sm:pb-0 sm:pr-4 border-b sm:border-b-0 sm:border-r border-border">
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-8 w-20 bg-gray-200 rounded" />
          <div className="h-[110px] bg-gray-100 rounded-lg" />
        </div>
        <div className="flex-1 flex flex-col gap-3 py-4 sm:py-0 sm:px-4 border-b sm:border-b-0 sm:border-r border-border">
          <div className="h-4 w-28 bg-gray-200 rounded" />
          <div className="h-8 w-20 bg-gray-200 rounded" />
          <div className="h-[140px] bg-gray-100 rounded-lg" />
        </div>
        <div className="flex-1 flex flex-col gap-4 pt-4 sm:pt-0 sm:pl-4">
          <div>
            <div className="h-4 w-20 bg-gray-200 rounded mb-2" />
            <div className="h-8 w-16 bg-gray-200 rounded" />
          </div>
          <div className="border-t border-border" />
          <div>
            <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
            <div className="h-8 w-16 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border">
        <div className="h-5 w-24 bg-gray-200 rounded" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex flex-col gap-2 px-3 first:pl-0">
            <div className="h-3 w-20 bg-gray-200 rounded" />
            <div className="h-7 w-12 bg-gray-200 rounded" />
            <div className="h-3 w-24 bg-gray-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SEOInsights({ project }: SEOInsightsProps) {
  const { data: metricsData, isLoading: metricsLoading } = useProjectMetrics(project);
  const { data: trafficData, isLoading: trafficLoading } = useTrafficHistory(project);

  if (metricsLoading || trafficLoading) {
    return <SEOInsightsSkeleton />;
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
