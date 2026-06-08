import type { INodeProperties } from 'n8n-workflow';

export const businessProfileDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					]
				}
			},
			"options": [
				{
					"name": "Get Business Profile",
					"value": "Get Business Profile",
					"action": "Get-Business-Profile",
					"description": "Get-Business-Profile",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/settings/business/profile"
						}
					}
				},
				{
					"name": "Update Business Profile",
					"value": "Update Business Profile",
					"action": "Update-Business-Profile",
					"description": "Update-Business-Profile",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/settings/business/profile"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /settings/business/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Get Business Profile"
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
						"Business Profile"
					],
					"operation": [
						"Get Business Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /settings/business/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "",
			"description": "Address of the business\nMaximum of 256 characters",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Description of the business\nMaximum of 256 characters",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "Email address to contact the business\nMaximum of 128 characters",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vertical",
			"name": "vertical",
			"type": "string",
			"default": "",
			"description": "Industry of the business\nMaximum of 128 characters",
			"routing": {
				"send": {
					"property": "vertical",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Websites",
			"name": "websites",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each",
			"routing": {
				"send": {
					"property": "websites",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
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
						"Business Profile"
					],
					"operation": [
						"Update Business Profile"
					]
				}
			}
		},
];
