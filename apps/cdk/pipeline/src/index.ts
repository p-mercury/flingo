import { App } from "aws-cdk-lib";
import { createPipeline } from "./create-pipeline.js";
import { BuildEnvironmentVariableType } from "aws-cdk-lib/aws-codebuild";

const APP = new App();

createPipeline(APP, {
	pipelineName: "jumper-development",
	repositoryArn: "arn:aws:codecommit:eu-central-1:248111704443:jumper",
	branch: "development",
	buildCommands: ["pnpm run forcebuild"],

	stage: "DEVELOPMENT",

	account: "248111704443",
	stackPrefix: "Development",
	tags: {
		Environment: "DEVELOPMENT",
	},

	hostedZoneName: "jumper.de",
	hostedZoneId: "Z02411871120IKCE8B6VL",
	hostname: "dev.jumper.de",
	certificateId: "7e44806d-3f74-4adf-846f-f09b6e65e442",
	namespace: "development.jumper",
	activeRegions: ["eu-central-1", "eu-west-1"],

	environmentVariables: {
		DOCKER_USERNAME: {
			value:
				"arn:aws:secretsmanager:eu-central-1:248111704443:secret:DockerCredentials-5NjHpg:username",
			type: BuildEnvironmentVariableType.SECRETS_MANAGER,
		},
		DOCKER_PASSWORD: {
			value:
				"arn:aws:secretsmanager:eu-central-1:248111704443:secret:DockerCredentials-5NjHpg:password",
			type: BuildEnvironmentVariableType.SECRETS_MANAGER,
		},
	},
});

createPipeline(APP, {
	pipelineName: "jumper-production",
	repositoryArn: "arn:aws:codecommit:eu-central-1:248111704443:jumper",
	branch: "main",
	buildCommands: ["pnpm run forcebuild"],

	stage: "PRODUCTION",

	account: "248111704443",
	stackPrefix: "Production",
	tags: {
		Environment: "PRODUCTION",
	},

	hostedZoneName: "jumper.de",
	hostedZoneId: "Z02411871120IKCE8B6VL",
	hostname: "jumper.de",
	certificateId: "7e44806d-3f74-4adf-846f-f09b6e65e442",
	namespace: "production.jumper",
	activeRegions: ["eu-central-1", "eu-west-1"],

	environmentVariables: {
		DOCKER_USERNAME: {
			value:
				"arn:aws:secretsmanager:eu-central-1:248111704443:secret:DockerCredentials-5NjHpg:username",
			type: BuildEnvironmentVariableType.SECRETS_MANAGER,
		},
		DOCKER_PASSWORD: {
			value:
				"arn:aws:secretsmanager:eu-central-1:248111704443:secret:DockerCredentials-5NjHpg:password",
			type: BuildEnvironmentVariableType.SECRETS_MANAGER,
		},
		SENTRY_AUTH_TOKEN: {
			value:
				"arn:aws:secretsmanager:eu-central-1:248111704443:secret:SentryAuthToken-3cOz3P",
			type: BuildEnvironmentVariableType.SECRETS_MANAGER,
		},
		SENTRY_ORIGIN: {
			value:
				"https://b685b484d9542b28f70cf2497777d27b@o4509791429132288.ingest.de.sentry.io",
			type: BuildEnvironmentVariableType.PLAINTEXT,
		},
		SENTRY_PROJECT_ID: {
			value: "4511132026273872",
			type: BuildEnvironmentVariableType.PLAINTEXT,
		},
		SENTRY_PROJECT_SLUG: {
			value: "production-web-main",
			type: BuildEnvironmentVariableType.PLAINTEXT,
		},
		SENTRY_ORGANISATION_SLUG: {
			value: "vierroth-gmbh",
			type: BuildEnvironmentVariableType.PLAINTEXT,
		},
	},
});
