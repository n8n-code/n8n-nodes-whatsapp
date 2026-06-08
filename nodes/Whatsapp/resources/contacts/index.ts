import type { INodeProperties } from 'n8n-workflow';

export const contactsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					]
				}
			},
			"options": [
				{
					"name": "Check Contact",
					"value": "Check Contact",
					"action": "Check-Contact",
					"description": "Check-Contact",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Check Contact"
					]
				}
			}
		},
		{
			"displayName": "Blocking",
			"name": "blocking",
			"type": "options",
			"default": "no_wait",
			"description": "Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).",
			"options": [
				{
					"name": "No Wait",
					"value": "no_wait"
				},
				{
					"name": "Wait",
					"value": "wait"
				}
			],
			"routing": {
				"send": {
					"property": "blocking",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Check Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contacts",
			"name": "contacts",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Array of contact phone numbers. The numbers can be in any standard telephone number format.",
			"routing": {
				"send": {
					"property": "contacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Check Contact"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"Check Contact"
					]
				}
			}
		},
];
