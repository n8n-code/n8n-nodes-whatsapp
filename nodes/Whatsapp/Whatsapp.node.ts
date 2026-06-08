import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { usersDescription } from './resources/users';
import { applicationDescription } from './resources/application';
import { backupRestoreDescription } from './resources/backup-restore';
import { businessProfileDescription } from './resources/business-profile';
import { profileDescription } from './resources/profile';
import { twoStepVerificationDescription } from './resources/two-step-verification';
import { registrationDescription } from './resources/registration';
import { contactsDescription } from './resources/contacts';
import { messagesDescription } from './resources/messages';
import { groupsDescription } from './resources/groups';
import { mediaDescription } from './resources/media';
import { healthDescription } from './resources/health';
import { certificatesDescription } from './resources/certificates';
import { defaultDescription } from './resources/default';

export class Whatsapp implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'whatsapp',
		name: 'N8nDevWhatsapp',
		icon: { light: 'file:./whatsapp.png', dark: 'file:./whatsapp.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'See https://developers.facebook.com/docs/whatsapp',
		defaults: { name: 'whatsapp' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevWhatsappApi',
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
					"name": "Users",
					"value": "Users",
					"description": ""
				},
				{
					"name": "Application",
					"value": "Application",
					"description": ""
				},
				{
					"name": "Backup Restore",
					"value": "Backup Restore",
					"description": ""
				},
				{
					"name": "Business Profile",
					"value": "Business Profile",
					"description": ""
				},
				{
					"name": "Profile",
					"value": "Profile",
					"description": ""
				},
				{
					"name": "Two Step Verification",
					"value": "Two Step Verification",
					"description": ""
				},
				{
					"name": "Registration",
					"value": "Registration",
					"description": ""
				},
				{
					"name": "Contacts",
					"value": "Contacts",
					"description": ""
				},
				{
					"name": "Messages",
					"value": "Messages",
					"description": ""
				},
				{
					"name": "Groups",
					"value": "Groups",
					"description": ""
				},
				{
					"name": "Media",
					"value": "Media",
					"description": ""
				},
				{
					"name": "Health",
					"value": "Health",
					"description": ""
				},
				{
					"name": "Certificates",
					"value": "Certificates",
					"description": ""
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...usersDescription,
		...applicationDescription,
		...backupRestoreDescription,
		...businessProfileDescription,
		...profileDescription,
		...twoStepVerificationDescription,
		...registrationDescription,
		...contactsDescription,
		...messagesDescription,
		...groupsDescription,
		...mediaDescription,
		...healthDescription,
		...certificatesDescription,
		...defaultDescription
		],
	};
}
