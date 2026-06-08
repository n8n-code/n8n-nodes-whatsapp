import type { INodeProperties } from 'n8n-workflow';

export const certificatesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					]
				}
			},
			"options": [
				{
					"name": "Upload Certificate",
					"value": "Upload Certificate",
					"action": "Upload-Certificate",
					"description": "Upload-Certificate",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/certificates/external"
						}
					}
				},
				{
					"name": "Download Ca Certificate",
					"value": "Download Ca Certificate",
					"action": "Download-CA-Certificate",
					"description": "Download-CA-Certificate",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/certificates/external/ca"
						}
					}
				},
				{
					"name": "Delete Webhook Ca Certificate",
					"value": "Delete Webhook Ca Certificate",
					"action": "Delete Webhook CA Certificate",
					"description": "Delete Webhook CA Certificate",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/certificates/webhooks/ca"
						}
					}
				},
				{
					"name": "Download Webhook Ca Certificate",
					"value": "Download Webhook Ca Certificate",
					"action": "Download Webhook CA Certificate",
					"description": "Download Webhook CA Certificate",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/certificates/webhooks/ca"
						}
					}
				},
				{
					"name": "Upload Webhook Ca Certificate",
					"value": "Upload Webhook Ca Certificate",
					"action": "Upload Webhook CA Certificate",
					"description": "Upload Webhook CA Certificate",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/certificates/webhooks/ca"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /certificates/external",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Upload Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /certificates/external<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Upload Certificate"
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
						"Certificates"
					],
					"operation": [
						"Upload Certificate"
					]
				}
			}
		},
		{
			"displayName": "GET /certificates/external/ca",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Download Ca Certificate"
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
						"Certificates"
					],
					"operation": [
						"Download Ca Certificate"
					]
				}
			}
		},
		{
			"displayName": "DELETE /certificates/webhooks/ca",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Delete Webhook Ca Certificate"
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
						"Certificates"
					],
					"operation": [
						"Delete Webhook Ca Certificate"
					]
				}
			}
		},
		{
			"displayName": "GET /certificates/webhooks/ca",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Download Webhook Ca Certificate"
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
						"Certificates"
					],
					"operation": [
						"Download Webhook Ca Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /certificates/webhooks/ca",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Upload Webhook Ca Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /certificates/webhooks/ca<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Certificates"
					],
					"operation": [
						"Upload Webhook Ca Certificate"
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
						"Certificates"
					],
					"operation": [
						"Upload Webhook Ca Certificate"
					]
				}
			}
		},
];
