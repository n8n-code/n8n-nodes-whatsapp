import type { INodeProperties } from 'n8n-workflow';

export const backupRestoreDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Restore"
					]
				}
			},
			"options": [
				{
					"name": "Backup Settings",
					"value": "Backup Settings",
					"action": "Backup-Settings",
					"description": "Backup-Settings",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/settings/backup"
						}
					}
				},
				{
					"name": "Restore Settings",
					"value": "Restore Settings",
					"action": "Restore-Settings",
					"description": "Restore-Settings",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/settings/restore"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /settings/backup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Restore"
					],
					"operation": [
						"Backup Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "Used to encrypt backup data for security",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Restore"
					],
					"operation": [
						"Backup Settings"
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
						"Backup Restore"
					],
					"operation": [
						"Backup Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /settings/restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Restore"
					],
					"operation": [
						"Restore Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "The data that was returned by the /v1/settings/backup API call",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Restore"
					],
					"operation": [
						"Restore Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The password you used in the /v1/settings/backup API call to encrypt the backup data",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Restore"
					],
					"operation": [
						"Restore Settings"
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
						"Backup Restore"
					],
					"operation": [
						"Restore Settings"
					]
				}
			}
		},
];
