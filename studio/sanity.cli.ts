import { defineCliConfig } from "sanity/cli";
import { DATASET, PROJECT_ID } from "./project";

export default defineCliConfig({
  api: { projectId: PROJECT_ID, dataset: DATASET },
  deployment: { appId: "lxbxrzrbqq0n8dybzxv0bslo" },
});
