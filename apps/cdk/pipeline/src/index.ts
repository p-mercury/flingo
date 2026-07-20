import { App } from "aws-cdk-lib";
import { createPipeline } from "./create-pipeline.js";

const APP = new App();

createPipeline(APP, {
	pipelineName: "flingo",
	buildCommands: ["pnpm run forcebuild"],

	stage: "DEVELOPMENT",

	account: "670794226643",
	stackPrefix: "Development",
	tags: {
		Environment: "DEVELOPMENT",
	},

	hostedZoneName: "flingo.io",
	hostedZoneId: "Z0069258DG3L9WMSMBWJ",
	hostname: "flingo.io",
	certificateId: "1ef6f394-09e5-44e7-8dbd-25d9a5776ebf",
	namespace: "flingo",
});
