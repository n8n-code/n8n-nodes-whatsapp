import type { INodeProperties } from 'n8n-workflow';

export const groupsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					]
				}
			},
			"options": [
				{
					"name": "Get All Groups",
					"value": "Get All Groups",
					"action": "Get-All-Groups",
					"description": "Get-All-Groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups"
						}
					}
				},
				{
					"name": "Create Group",
					"value": "Create Group",
					"action": "Create-Group",
					"description": "Create-Group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/groups"
						}
					}
				},
				{
					"name": "Get Group Info",
					"value": "Get Group Info",
					"action": "Get-Group-Info",
					"description": "Get-Group-Info",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}"
						}
					}
				},
				{
					"name": "Update Group Info",
					"value": "Update Group Info",
					"action": "Update-Group-Info",
					"description": "Update-Group-Info",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}"
						}
					}
				},
				{
					"name": "Demote Group Admin",
					"value": "Demote Group Admin",
					"action": "Demote-Group-Admin",
					"description": "Demote-Group-Admin",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/admins"
						}
					}
				},
				{
					"name": "Promote To Group Admin",
					"value": "Promote To Group Admin",
					"action": "Promote-To-Group-Admin",
					"description": "Promote-To-Group-Admin",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/admins"
						}
					}
				},
				{
					"name": "Delete Group Icon",
					"value": "Delete Group Icon",
					"action": "Delete-Group-Icon",
					"description": "Delete-Group-Icon",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/icon"
						}
					}
				},
				{
					"name": "Get Group Icon Binary",
					"value": "Get Group Icon Binary",
					"action": "Get-Group-Icon-Binary",
					"description": "Get-Group-Icon-Binary",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/icon"
						}
					}
				},
				{
					"name": "Set Group Icon",
					"value": "Set Group Icon",
					"action": "Set-Group-Icon",
					"description": "Set-Group-Icon",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/icon"
						}
					}
				},
				{
					"name": "Delete Group Invite",
					"value": "Delete Group Invite",
					"action": "Delete-Group-Invite",
					"description": "Delete-Group-Invite",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/invite"
						}
					}
				},
				{
					"name": "Get Group Invite",
					"value": "Get Group Invite",
					"action": "Get-Group-Invite",
					"description": "Get-Group-Invite",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/invite"
						}
					}
				},
				{
					"name": "Leave Group",
					"value": "Leave Group",
					"action": "Leave-Group",
					"description": "Leave-Group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/leave"
						}
					}
				},
				{
					"name": "Remove Group Participant",
					"value": "Remove Group Participant",
					"action": "Remove-Group-Participant",
					"description": "Remove-Group-Participant",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groups/{{$parameter[\"GroupId\"]}}/participants"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get All Groups"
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
						"Groups"
					],
					"operation": [
						"Get All Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subject",
			"name": "subject",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "subject",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Create Group"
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
						"Groups"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{GroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group Info"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group Info"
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
						"Groups"
					],
					"operation": [
						"Get Group Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /groups/{GroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group Info"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subject",
			"name": "subject",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "subject",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group Info"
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
						"Groups"
					],
					"operation": [
						"Update Group Info"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groups/{GroupId}/admins",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Demote Group Admin"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Demote Group Admin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Wa Ids",
			"name": "wa_ids",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The WhatsApp IDs of the people to be added or removed as group admins",
			"routing": {
				"send": {
					"property": "wa_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Demote Group Admin"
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
						"Groups"
					],
					"operation": [
						"Demote Group Admin"
					]
				}
			}
		},
		{
			"displayName": "PATCH /groups/{GroupId}/admins",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Promote To Group Admin"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Promote To Group Admin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Wa Ids",
			"name": "wa_ids",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The WhatsApp IDs of the people to be added or removed as group admins",
			"routing": {
				"send": {
					"property": "wa_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Promote To Group Admin"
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
						"Groups"
					],
					"operation": [
						"Promote To Group Admin"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groups/{GroupId}/icon",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Group Icon"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Group Icon"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groups/{GroupId}/icon<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Group Icon"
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
						"Groups"
					],
					"operation": [
						"Delete Group Icon"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{GroupId}/icon",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group Icon Binary"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group Icon Binary"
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
						"Groups"
					],
					"operation": [
						"Get Group Icon Binary"
					]
				}
			}
		},
		{
			"displayName": "POST /groups/{GroupId}/icon",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Set Group Icon"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Set Group Icon"
					]
				}
			}
		},
		{
			"displayName": "POST /groups/{GroupId}/icon<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Set Group Icon"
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
						"Groups"
					],
					"operation": [
						"Set Group Icon"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groups/{GroupId}/invite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Group Invite"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Group Invite"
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
						"Groups"
					],
					"operation": [
						"Delete Group Invite"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{GroupId}/invite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group Invite"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group Invite"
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
						"Groups"
					],
					"operation": [
						"Get Group Invite"
					]
				}
			}
		},
		{
			"displayName": "POST /groups/{GroupId}/leave",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Leave Group"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Leave Group"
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
						"Groups"
					],
					"operation": [
						"Leave Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groups/{GroupId}/participants",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Remove Group Participant"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
			"name": "GroupId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Remove Group Participant"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Wa Ids",
			"name": "wa_ids",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "wa_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Remove Group Participant"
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
						"Groups"
					],
					"operation": [
						"Remove Group Participant"
					]
				}
			}
		},
];
