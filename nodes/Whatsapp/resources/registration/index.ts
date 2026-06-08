import type { INodeProperties } from 'n8n-workflow';

export const registrationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Registration"
					]
				}
			},
			"options": [
				{
					"name": "Request Code",
					"value": "Request Code",
					"action": "Request-Code",
					"description": "Request-Code",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account"
						}
					}
				},
				{
					"name": "Register Account",
					"value": "Register Account",
					"action": "Register-Account",
					"description": "Register-Account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/verify"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /account",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Registration"
					],
					"operation": [
						"Request Code"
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
			"description": "Numerical country code for the phone number you are registering",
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
						"Registration"
					],
					"operation": [
						"Request Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cert",
			"name": "cert",
			"type": "string",
			"default": "",
			"description": "Base64-encoded Verified Name certificate",
			"routing": {
				"send": {
					"property": "cert",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Registration"
					],
					"operation": [
						"Request Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Method",
			"name": "method",
			"type": "options",
			"default": "sms",
			"description": "Method of receiving your registration code",
			"options": [
				{
					"name": "Sms",
					"value": "sms"
				},
				{
					"name": "Voice",
					"value": "voice"
				}
			],
			"routing": {
				"send": {
					"property": "method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Registration"
					],
					"operation": [
						"Request Code"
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
			"description": "Phone number you are registering, without the country code or plus symbol (+)",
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
						"Registration"
					],
					"operation": [
						"Request Code"
					]
				}
			}
		},
		{
			"displayName": "Pin",
			"name": "pin",
			"type": "string",
			"default": "",
			"description": "Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.",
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
						"Registration"
					],
					"operation": [
						"Request Code"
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
						"Registration"
					],
					"operation": [
						"Request Code"
					]
				}
			}
		},
		{
			"displayName": "POST /account/verify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Registration"
					],
					"operation": [
						"Register Account"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Code",
			"name": "code",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Registration"
					],
					"operation": [
						"Register Account"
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
						"Registration"
					],
					"operation": [
						"Register Account"
					]
				}
			}
		},
];
