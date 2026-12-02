import { getAgentDir, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { truncateToWidth, visibleWidth } from "@earendil-works/pi-tui";
import { createPreferences } from "../../src/config.ts";
import { registerFocusMode } from "../../src/controller.ts";

import { registerConfigurationGuidance } from "../../src/configuration-guidance.ts";

export default function focusMode(pi: ExtensionAPI) {
  registerConfigurationGuidance(pi, import.meta.url);
  const preferences = createPreferences(new URL("./config.json", import.meta.url), getAgentDir());
  registerFocusMode(pi, { truncate: truncateToWidth, measure: visibleWidth }, preferences);
}
