import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Resourcesettings Projects Settings Get",
					"value": "Resourcesettings Projects Settings Get",
					"action": "Resourcesettings Projects Settings Get",
					"description": "Returns a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Resourcesettings Projects Settings Patch",
					"value": "Resourcesettings Projects Settings Patch",
					"action": "Resourcesettings Projects Settings Patch",
					"description": "Updates a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.FAILED_PRECONDITION` if the setting is flagged as read only. Returns a `google.rpc.Status` with `google.rpc.Code.ABORTED` if the etag supplied in the request does not match the persisted etag of the setting value. On success, the response will contain only `name`, `local_value` and `etag`. The `metadata` and `effective_value` cannot be updated through this API. Note: the supplied setting will perform a full overwrite of the `local_value` field.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Resourcesettings Projects Settings List",
					"value": "Resourcesettings Projects Settings List",
					"action": "Resourcesettings Projects Settings List",
					"description": "Lists all the settings that are available on the Cloud resource `parent`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the setting to get. See Setting for naming requirements.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Get"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "The SettingView for this request.",
			"default": "SETTING_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "SETTING VIEW UNSPECIFIED",
					"value": "SETTING_VIEW_UNSPECIFIED"
				},
				{
					"name": "SETTING VIEW BASIC",
					"value": "SETTING_VIEW_BASIC"
				},
				{
					"name": "SETTING VIEW EFFECTIVE VALUE",
					"value": "SETTING_VIEW_EFFECTIVE_VALUE"
				},
				{
					"name": "SETTING VIEW LOCAL VALUE",
					"value": "SETTING_VIEW_LOCAL_VALUE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, \"/projects/123/settings/gcp-enableMyFeature\"",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "Effective Value",
			"name": "effectiveValue",
			"type": "json",
			"default": "{\n  \"enumValue\": {},\n  \"stringMapValue\": {},\n  \"stringSetValue\": {\n    \"values\": [\n      null\n    ]\n  }\n}",
			"description": "The data in a setting value.",
			"routing": {
				"send": {
					"property": "effectiveValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "A fingerprint used for optimistic concurrency. See UpdateSetting for more details.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "Local Value",
			"name": "localValue",
			"type": "json",
			"default": "{\n  \"enumValue\": {},\n  \"stringMapValue\": {},\n  \"stringSetValue\": {\n    \"values\": [\n      null\n    ]\n  }\n}",
			"description": "The data in a setting value.",
			"routing": {
				"send": {
					"property": "localValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"defaultValue\": {\n    \"enumValue\": {},\n    \"stringMapValue\": {},\n    \"stringSetValue\": {\n      \"values\": [\n        null\n      ]\n    }\n  }\n}",
			"description": "Metadata about a setting which is not editable by the end user.",
			"routing": {
				"send": {
					"property": "metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, \"/projects/123/settings/gcp-enableMyFeature\"",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The project, folder, or organization that is the parent resource for this setting. Must be in one of the following forms: * `projects/{project_number}` * `projects/{project_id}` * `folders/{folder_id}` * `organizations/{organization_id}`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Unused. The size of the page to be returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Unused. A page token used to retrieve the next page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings List"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "The SettingView for this request.",
			"default": "SETTING_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "SETTING VIEW UNSPECIFIED",
					"value": "SETTING_VIEW_UNSPECIFIED"
				},
				{
					"name": "SETTING VIEW BASIC",
					"value": "SETTING_VIEW_BASIC"
				},
				{
					"name": "SETTING VIEW EFFECTIVE VALUE",
					"value": "SETTING_VIEW_EFFECTIVE_VALUE"
				},
				{
					"name": "SETTING VIEW LOCAL VALUE",
					"value": "SETTING_VIEW_LOCAL_VALUE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Resourcesettings Projects Settings List"
					]
				}
			}
		},
];
