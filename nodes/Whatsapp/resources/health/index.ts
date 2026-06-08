import type { INodeProperties } from 'n8n-workflow';

export const healthDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					]
				}
			},
			"options": [
				{
					"name": "Check Health",
					"value": "Check Health",
					"action": "Check-Health",
					"description": "Check-Health",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/health"
						}
					}
				},
				{
					"name": "Get Metrics",
					"value": "Get Metrics",
					"action": "Get-Metrics (since v2.21.3)",
					"description": "Get-Metrics (since v2.21.3)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/metrics"
						}
					}
				},
				{
					"name": "Get App Stats",
					"value": "Get App Stats",
					"action": "Get-App-Stats",
					"description": "Get-App-Stats",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stats/app"
						}
					}
				},
				{
					"name": "Get Db Stats",
					"value": "Get Db Stats",
					"action": "Get-DB-Stats",
					"description": "Get-DB-Stats",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stats/db"
						}
					}
				},
				{
					"name": "Get Support Info",
					"value": "Get Support Info",
					"action": "Get-Support-Info",
					"description": "Get-Support-Info",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/support"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /health",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					],
					"operation": [
						"Check Health"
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
						"Health"
					],
					"operation": [
						"Check Health"
					]
				}
			}
		},
		{
			"displayName": "GET /metrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					],
					"operation": [
						"Get Metrics"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "",
			"default": "prometheus",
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
						"Health"
					],
					"operation": [
						"Get Metrics"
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
						"Health"
					],
					"operation": [
						"Get Metrics"
					]
				}
			}
		},
		{
			"displayName": "GET /stats/app",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					],
					"operation": [
						"Get App Stats"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "",
			"default": "prometheus",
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
						"Health"
					],
					"operation": [
						"Get App Stats"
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
						"Health"
					],
					"operation": [
						"Get App Stats"
					]
				}
			}
		},
		{
			"displayName": "GET /stats/db",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					],
					"operation": [
						"Get Db Stats"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "",
			"default": "prometheus",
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
						"Health"
					],
					"operation": [
						"Get Db Stats"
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
						"Health"
					],
					"operation": [
						"Get Db Stats"
					]
				}
			}
		},
		{
			"displayName": "GET /support",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					],
					"operation": [
						"Get Support Info"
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
						"Health"
					],
					"operation": [
						"Get Support Info"
					]
				}
			}
		},
];
