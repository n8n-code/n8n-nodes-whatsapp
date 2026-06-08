import type { INodeProperties } from 'n8n-workflow';

export const profileDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					]
				}
			},
			"options": [
				{
					"name": "Get Profile About",
					"value": "Get Profile About",
					"action": "Get-Profile-About",
					"description": "Get-Profile-About",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/settings/profile/about"
						}
					}
				},
				{
					"name": "Update Profile About",
					"value": "Update Profile About",
					"action": "Update-Profile-About",
					"description": "Update-Profile-About",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/settings/profile/about"
						}
					}
				},
				{
					"name": "Get Profile Photo",
					"value": "Get Profile Photo",
					"action": "Get-Profile-Photo",
					"description": "Get-Profile-Photo",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/settings/profile/photo"
						}
					}
				},
				{
					"name": "Update Profile Photo",
					"value": "Update Profile Photo",
					"action": "Update-Profile-Photo",
					"description": "Update-Profile-Photo",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/settings/profile/photo"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /settings/profile/about",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Get Profile About"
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
						"Profile"
					],
					"operation": [
						"Get Profile About"
					]
				}
			}
		},
		{
			"displayName": "PATCH /settings/profile/about",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Update Profile About"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "",
			"description": "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Update Profile About"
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
						"Profile"
					],
					"operation": [
						"Update Profile About"
					]
				}
			}
		},
		{
			"displayName": "GET /settings/profile/photo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Get Profile Photo"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "",
			"default": "link",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Get Profile Photo"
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
						"Profile"
					],
					"operation": [
						"Get Profile Photo"
					]
				}
			}
		},
		{
			"displayName": "POST /settings/profile/photo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Update Profile Photo"
					]
				}
			}
		},
		{
			"displayName": "POST /settings/profile/photo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"Update Profile Photo"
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
						"Profile"
					],
					"operation": [
						"Update Profile Photo"
					]
				}
			}
		},
];
