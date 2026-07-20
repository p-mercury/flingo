import { Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { Certificate, ICertificate } from "aws-cdk-lib/aws-certificatemanager";
import { IPublicHostedZone, PublicHostedZone } from "aws-cdk-lib/aws-route53";

import { CfnEndpoint, EventBus } from "aws-cdk-lib/aws-events";
import { Secret } from "aws-cdk-lib/aws-secretsmanager";

export interface BackboneStackProps extends StackProps {
	readonly stage: "DEVELOPMENT" | "PRODUCTION";
	readonly hostedZoneName: string;
	readonly certificateId: string;
	readonly hostedZoneId: string;
	readonly namespace: string;
	readonly hostname: string;
	readonly activeRegions: string[];
}

export class BackboneStack extends Stack {
	readonly stage: "DEVELOPMENT" | "PRODUCTION";
	readonly certificate: ICertificate;
	readonly hostname: string;
	readonly namespace: string;
	readonly hostedZone: IPublicHostedZone;
	readonly eventBusGlobalEndpoint: CfnEndpoint;
	readonly primaryEventBus: EventBus;
	readonly secondaryEventBus: EventBus;
	readonly auth0Secret: Secret;
	readonly activeRegions: string[];

	constructor(scope: Construct, id: string, props: BackboneStackProps) {
		const { stage, hostname, namespace, activeRegions, ...stackProps } = props;

		super(scope, id, stackProps);

		this.stage = stage;
		this.hostname = props.hostname;
		this.namespace = props.namespace;
		this.activeRegions = props.activeRegions;

		this.auth0Secret = new Secret(this, "Auth0Secret", {
			replicaRegions: this.activeRegions
				.filter((r) => r !== this.region)
				.map((r) => ({ region: r })),
		});

		this.hostedZone = PublicHostedZone.fromPublicHostedZoneAttributes(
			this,
			"HostedZone",
			{
				zoneName: props.hostedZoneName,
				hostedZoneId: props.hostedZoneId,
			},
		);

		this.certificate = Certificate.fromCertificateArn(
			this,
			"CustomDomainCertificate",
			`arn:aws:acm:us-east-1:${this.account}:certificate/${
				props.certificateId
			}`,
		);
	}
}
