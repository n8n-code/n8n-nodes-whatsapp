import type { INodeProperties } from 'n8n-workflow';

export const applicationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					]
				}
			},
			"options": [
				{
					"name": "Set Shards",
					"value": "Set Shards",
					"action": "Set-Shards",
					"description": "Set-Shards",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/shards"
						}
					}
				},
				{
					"name": "Reset Application Settings",
					"value": "Reset Application Settings",
					"action": "Reset-Application-Settings",
					"description": "Reset-Application-Settings",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/settings/application"
						}
					}
				},
				{
					"name": "Get Application Settings",
					"value": "Get Application Settings",
					"action": "Get-Application-Settings",
					"description": "Get-Application-Settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/settings/application"
						}
					}
				},
				{
					"name": "Update Application Settings",
					"value": "Update Application Settings",
					"action": "Update-Application-Settings",
					"description": "If a field is not present in the request, no change is made to that setting. For example, if on_call_pager is not sent with the request, the existing configuration for on_call_pager is unchanged.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/settings/application"
						}
					}
				},
				{
					"name": "Get Media Providers",
					"value": "Get Media Providers",
					"action": "Get-Media-Providers",
					"description": "Get-Media-Providers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/settings/application/media/providers"
						}
					}
				},
				{
					"name": "Update Media Providers",
					"value": "Update Media Providers",
					"action": "Update-Media-Providers",
					"description": "Update-Media-Providers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/settings/application/media/providers"
						}
					}
				},
				{
					"name": "Delete Media Providers",
					"value": "Delete Media Providers",
					"action": "Delete-Media-Providers",
					"description": "Delete-Media-Providers",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/settings/application/media/providers/{{$parameter[\"ProviderName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /account/shards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Set Shards"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cc",
			"name": "cc",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "cc",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Set Shards"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Number",
			"name": "phone_number",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "phone_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Set Shards"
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
						"Application"
					],
					"operation": [
						"Set Shards"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shards",
			"name": "shards",
			"type": "options",
			"default": "1",
			"options": [
				{
					"name": "1",
					"value": "1"
				},
				{
					"name": "2",
					"value": "2"
				},
				{
					"name": "4",
					"value": "4"
				},
				{
					"name": "8",
					"value": "8"
				},
				{
					"name": "16",
					"value": "16"
				},
				{
					"name": "32",
					"value": "32"
				}
			],
			"routing": {
				"send": {
					"property": "shards",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Set Shards"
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
						"Application"
					],
					"operation": [
						"Set Shards"
					]
				}
			}
		},
		{
			"displayName": "DELETE /settings/application",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Reset Application Settings"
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
						"Application"
					],
					"operation": [
						"Reset Application Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /settings/application",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Get Application Settings"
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
						"Application"
					],
					"operation": [
						"Get Application Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /settings/application",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Callback Backoff Delay Ms",
			"name": "callback_backoff_delay_ms",
			"type": "string",
			"default": "3000",
			"description": "Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.",
			"routing": {
				"send": {
					"property": "callback_backoff_delay_ms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Callback Persist",
			"name": "callback_persist",
			"type": "boolean",
			"default": true,
			"description": "Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.",
			"routing": {
				"send": {
					"property": "callback_persist",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Heartbeat Interval",
			"name": "heartbeat_interval",
			"type": "number",
			"default": 5,
			"description": "Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds",
			"routing": {
				"send": {
					"property": "heartbeat_interval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Max Callback Backoff Delay Ms",
			"name": "max_callback_backoff_delay_ms",
			"type": "string",
			"default": "900000",
			"description": "Maximum delay for a failed callback in milliseconds",
			"routing": {
				"send": {
					"property": "max_callback_backoff_delay_ms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Media",
			"name": "media",
			"type": "json",
			"default": "{\n  \"auto_download\": [\n    \"image\",\n    \"document\",\n    \"audio\"\n  ]\n}",
			"routing": {
				"send": {
					"property": "media",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "On Call Pager",
			"name": "on_call_pager",
			"type": "string",
			"default": "",
			"description": "Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.",
			"routing": {
				"send": {
					"property": "on_call_pager",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Pass Through",
			"name": "pass_through",
			"type": "boolean",
			"default": true,
			"description": "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
			"routing": {
				"send": {
					"property": "pass_through",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Sent Status",
			"name": "sent_status",
			"type": "boolean",
			"default": false,
			"description": "Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.",
			"routing": {
				"send": {
					"property": "sent_status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Unhealthy Interval",
			"name": "unhealthy_interval",
			"type": "number",
			"default": 30,
			"description": "Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.",
			"routing": {
				"send": {
					"property": "unhealthy_interval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "Webhooks",
			"name": "webhooks",
			"type": "json",
			"default": "{\n  \"max_concurrent_requests\": 12,\n  \"url\": \"<Webhook URL, https>\"\n}",
			"routing": {
				"send": {
					"property": "webhooks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Application Settings"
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
						"Application"
					],
					"operation": [
						"Update Application Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /settings/application/media/providers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Get Media Providers"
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
						"Application"
					],
					"operation": [
						"Get Media Providers"
					]
				}
			}
		},
		{
			"displayName": "POST /settings/application/media/providers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Media Providers"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"config\": {\n    \"bearer\": \"<Bearer Auth Token>\"\n  },\n  \"name\": \"<Provider Name>\",\n  \"type\": \"www\"\n}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Update Media Providers"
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
						"Application"
					],
					"operation": [
						"Update Media Providers"
					]
				}
			}
		},
		{
			"displayName": "DELETE /settings/application/media/providers/{ProviderName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Delete Media Providers"
					]
				}
			}
		},
		{
			"displayName": "Provider Name",
			"name": "ProviderName",
			"required": true,
			"description": "Provider Name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Delete Media Providers"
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
						"Application"
					],
					"operation": [
						"Delete Media Providers"
					]
				}
			}
		},
];
