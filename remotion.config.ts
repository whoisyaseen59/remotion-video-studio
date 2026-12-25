import path from "node:path";
import { Config } from "@remotion/cli/config";

// Resolve RemotionUI's "@/..." imports (mirrors "paths" in tsconfig.json).
Config.overrideBundlerConfig((currentConfiguration) => {
  currentConfiguration.resolve ??= {};
  currentConfiguration.resolve.alias ??= {};
  currentConfiguration.resolve.alias["@"] = path.resolve("./src");
  return currentConfiguration;
});
