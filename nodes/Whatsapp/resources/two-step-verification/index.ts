import type { INodeProperties } from 'n8n-workflow';

export const twoStepVerificationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Two Step Verification"
					]
				}
			},
			"options": [
				{
					"name": "Disable Two Step",
					"value": "Disable Two Step",
					"action": "Disable-Two-Step",
					"description": "Disable-Two-Step",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/settings/account/two-step"
						}
					}
				},
				{
					"name": "Enable Two Step",
					"value": "Enable Two Step",
					"action": "Enable-Two-Step",
					"description": "Enable-Two-Step",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/settings/account/two-step"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /settings/account/two-step",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Two Step Verification"
					],
					"operation": [
						"Disable Two Step"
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
						"Two Step Verification"
					],
					"operation": [
						"Disable Two Step"
					]
				}
			}
		},
		{
			"displayName": "POST /settings/account/two-step",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Two Step Verification"
					],
					"operation": [
						"Enable Two Step"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pin",
			"name": "pin",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "pin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Two Step Verification"
					],
					"operation": [
						"Enable Two Step"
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
						"Two Step Verification"
					],
					"operation": [
						"Enable Two Step"
					]
				}
			}
		},
];
