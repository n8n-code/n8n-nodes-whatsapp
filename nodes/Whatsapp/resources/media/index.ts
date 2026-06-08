import type { INodeProperties } from 'n8n-workflow';

export const mediaDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					]
				}
			},
			"options": [
				{
					"name": "Upload Media",
					"value": "Upload Media",
					"action": "Upload-Media",
					"description": "Upload-Media",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/media"
						}
					}
				},
				{
					"name": "Delete Media",
					"value": "Delete Media",
					"action": "Delete-Media",
					"description": "Delete-Media",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/media/{{$parameter[\"MediaId\"]}}"
						}
					}
				},
				{
					"name": "Download Media",
					"value": "Download Media",
					"action": "Download-Media",
					"description": "Download-Media",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/media/{{$parameter[\"MediaId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /media",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Upload Media"
					]
				}
			}
		},
		{
			"displayName": "POST /media<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Upload Media"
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
						"Media"
					],
					"operation": [
						"Upload Media"
					]
				}
			}
		},
		{
			"displayName": "DELETE /media/{MediaId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "Media Id",
			"name": "MediaId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Delete Media"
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
						"Media"
					],
					"operation": [
						"Delete Media"
					]
				}
			}
		},
		{
			"displayName": "GET /media/{MediaId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Download Media"
					]
				}
			}
		},
		{
			"displayName": "Media Id",
			"name": "MediaId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Download Media"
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
						"Media"
					],
					"operation": [
						"Download Media"
					]
				}
			}
		},
];
