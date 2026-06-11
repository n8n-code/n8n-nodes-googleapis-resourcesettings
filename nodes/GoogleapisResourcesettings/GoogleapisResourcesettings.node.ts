import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';

export class GoogleapisResourcesettings implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Resourcesettings',
		name: 'N8nDevGoogleapisResourcesettings',
		icon: { light: 'file:./googleapis-resourcesettings.svg', dark: 'file:./googleapis-resourcesettings.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Resource Settings API controls GCP resource behavior across Cloud Resource Hierarchy.',
		defaults: { name: 'Googleapis Resourcesettings' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisResourcesettingsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription
		],
	};
}
