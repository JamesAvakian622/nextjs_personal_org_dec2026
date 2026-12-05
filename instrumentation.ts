import { SeverityNumber } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
const isConfigured = Boolean(token && host);

if (!isConfigured && process.env.NODE_ENV !== "production") {
  const missingVariable = token
    ? "NEXT_PUBLIC_POSTHOG_HOST"
    : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
  console.warn(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  );
}

export const loggerProvider = new LoggerProvider({
  resource: resourceFromAttributes({ "service.name": "meridian-nextjs" }),
  processors: isConfigured
    ? [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host!.replace(/\/$/, "")}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token!}`,
              "Content-Type": "application/json",
            },
          }),
        }),
      ]
    : [],
});

// Keep this logger isolated so only log records added by this integration reach PostHog.
export const posthogLogger = isConfigured
  ? loggerProvider.getLogger("posthog-meridian")
  : null;

export function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    posthogLogger?.emit({
      body: "PostHog log capture configured",
      severityNumber: SeverityNumber.INFO,
      attributes: { log_source: "posthog_integration" },
    });
  }
}
