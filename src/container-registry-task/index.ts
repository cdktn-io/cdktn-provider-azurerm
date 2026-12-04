/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface ContainerRegistryTaskConfig extends cdktn.TerraformMetaArguments {
  /**
  * The name of the dedicated Container Registry Agent Pool for this Container Registry Task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#agent_pool_name ContainerRegistryTask#agent_pool_name}
  */
  readonly agentPoolName?: string;
  /**
  * The ID of the Container Registry that this Container Registry Task resides in.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#container_registry_id ContainerRegistryTask#container_registry_id}
  */
  readonly containerRegistryId: string;
  /**
  * Whether this Container Registry Task should be enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#enabled ContainerRegistryTask#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#id ContainerRegistryTask#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Whether this Container Registry Task is a system task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#is_system_task ContainerRegistryTask#is_system_task}
  */
  readonly isSystemTask?: boolean | cdktn.IResolvable;
  /**
  * The template that describes the run log artifact.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#log_template ContainerRegistryTask#log_template}
  */
  readonly logTemplate?: string;
  /**
  * The name which should be used for this Container Registry Task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#name ContainerRegistryTask#name}
  */
  readonly name: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#tags ContainerRegistryTask#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * The timeout of this Container Registry Task in seconds. The valid range lies from 300 to 28800.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#timeout_in_seconds ContainerRegistryTask#timeout_in_seconds}
  */
  readonly timeoutInSeconds?: number;
  /**
  * agent_setting block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#agent_setting ContainerRegistryTask#agent_setting}
  */
  readonly agentSetting?: ContainerRegistryTaskAgentSetting;
  /**
  * base_image_trigger block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#base_image_trigger ContainerRegistryTask#base_image_trigger}
  */
  readonly baseImageTrigger?: ContainerRegistryTaskBaseImageTrigger;
  /**
  * docker_step block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#docker_step ContainerRegistryTask#docker_step}
  */
  readonly dockerStep?: ContainerRegistryTaskDockerStep;
  /**
  * encoded_step block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#encoded_step ContainerRegistryTask#encoded_step}
  */
  readonly encodedStep?: ContainerRegistryTaskEncodedStep;
  /**
  * file_step block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#file_step ContainerRegistryTask#file_step}
  */
  readonly fileStep?: ContainerRegistryTaskFileStep;
  /**
  * identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#identity ContainerRegistryTask#identity}
  */
  readonly identity?: ContainerRegistryTaskIdentity;
  /**
  * platform block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#platform ContainerRegistryTask#platform}
  */
  readonly platform?: ContainerRegistryTaskPlatform;
  /**
  * registry_credential block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#registry_credential ContainerRegistryTask#registry_credential}
  */
  readonly registryCredential?: ContainerRegistryTaskRegistryCredential;
  /**
  * source_trigger block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#source_trigger ContainerRegistryTask#source_trigger}
  */
  readonly sourceTrigger?: ContainerRegistryTaskSourceTrigger[] | cdktn.IResolvable;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#timeouts ContainerRegistryTask#timeouts}
  */
  readonly timeouts?: ContainerRegistryTaskTimeouts;
  /**
  * timer_trigger block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#timer_trigger ContainerRegistryTask#timer_trigger}
  */
  readonly timerTrigger?: ContainerRegistryTaskTimerTrigger[] | cdktn.IResolvable;
}
export interface ContainerRegistryTaskAgentSetting {
  /**
  * The number of cores required for the Container Registry Task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#cpu ContainerRegistryTask#cpu}
  */
  readonly cpu: number;
}

export function containerRegistryTaskAgentSettingToTerraform(struct?: ContainerRegistryTaskAgentSettingOutputReference | ContainerRegistryTaskAgentSetting): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cpu: cdktn.numberToTerraform(struct!.cpu),
  }
}


export function containerRegistryTaskAgentSettingToHclTerraform(struct?: ContainerRegistryTaskAgentSettingOutputReference | ContainerRegistryTaskAgentSetting): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cpu: {
      value: cdktn.numberToHclTerraform(struct!.cpu),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskAgentSettingOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskAgentSetting | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cpu !== undefined) {
      hasAnyValues = true;
      internalValueResult.cpu = this._cpu;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskAgentSetting | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._cpu = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._cpu = value.cpu;
    }
  }

  // cpu - computed: false, optional: false, required: true
  private _cpu?: number; 
  public get cpu() {
    return this.getNumberAttribute('cpu');
  }
  public set cpu(value: number) {
    this._cpu = value;
  }
  // Temporarily expose input value. Use with caution.
  public get cpuInput() {
    return this._cpu;
  }
}
export interface ContainerRegistryTaskBaseImageTrigger {
  /**
  * Whether the trigger should be enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#enabled ContainerRegistryTask#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The name which should be used for this trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#name ContainerRegistryTask#name}
  */
  readonly name: string;
  /**
  * The type of the trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#type ContainerRegistryTask#type}
  */
  readonly type: string;
  /**
  * The endpoint URL for receiving the trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#update_trigger_endpoint ContainerRegistryTask#update_trigger_endpoint}
  */
  readonly updateTriggerEndpoint?: string;
  /**
  * Type of payload body for the trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#update_trigger_payload_type ContainerRegistryTask#update_trigger_payload_type}
  */
  readonly updateTriggerPayloadType?: string;
}

export function containerRegistryTaskBaseImageTriggerToTerraform(struct?: ContainerRegistryTaskBaseImageTriggerOutputReference | ContainerRegistryTaskBaseImageTrigger): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    name: cdktn.stringToTerraform(struct!.name),
    type: cdktn.stringToTerraform(struct!.type),
    update_trigger_endpoint: cdktn.stringToTerraform(struct!.updateTriggerEndpoint),
    update_trigger_payload_type: cdktn.stringToTerraform(struct!.updateTriggerPayloadType),
  }
}


export function containerRegistryTaskBaseImageTriggerToHclTerraform(struct?: ContainerRegistryTaskBaseImageTriggerOutputReference | ContainerRegistryTaskBaseImageTrigger): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    update_trigger_endpoint: {
      value: cdktn.stringToHclTerraform(struct!.updateTriggerEndpoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    update_trigger_payload_type: {
      value: cdktn.stringToHclTerraform(struct!.updateTriggerPayloadType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskBaseImageTriggerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskBaseImageTrigger | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._updateTriggerEndpoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.updateTriggerEndpoint = this._updateTriggerEndpoint;
    }
    if (this._updateTriggerPayloadType !== undefined) {
      hasAnyValues = true;
      internalValueResult.updateTriggerPayloadType = this._updateTriggerPayloadType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskBaseImageTrigger | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._enabled = undefined;
      this._name = undefined;
      this._type = undefined;
      this._updateTriggerEndpoint = undefined;
      this._updateTriggerPayloadType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._enabled = value.enabled;
      this._name = value.name;
      this._type = value.type;
      this._updateTriggerEndpoint = value.updateTriggerEndpoint;
      this._updateTriggerPayloadType = value.updateTriggerPayloadType;
    }
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // update_trigger_endpoint - computed: false, optional: true, required: false
  private _updateTriggerEndpoint?: string; 
  public get updateTriggerEndpoint() {
    return this.getStringAttribute('update_trigger_endpoint');
  }
  public set updateTriggerEndpoint(value: string) {
    this._updateTriggerEndpoint = value;
  }
  public resetUpdateTriggerEndpoint() {
    this._updateTriggerEndpoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateTriggerEndpointInput() {
    return this._updateTriggerEndpoint;
  }

  // update_trigger_payload_type - computed: false, optional: true, required: false
  private _updateTriggerPayloadType?: string; 
  public get updateTriggerPayloadType() {
    return this.getStringAttribute('update_trigger_payload_type');
  }
  public set updateTriggerPayloadType(value: string) {
    this._updateTriggerPayloadType = value;
  }
  public resetUpdateTriggerPayloadType() {
    this._updateTriggerPayloadType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateTriggerPayloadTypeInput() {
    return this._updateTriggerPayloadType;
  }
}
export interface ContainerRegistryTaskDockerStep {
  /**
  * A map of arguments to be used when executing this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#arguments ContainerRegistryTask#arguments}
  */
  readonly arguments?: { [key: string]: string };
  /**
  * Whether the image cache should be enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#cache_enabled ContainerRegistryTask#cache_enabled}
  */
  readonly cacheEnabled?: boolean | cdktn.IResolvable;
  /**
  * The token (Git PAT or SAS token of Storage Account blob) associated with the context for this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#context_access_token ContainerRegistryTask#context_access_token}
  */
  readonly contextAccessToken: string;
  /**
  * The URL (absolute or relative) of the source context for this step. If the context is a URL you can reference a specific branch or folder via `#branch:folder`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#context_path ContainerRegistryTask#context_path}
  */
  readonly contextPath: string;
  /**
  * The Dockerfile path relative to the source context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#dockerfile_path ContainerRegistryTask#dockerfile_path}
  */
  readonly dockerfilePath: string;
  /**
  * A list of fully qualified image names including the repository and tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#image_names ContainerRegistryTask#image_names}
  */
  readonly imageNames?: string[];
  /**
  * Whether the image built should be pushed to the registry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#push_enabled ContainerRegistryTask#push_enabled}
  */
  readonly pushEnabled?: boolean | cdktn.IResolvable;
  /**
  * A map of *secret* arguments to be used when executing this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#secret_arguments ContainerRegistryTask#secret_arguments}
  */
  readonly secretArguments?: { [key: string]: string };
  /**
  * The name of the target build stage for the docker build.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#target ContainerRegistryTask#target}
  */
  readonly target?: string;
}

export function containerRegistryTaskDockerStepToTerraform(struct?: ContainerRegistryTaskDockerStepOutputReference | ContainerRegistryTaskDockerStep): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    arguments: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.arguments),
    cache_enabled: cdktn.booleanToTerraform(struct!.cacheEnabled),
    context_access_token: cdktn.stringToTerraform(struct!.contextAccessToken),
    context_path: cdktn.stringToTerraform(struct!.contextPath),
    dockerfile_path: cdktn.stringToTerraform(struct!.dockerfilePath),
    image_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.imageNames),
    push_enabled: cdktn.booleanToTerraform(struct!.pushEnabled),
    secret_arguments: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.secretArguments),
    target: cdktn.stringToTerraform(struct!.target),
  }
}


export function containerRegistryTaskDockerStepToHclTerraform(struct?: ContainerRegistryTaskDockerStepOutputReference | ContainerRegistryTaskDockerStep): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    arguments: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.arguments),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    cache_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.cacheEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    context_access_token: {
      value: cdktn.stringToHclTerraform(struct!.contextAccessToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    context_path: {
      value: cdktn.stringToHclTerraform(struct!.contextPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dockerfile_path: {
      value: cdktn.stringToHclTerraform(struct!.dockerfilePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    image_names: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.imageNames),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    push_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.pushEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    secret_arguments: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.secretArguments),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    target: {
      value: cdktn.stringToHclTerraform(struct!.target),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskDockerStepOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskDockerStep | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._arguments !== undefined) {
      hasAnyValues = true;
      internalValueResult.arguments = this._arguments;
    }
    if (this._cacheEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.cacheEnabled = this._cacheEnabled;
    }
    if (this._contextAccessToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.contextAccessToken = this._contextAccessToken;
    }
    if (this._contextPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.contextPath = this._contextPath;
    }
    if (this._dockerfilePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.dockerfilePath = this._dockerfilePath;
    }
    if (this._imageNames !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageNames = this._imageNames;
    }
    if (this._pushEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.pushEnabled = this._pushEnabled;
    }
    if (this._secretArguments !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretArguments = this._secretArguments;
    }
    if (this._target !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskDockerStep | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._arguments = undefined;
      this._cacheEnabled = undefined;
      this._contextAccessToken = undefined;
      this._contextPath = undefined;
      this._dockerfilePath = undefined;
      this._imageNames = undefined;
      this._pushEnabled = undefined;
      this._secretArguments = undefined;
      this._target = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._arguments = value.arguments;
      this._cacheEnabled = value.cacheEnabled;
      this._contextAccessToken = value.contextAccessToken;
      this._contextPath = value.contextPath;
      this._dockerfilePath = value.dockerfilePath;
      this._imageNames = value.imageNames;
      this._pushEnabled = value.pushEnabled;
      this._secretArguments = value.secretArguments;
      this._target = value.target;
    }
  }

  // arguments - computed: false, optional: true, required: false
  private _arguments?: { [key: string]: string }; 
  public get arguments() {
    return this.getStringMapAttribute('arguments');
  }
  public set arguments(value: { [key: string]: string }) {
    this._arguments = value;
  }
  public resetArguments() {
    this._arguments = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get argumentsInput() {
    return this._arguments;
  }

  // cache_enabled - computed: false, optional: true, required: false
  private _cacheEnabled?: boolean | cdktn.IResolvable; 
  public get cacheEnabled() {
    return this.getBooleanAttribute('cache_enabled');
  }
  public set cacheEnabled(value: boolean | cdktn.IResolvable) {
    this._cacheEnabled = value;
  }
  public resetCacheEnabled() {
    this._cacheEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cacheEnabledInput() {
    return this._cacheEnabled;
  }

  // context_access_token - computed: false, optional: false, required: true
  private _contextAccessToken?: string; 
  public get contextAccessToken() {
    return this.getStringAttribute('context_access_token');
  }
  public set contextAccessToken(value: string) {
    this._contextAccessToken = value;
  }
  // Temporarily expose input value. Use with caution.
  public get contextAccessTokenInput() {
    return this._contextAccessToken;
  }

  // context_path - computed: false, optional: false, required: true
  private _contextPath?: string; 
  public get contextPath() {
    return this.getStringAttribute('context_path');
  }
  public set contextPath(value: string) {
    this._contextPath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get contextPathInput() {
    return this._contextPath;
  }

  // dockerfile_path - computed: false, optional: false, required: true
  private _dockerfilePath?: string; 
  public get dockerfilePath() {
    return this.getStringAttribute('dockerfile_path');
  }
  public set dockerfilePath(value: string) {
    this._dockerfilePath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dockerfilePathInput() {
    return this._dockerfilePath;
  }

  // image_names - computed: false, optional: true, required: false
  private _imageNames?: string[]; 
  public get imageNames() {
    return this.getListAttribute('image_names');
  }
  public set imageNames(value: string[]) {
    this._imageNames = value;
  }
  public resetImageNames() {
    this._imageNames = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get imageNamesInput() {
    return this._imageNames;
  }

  // push_enabled - computed: false, optional: true, required: false
  private _pushEnabled?: boolean | cdktn.IResolvable; 
  public get pushEnabled() {
    return this.getBooleanAttribute('push_enabled');
  }
  public set pushEnabled(value: boolean | cdktn.IResolvable) {
    this._pushEnabled = value;
  }
  public resetPushEnabled() {
    this._pushEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pushEnabledInput() {
    return this._pushEnabled;
  }

  // secret_arguments - computed: false, optional: true, required: false
  private _secretArguments?: { [key: string]: string }; 
  public get secretArguments() {
    return this.getStringMapAttribute('secret_arguments');
  }
  public set secretArguments(value: { [key: string]: string }) {
    this._secretArguments = value;
  }
  public resetSecretArguments() {
    this._secretArguments = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretArgumentsInput() {
    return this._secretArguments;
  }

  // target - computed: false, optional: true, required: false
  private _target?: string; 
  public get target() {
    return this.getStringAttribute('target');
  }
  public set target(value: string) {
    this._target = value;
  }
  public resetTarget() {
    this._target = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target;
  }
}
export interface ContainerRegistryTaskEncodedStep {
  /**
  * The token (Git PAT or SAS token of Storage Account blob) associated with the context for this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#context_access_token ContainerRegistryTask#context_access_token}
  */
  readonly contextAccessToken?: string;
  /**
  * The URL (absolute or relative) of the source context for this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#context_path ContainerRegistryTask#context_path}
  */
  readonly contextPath?: string;
  /**
  * A map of secret values that can be passed when running a task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#secret_values ContainerRegistryTask#secret_values}
  */
  readonly secretValues?: { [key: string]: string };
  /**
  * The (optionally base64 encoded) content of the build template.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#task_content ContainerRegistryTask#task_content}
  */
  readonly taskContent: string;
  /**
  * The (optionally base64 encoded) content of the build parameters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#value_content ContainerRegistryTask#value_content}
  */
  readonly valueContent?: string;
  /**
  * A map of values that can be passed when running a task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#values ContainerRegistryTask#values}
  */
  readonly values?: { [key: string]: string };
}

export function containerRegistryTaskEncodedStepToTerraform(struct?: ContainerRegistryTaskEncodedStepOutputReference | ContainerRegistryTaskEncodedStep): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    context_access_token: cdktn.stringToTerraform(struct!.contextAccessToken),
    context_path: cdktn.stringToTerraform(struct!.contextPath),
    secret_values: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.secretValues),
    task_content: cdktn.stringToTerraform(struct!.taskContent),
    value_content: cdktn.stringToTerraform(struct!.valueContent),
    values: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.values),
  }
}


export function containerRegistryTaskEncodedStepToHclTerraform(struct?: ContainerRegistryTaskEncodedStepOutputReference | ContainerRegistryTaskEncodedStep): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    context_access_token: {
      value: cdktn.stringToHclTerraform(struct!.contextAccessToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    context_path: {
      value: cdktn.stringToHclTerraform(struct!.contextPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_values: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.secretValues),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    task_content: {
      value: cdktn.stringToHclTerraform(struct!.taskContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value_content: {
      value: cdktn.stringToHclTerraform(struct!.valueContent),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    values: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.values),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskEncodedStepOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskEncodedStep | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._contextAccessToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.contextAccessToken = this._contextAccessToken;
    }
    if (this._contextPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.contextPath = this._contextPath;
    }
    if (this._secretValues !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretValues = this._secretValues;
    }
    if (this._taskContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.taskContent = this._taskContent;
    }
    if (this._valueContent !== undefined) {
      hasAnyValues = true;
      internalValueResult.valueContent = this._valueContent;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskEncodedStep | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._contextAccessToken = undefined;
      this._contextPath = undefined;
      this._secretValues = undefined;
      this._taskContent = undefined;
      this._valueContent = undefined;
      this._values = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._contextAccessToken = value.contextAccessToken;
      this._contextPath = value.contextPath;
      this._secretValues = value.secretValues;
      this._taskContent = value.taskContent;
      this._valueContent = value.valueContent;
      this._values = value.values;
    }
  }

  // context_access_token - computed: false, optional: true, required: false
  private _contextAccessToken?: string; 
  public get contextAccessToken() {
    return this.getStringAttribute('context_access_token');
  }
  public set contextAccessToken(value: string) {
    this._contextAccessToken = value;
  }
  public resetContextAccessToken() {
    this._contextAccessToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextAccessTokenInput() {
    return this._contextAccessToken;
  }

  // context_path - computed: false, optional: true, required: false
  private _contextPath?: string; 
  public get contextPath() {
    return this.getStringAttribute('context_path');
  }
  public set contextPath(value: string) {
    this._contextPath = value;
  }
  public resetContextPath() {
    this._contextPath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextPathInput() {
    return this._contextPath;
  }

  // secret_values - computed: false, optional: true, required: false
  private _secretValues?: { [key: string]: string }; 
  public get secretValues() {
    return this.getStringMapAttribute('secret_values');
  }
  public set secretValues(value: { [key: string]: string }) {
    this._secretValues = value;
  }
  public resetSecretValues() {
    this._secretValues = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretValuesInput() {
    return this._secretValues;
  }

  // task_content - computed: false, optional: false, required: true
  private _taskContent?: string; 
  public get taskContent() {
    return this.getStringAttribute('task_content');
  }
  public set taskContent(value: string) {
    this._taskContent = value;
  }
  // Temporarily expose input value. Use with caution.
  public get taskContentInput() {
    return this._taskContent;
  }

  // value_content - computed: false, optional: true, required: false
  private _valueContent?: string; 
  public get valueContent() {
    return this.getStringAttribute('value_content');
  }
  public set valueContent(value: string) {
    this._valueContent = value;
  }
  public resetValueContent() {
    this._valueContent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueContentInput() {
    return this._valueContent;
  }

  // values - computed: false, optional: true, required: false
  private _values?: { [key: string]: string }; 
  public get values() {
    return this.getStringMapAttribute('values');
  }
  public set values(value: { [key: string]: string }) {
    this._values = value;
  }
  public resetValues() {
    this._values = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}
export interface ContainerRegistryTaskFileStep {
  /**
  * The token (Git PAT or SAS token of Storage Account blob) associated with the context for this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#context_access_token ContainerRegistryTask#context_access_token}
  */
  readonly contextAccessToken?: string;
  /**
  * The URL (absolute or relative) of the source context for this step.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#context_path ContainerRegistryTask#context_path}
  */
  readonly contextPath?: string;
  /**
  * A map of secret values that can be passed when running a task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#secret_values ContainerRegistryTask#secret_values}
  */
  readonly secretValues?: { [key: string]: string };
  /**
  * The task template file path relative to the source context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#task_file_path ContainerRegistryTask#task_file_path}
  */
  readonly taskFilePath: string;
  /**
  * The parameters file path relative to the source context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#value_file_path ContainerRegistryTask#value_file_path}
  */
  readonly valueFilePath?: string;
  /**
  * A map of values that can be passed when running a task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#values ContainerRegistryTask#values}
  */
  readonly values?: { [key: string]: string };
}

export function containerRegistryTaskFileStepToTerraform(struct?: ContainerRegistryTaskFileStepOutputReference | ContainerRegistryTaskFileStep): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    context_access_token: cdktn.stringToTerraform(struct!.contextAccessToken),
    context_path: cdktn.stringToTerraform(struct!.contextPath),
    secret_values: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.secretValues),
    task_file_path: cdktn.stringToTerraform(struct!.taskFilePath),
    value_file_path: cdktn.stringToTerraform(struct!.valueFilePath),
    values: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.values),
  }
}


export function containerRegistryTaskFileStepToHclTerraform(struct?: ContainerRegistryTaskFileStepOutputReference | ContainerRegistryTaskFileStep): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    context_access_token: {
      value: cdktn.stringToHclTerraform(struct!.contextAccessToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    context_path: {
      value: cdktn.stringToHclTerraform(struct!.contextPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_values: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.secretValues),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    task_file_path: {
      value: cdktn.stringToHclTerraform(struct!.taskFilePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value_file_path: {
      value: cdktn.stringToHclTerraform(struct!.valueFilePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    values: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.values),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskFileStepOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskFileStep | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._contextAccessToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.contextAccessToken = this._contextAccessToken;
    }
    if (this._contextPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.contextPath = this._contextPath;
    }
    if (this._secretValues !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretValues = this._secretValues;
    }
    if (this._taskFilePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.taskFilePath = this._taskFilePath;
    }
    if (this._valueFilePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.valueFilePath = this._valueFilePath;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskFileStep | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._contextAccessToken = undefined;
      this._contextPath = undefined;
      this._secretValues = undefined;
      this._taskFilePath = undefined;
      this._valueFilePath = undefined;
      this._values = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._contextAccessToken = value.contextAccessToken;
      this._contextPath = value.contextPath;
      this._secretValues = value.secretValues;
      this._taskFilePath = value.taskFilePath;
      this._valueFilePath = value.valueFilePath;
      this._values = value.values;
    }
  }

  // context_access_token - computed: false, optional: true, required: false
  private _contextAccessToken?: string; 
  public get contextAccessToken() {
    return this.getStringAttribute('context_access_token');
  }
  public set contextAccessToken(value: string) {
    this._contextAccessToken = value;
  }
  public resetContextAccessToken() {
    this._contextAccessToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextAccessTokenInput() {
    return this._contextAccessToken;
  }

  // context_path - computed: false, optional: true, required: false
  private _contextPath?: string; 
  public get contextPath() {
    return this.getStringAttribute('context_path');
  }
  public set contextPath(value: string) {
    this._contextPath = value;
  }
  public resetContextPath() {
    this._contextPath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contextPathInput() {
    return this._contextPath;
  }

  // secret_values - computed: false, optional: true, required: false
  private _secretValues?: { [key: string]: string }; 
  public get secretValues() {
    return this.getStringMapAttribute('secret_values');
  }
  public set secretValues(value: { [key: string]: string }) {
    this._secretValues = value;
  }
  public resetSecretValues() {
    this._secretValues = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretValuesInput() {
    return this._secretValues;
  }

  // task_file_path - computed: false, optional: false, required: true
  private _taskFilePath?: string; 
  public get taskFilePath() {
    return this.getStringAttribute('task_file_path');
  }
  public set taskFilePath(value: string) {
    this._taskFilePath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get taskFilePathInput() {
    return this._taskFilePath;
  }

  // value_file_path - computed: false, optional: true, required: false
  private _valueFilePath?: string; 
  public get valueFilePath() {
    return this.getStringAttribute('value_file_path');
  }
  public set valueFilePath(value: string) {
    this._valueFilePath = value;
  }
  public resetValueFilePath() {
    this._valueFilePath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueFilePathInput() {
    return this._valueFilePath;
  }

  // values - computed: false, optional: true, required: false
  private _values?: { [key: string]: string }; 
  public get values() {
    return this.getStringMapAttribute('values');
  }
  public set values(value: { [key: string]: string }) {
    this._values = value;
  }
  public resetValues() {
    this._values = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}
export interface ContainerRegistryTaskIdentity {
  /**
  * A set of User Assigned Managed Identity IDs to assign to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#identity_ids ContainerRegistryTask#identity_ids}
  */
  readonly identityIds?: string[];
  /**
  * The type of Managed Service Identity to configure on this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#type ContainerRegistryTask#type}
  */
  readonly type: string;
}

export function containerRegistryTaskIdentityToTerraform(struct?: ContainerRegistryTaskIdentityOutputReference | ContainerRegistryTaskIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.identityIds),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function containerRegistryTaskIdentityToHclTerraform(struct?: ContainerRegistryTaskIdentityOutputReference | ContainerRegistryTaskIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    identity_ids: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.identityIds),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskIdentity | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._identityIds !== undefined) {
      hasAnyValues = true;
      internalValueResult.identityIds = this._identityIds;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskIdentity | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._identityIds = undefined;
      this._type = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._identityIds = value.identityIds;
      this._type = value.type;
    }
  }

  // identity_ids - computed: false, optional: true, required: false
  private _identityIds?: string[]; 
  public get identityIds() {
    return cdktn.Fn.tolist(this.getListAttribute('identity_ids'));
  }
  public set identityIds(value: string[]) {
    this._identityIds = value;
  }
  public resetIdentityIds() {
    this._identityIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityIdsInput() {
    return this._identityIds;
  }

  // principal_id - computed: true, optional: false, required: false
  public get principalId() {
    return this.getStringAttribute('principal_id');
  }

  // tenant_id - computed: true, optional: false, required: false
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}
export interface ContainerRegistryTaskPlatform {
  /**
  * The OS architecture.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#architecture ContainerRegistryTask#architecture}
  */
  readonly architecture?: string;
  /**
  * The operating system type required for the task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#os ContainerRegistryTask#os}
  */
  readonly os: string;
  /**
  * The variant of the CPU.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#variant ContainerRegistryTask#variant}
  */
  readonly variant?: string;
}

export function containerRegistryTaskPlatformToTerraform(struct?: ContainerRegistryTaskPlatformOutputReference | ContainerRegistryTaskPlatform): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    architecture: cdktn.stringToTerraform(struct!.architecture),
    os: cdktn.stringToTerraform(struct!.os),
    variant: cdktn.stringToTerraform(struct!.variant),
  }
}


export function containerRegistryTaskPlatformToHclTerraform(struct?: ContainerRegistryTaskPlatformOutputReference | ContainerRegistryTaskPlatform): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    architecture: {
      value: cdktn.stringToHclTerraform(struct!.architecture),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    os: {
      value: cdktn.stringToHclTerraform(struct!.os),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    variant: {
      value: cdktn.stringToHclTerraform(struct!.variant),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskPlatformOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskPlatform | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._architecture !== undefined) {
      hasAnyValues = true;
      internalValueResult.architecture = this._architecture;
    }
    if (this._os !== undefined) {
      hasAnyValues = true;
      internalValueResult.os = this._os;
    }
    if (this._variant !== undefined) {
      hasAnyValues = true;
      internalValueResult.variant = this._variant;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskPlatform | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._architecture = undefined;
      this._os = undefined;
      this._variant = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._architecture = value.architecture;
      this._os = value.os;
      this._variant = value.variant;
    }
  }

  // architecture - computed: false, optional: true, required: false
  private _architecture?: string; 
  public get architecture() {
    return this.getStringAttribute('architecture');
  }
  public set architecture(value: string) {
    this._architecture = value;
  }
  public resetArchitecture() {
    this._architecture = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get architectureInput() {
    return this._architecture;
  }

  // os - computed: false, optional: false, required: true
  private _os?: string; 
  public get os() {
    return this.getStringAttribute('os');
  }
  public set os(value: string) {
    this._os = value;
  }
  // Temporarily expose input value. Use with caution.
  public get osInput() {
    return this._os;
  }

  // variant - computed: false, optional: true, required: false
  private _variant?: string; 
  public get variant() {
    return this.getStringAttribute('variant');
  }
  public set variant(value: string) {
    this._variant = value;
  }
  public resetVariant() {
    this._variant = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get variantInput() {
    return this._variant;
  }
}
export interface ContainerRegistryTaskRegistryCredentialCustom {
  /**
  * The Managed Identity assigned to this custom credential. For User Assigned Identity, the value is the client ID of the identity. For System Assigned Identity, the value is `[system]`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#identity ContainerRegistryTask#identity}
  */
  readonly identity?: string;
  /**
  * The login server of the custom Container Registry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#login_server ContainerRegistryTask#login_server}
  */
  readonly loginServer: string;
  /**
  * The password for logging into the custom Container Registry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#password ContainerRegistryTask#password}
  */
  readonly password?: string;
  /**
  * The username for logging into the custom Container Registry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#username ContainerRegistryTask#username}
  */
  readonly username?: string;
}

export function containerRegistryTaskRegistryCredentialCustomToTerraform(struct?: ContainerRegistryTaskRegistryCredentialCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity: cdktn.stringToTerraform(struct!.identity),
    login_server: cdktn.stringToTerraform(struct!.loginServer),
    password: cdktn.stringToTerraform(struct!.password),
    username: cdktn.stringToTerraform(struct!.username),
  }
}


export function containerRegistryTaskRegistryCredentialCustomToHclTerraform(struct?: ContainerRegistryTaskRegistryCredentialCustom | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    identity: {
      value: cdktn.stringToHclTerraform(struct!.identity),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    login_server: {
      value: cdktn.stringToHclTerraform(struct!.loginServer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    username: {
      value: cdktn.stringToHclTerraform(struct!.username),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskRegistryCredentialCustomOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): ContainerRegistryTaskRegistryCredentialCustom | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._identity !== undefined) {
      hasAnyValues = true;
      internalValueResult.identity = this._identity;
    }
    if (this._loginServer !== undefined) {
      hasAnyValues = true;
      internalValueResult.loginServer = this._loginServer;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskRegistryCredentialCustom | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._identity = undefined;
      this._loginServer = undefined;
      this._password = undefined;
      this._username = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._identity = value.identity;
      this._loginServer = value.loginServer;
      this._password = value.password;
      this._username = value.username;
    }
  }

  // identity - computed: false, optional: true, required: false
  private _identity?: string; 
  public get identity() {
    return this.getStringAttribute('identity');
  }
  public set identity(value: string) {
    this._identity = value;
  }
  public resetIdentity() {
    this._identity = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityInput() {
    return this._identity;
  }

  // login_server - computed: false, optional: false, required: true
  private _loginServer?: string; 
  public get loginServer() {
    return this.getStringAttribute('login_server');
  }
  public set loginServer(value: string) {
    this._loginServer = value;
  }
  // Temporarily expose input value. Use with caution.
  public get loginServerInput() {
    return this._loginServer;
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // username - computed: false, optional: true, required: false
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  public resetUsername() {
    this._username = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }
}

export class ContainerRegistryTaskRegistryCredentialCustomList extends cdktn.ComplexList {
  public internalValue? : ContainerRegistryTaskRegistryCredentialCustom[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): ContainerRegistryTaskRegistryCredentialCustomOutputReference {
    return new ContainerRegistryTaskRegistryCredentialCustomOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ContainerRegistryTaskRegistryCredentialSource {
  /**
  * The login mode for the source registry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#login_mode ContainerRegistryTask#login_mode}
  */
  readonly loginMode: string;
}

export function containerRegistryTaskRegistryCredentialSourceToTerraform(struct?: ContainerRegistryTaskRegistryCredentialSourceOutputReference | ContainerRegistryTaskRegistryCredentialSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    login_mode: cdktn.stringToTerraform(struct!.loginMode),
  }
}


export function containerRegistryTaskRegistryCredentialSourceToHclTerraform(struct?: ContainerRegistryTaskRegistryCredentialSourceOutputReference | ContainerRegistryTaskRegistryCredentialSource): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    login_mode: {
      value: cdktn.stringToHclTerraform(struct!.loginMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskRegistryCredentialSourceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskRegistryCredentialSource | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._loginMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.loginMode = this._loginMode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskRegistryCredentialSource | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._loginMode = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._loginMode = value.loginMode;
    }
  }

  // login_mode - computed: false, optional: false, required: true
  private _loginMode?: string; 
  public get loginMode() {
    return this.getStringAttribute('login_mode');
  }
  public set loginMode(value: string) {
    this._loginMode = value;
  }
  // Temporarily expose input value. Use with caution.
  public get loginModeInput() {
    return this._loginMode;
  }
}
export interface ContainerRegistryTaskRegistryCredential {
  /**
  * custom block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#custom ContainerRegistryTask#custom}
  */
  readonly custom?: ContainerRegistryTaskRegistryCredentialCustom[] | cdktn.IResolvable;
  /**
  * source block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#source ContainerRegistryTask#source}
  */
  readonly source?: ContainerRegistryTaskRegistryCredentialSource;
}

export function containerRegistryTaskRegistryCredentialToTerraform(struct?: ContainerRegistryTaskRegistryCredentialOutputReference | ContainerRegistryTaskRegistryCredential): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom: cdktn.listMapper(containerRegistryTaskRegistryCredentialCustomToTerraform, true)(struct!.custom),
    source: containerRegistryTaskRegistryCredentialSourceToTerraform(struct!.source),
  }
}


export function containerRegistryTaskRegistryCredentialToHclTerraform(struct?: ContainerRegistryTaskRegistryCredentialOutputReference | ContainerRegistryTaskRegistryCredential): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    custom: {
      value: cdktn.listMapperHcl(containerRegistryTaskRegistryCredentialCustomToHclTerraform, true)(struct!.custom),
      isBlock: true,
      type: "set",
      storageClassType: "ContainerRegistryTaskRegistryCredentialCustomList",
    },
    source: {
      value: containerRegistryTaskRegistryCredentialSourceToHclTerraform(struct!.source),
      isBlock: true,
      type: "list",
      storageClassType: "ContainerRegistryTaskRegistryCredentialSourceList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskRegistryCredentialOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskRegistryCredential | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._custom?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.custom = this._custom?.internalValue;
    }
    if (this._source?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskRegistryCredential | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._custom.internalValue = undefined;
      this._source.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._custom.internalValue = value.custom;
      this._source.internalValue = value.source;
    }
  }

  // custom - computed: false, optional: true, required: false
  private _custom = new ContainerRegistryTaskRegistryCredentialCustomList(this, "custom", true);
  public get custom() {
    return this._custom;
  }
  public putCustom(value: ContainerRegistryTaskRegistryCredentialCustom[] | cdktn.IResolvable) {
    this._custom.internalValue = value;
  }
  public resetCustom() {
    this._custom.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customInput() {
    return this._custom.internalValue;
  }

  // source - computed: false, optional: true, required: false
  private _source = new ContainerRegistryTaskRegistryCredentialSourceOutputReference(this, "source");
  public get source() {
    return this._source;
  }
  public putSource(value: ContainerRegistryTaskRegistryCredentialSource) {
    this._source.internalValue = value;
  }
  public resetSource() {
    this._source.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source.internalValue;
  }
}
export interface ContainerRegistryTaskSourceTriggerAuthentication {
  /**
  * Time in seconds that the token remains valid.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#expire_in_seconds ContainerRegistryTask#expire_in_seconds}
  */
  readonly expireInSeconds?: number;
  /**
  * The refresh token used to refresh the access token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#refresh_token ContainerRegistryTask#refresh_token}
  */
  readonly refreshToken?: string;
  /**
  * The scope of the access token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#scope ContainerRegistryTask#scope}
  */
  readonly scope?: string;
  /**
  * The access token used to access the source control provider.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#token ContainerRegistryTask#token}
  */
  readonly token: string;
  /**
  * The type of the token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#token_type ContainerRegistryTask#token_type}
  */
  readonly tokenType: string;
}

export function containerRegistryTaskSourceTriggerAuthenticationToTerraform(struct?: ContainerRegistryTaskSourceTriggerAuthenticationOutputReference | ContainerRegistryTaskSourceTriggerAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    expire_in_seconds: cdktn.numberToTerraform(struct!.expireInSeconds),
    refresh_token: cdktn.stringToTerraform(struct!.refreshToken),
    scope: cdktn.stringToTerraform(struct!.scope),
    token: cdktn.stringToTerraform(struct!.token),
    token_type: cdktn.stringToTerraform(struct!.tokenType),
  }
}


export function containerRegistryTaskSourceTriggerAuthenticationToHclTerraform(struct?: ContainerRegistryTaskSourceTriggerAuthenticationOutputReference | ContainerRegistryTaskSourceTriggerAuthentication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    expire_in_seconds: {
      value: cdktn.numberToHclTerraform(struct!.expireInSeconds),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    refresh_token: {
      value: cdktn.stringToHclTerraform(struct!.refreshToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scope: {
      value: cdktn.stringToHclTerraform(struct!.scope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token: {
      value: cdktn.stringToHclTerraform(struct!.token),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_type: {
      value: cdktn.stringToHclTerraform(struct!.tokenType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskSourceTriggerAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerRegistryTaskSourceTriggerAuthentication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._expireInSeconds !== undefined) {
      hasAnyValues = true;
      internalValueResult.expireInSeconds = this._expireInSeconds;
    }
    if (this._refreshToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.refreshToken = this._refreshToken;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    if (this._token !== undefined) {
      hasAnyValues = true;
      internalValueResult.token = this._token;
    }
    if (this._tokenType !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenType = this._tokenType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskSourceTriggerAuthentication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._expireInSeconds = undefined;
      this._refreshToken = undefined;
      this._scope = undefined;
      this._token = undefined;
      this._tokenType = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._expireInSeconds = value.expireInSeconds;
      this._refreshToken = value.refreshToken;
      this._scope = value.scope;
      this._token = value.token;
      this._tokenType = value.tokenType;
    }
  }

  // expire_in_seconds - computed: false, optional: true, required: false
  private _expireInSeconds?: number; 
  public get expireInSeconds() {
    return this.getNumberAttribute('expire_in_seconds');
  }
  public set expireInSeconds(value: number) {
    this._expireInSeconds = value;
  }
  public resetExpireInSeconds() {
    this._expireInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get expireInSecondsInput() {
    return this._expireInSeconds;
  }

  // refresh_token - computed: false, optional: true, required: false
  private _refreshToken?: string; 
  public get refreshToken() {
    return this.getStringAttribute('refresh_token');
  }
  public set refreshToken(value: string) {
    this._refreshToken = value;
  }
  public resetRefreshToken() {
    this._refreshToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get refreshTokenInput() {
    return this._refreshToken;
  }

  // scope - computed: false, optional: true, required: false
  private _scope?: string; 
  public get scope() {
    return this.getStringAttribute('scope');
  }
  public set scope(value: string) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // token - computed: false, optional: false, required: true
  private _token?: string; 
  public get token() {
    return this.getStringAttribute('token');
  }
  public set token(value: string) {
    this._token = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenInput() {
    return this._token;
  }

  // token_type - computed: false, optional: false, required: true
  private _tokenType?: string; 
  public get tokenType() {
    return this.getStringAttribute('token_type');
  }
  public set tokenType(value: string) {
    this._tokenType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenTypeInput() {
    return this._tokenType;
  }
}
export interface ContainerRegistryTaskSourceTrigger {
  /**
  * The branch name of the source code.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#branch ContainerRegistryTask#branch}
  */
  readonly branch?: string;
  /**
  * Whether the trigger should be enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#enabled ContainerRegistryTask#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * A list of source events corresponding to the trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#events ContainerRegistryTask#events}
  */
  readonly events: string[];
  /**
  * The name which should be used for this trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#name ContainerRegistryTask#name}
  */
  readonly name: string;
  /**
  * The full URL to the source code repository.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#repository_url ContainerRegistryTask#repository_url}
  */
  readonly repositoryUrl: string;
  /**
  * The type of the source control service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#source_type ContainerRegistryTask#source_type}
  */
  readonly sourceType: string;
  /**
  * authentication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#authentication ContainerRegistryTask#authentication}
  */
  readonly authentication?: ContainerRegistryTaskSourceTriggerAuthentication;
}

export function containerRegistryTaskSourceTriggerToTerraform(struct?: ContainerRegistryTaskSourceTrigger | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    branch: cdktn.stringToTerraform(struct!.branch),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    events: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.events),
    name: cdktn.stringToTerraform(struct!.name),
    repository_url: cdktn.stringToTerraform(struct!.repositoryUrl),
    source_type: cdktn.stringToTerraform(struct!.sourceType),
    authentication: containerRegistryTaskSourceTriggerAuthenticationToTerraform(struct!.authentication),
  }
}


export function containerRegistryTaskSourceTriggerToHclTerraform(struct?: ContainerRegistryTaskSourceTrigger | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    branch: {
      value: cdktn.stringToHclTerraform(struct!.branch),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    events: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.events),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    repository_url: {
      value: cdktn.stringToHclTerraform(struct!.repositoryUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_type: {
      value: cdktn.stringToHclTerraform(struct!.sourceType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    authentication: {
      value: containerRegistryTaskSourceTriggerAuthenticationToHclTerraform(struct!.authentication),
      isBlock: true,
      type: "list",
      storageClassType: "ContainerRegistryTaskSourceTriggerAuthenticationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskSourceTriggerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): ContainerRegistryTaskSourceTrigger | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._branch !== undefined) {
      hasAnyValues = true;
      internalValueResult.branch = this._branch;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._events !== undefined) {
      hasAnyValues = true;
      internalValueResult.events = this._events;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._repositoryUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.repositoryUrl = this._repositoryUrl;
    }
    if (this._sourceType !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceType = this._sourceType;
    }
    if (this._authentication?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authentication = this._authentication?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskSourceTrigger | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._branch = undefined;
      this._enabled = undefined;
      this._events = undefined;
      this._name = undefined;
      this._repositoryUrl = undefined;
      this._sourceType = undefined;
      this._authentication.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._branch = value.branch;
      this._enabled = value.enabled;
      this._events = value.events;
      this._name = value.name;
      this._repositoryUrl = value.repositoryUrl;
      this._sourceType = value.sourceType;
      this._authentication.internalValue = value.authentication;
    }
  }

  // branch - computed: false, optional: true, required: false
  private _branch?: string; 
  public get branch() {
    return this.getStringAttribute('branch');
  }
  public set branch(value: string) {
    this._branch = value;
  }
  public resetBranch() {
    this._branch = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get branchInput() {
    return this._branch;
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // events - computed: false, optional: false, required: true
  private _events?: string[]; 
  public get events() {
    return this.getListAttribute('events');
  }
  public set events(value: string[]) {
    this._events = value;
  }
  // Temporarily expose input value. Use with caution.
  public get eventsInput() {
    return this._events;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // repository_url - computed: false, optional: false, required: true
  private _repositoryUrl?: string; 
  public get repositoryUrl() {
    return this.getStringAttribute('repository_url');
  }
  public set repositoryUrl(value: string) {
    this._repositoryUrl = value;
  }
  // Temporarily expose input value. Use with caution.
  public get repositoryUrlInput() {
    return this._repositoryUrl;
  }

  // source_type - computed: false, optional: false, required: true
  private _sourceType?: string; 
  public get sourceType() {
    return this.getStringAttribute('source_type');
  }
  public set sourceType(value: string) {
    this._sourceType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTypeInput() {
    return this._sourceType;
  }

  // authentication - computed: false, optional: true, required: false
  private _authentication = new ContainerRegistryTaskSourceTriggerAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: ContainerRegistryTaskSourceTriggerAuthentication) {
    this._authentication.internalValue = value;
  }
  public resetAuthentication() {
    this._authentication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }
}

export class ContainerRegistryTaskSourceTriggerList extends cdktn.ComplexList {
  public internalValue? : ContainerRegistryTaskSourceTrigger[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): ContainerRegistryTaskSourceTriggerOutputReference {
    return new ContainerRegistryTaskSourceTriggerOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ContainerRegistryTaskTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#create ContainerRegistryTask#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#delete ContainerRegistryTask#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#read ContainerRegistryTask#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#update ContainerRegistryTask#update}
  */
  readonly update?: string;
}

export function containerRegistryTaskTimeoutsToTerraform(struct?: ContainerRegistryTaskTimeouts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    create: cdktn.stringToTerraform(struct!.create),
    delete: cdktn.stringToTerraform(struct!.delete),
    read: cdktn.stringToTerraform(struct!.read),
    update: cdktn.stringToTerraform(struct!.update),
  }
}


export function containerRegistryTaskTimeoutsToHclTerraform(struct?: ContainerRegistryTaskTimeouts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    create: {
      value: cdktn.stringToHclTerraform(struct!.create),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    delete: {
      value: cdktn.stringToHclTerraform(struct!.delete),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    read: {
      value: cdktn.stringToHclTerraform(struct!.read),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    update: {
      value: cdktn.stringToHclTerraform(struct!.update),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): ContainerRegistryTaskTimeouts | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._create !== undefined) {
      hasAnyValues = true;
      internalValueResult.create = this._create;
    }
    if (this._delete !== undefined) {
      hasAnyValues = true;
      internalValueResult.delete = this._delete;
    }
    if (this._read !== undefined) {
      hasAnyValues = true;
      internalValueResult.read = this._read;
    }
    if (this._update !== undefined) {
      hasAnyValues = true;
      internalValueResult.update = this._update;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskTimeouts | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._create = undefined;
      this._delete = undefined;
      this._read = undefined;
      this._update = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._create = value.create;
      this._delete = value.delete;
      this._read = value.read;
      this._update = value.update;
    }
  }

  // create - computed: false, optional: true, required: false
  private _create?: string; 
  public get create() {
    return this.getStringAttribute('create');
  }
  public set create(value: string) {
    this._create = value;
  }
  public resetCreate() {
    this._create = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get createInput() {
    return this._create;
  }

  // delete - computed: false, optional: true, required: false
  private _delete?: string; 
  public get delete() {
    return this.getStringAttribute('delete');
  }
  public set delete(value: string) {
    this._delete = value;
  }
  public resetDelete() {
    this._delete = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deleteInput() {
    return this._delete;
  }

  // read - computed: false, optional: true, required: false
  private _read?: string; 
  public get read() {
    return this.getStringAttribute('read');
  }
  public set read(value: string) {
    this._read = value;
  }
  public resetRead() {
    this._read = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get readInput() {
    return this._read;
  }

  // update - computed: false, optional: true, required: false
  private _update?: string; 
  public get update() {
    return this.getStringAttribute('update');
  }
  public set update(value: string) {
    this._update = value;
  }
  public resetUpdate() {
    this._update = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateInput() {
    return this._update;
  }
}
export interface ContainerRegistryTaskTimerTrigger {
  /**
  * Whether the trigger should be enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#enabled ContainerRegistryTask#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The name which should be used for this trigger.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#name ContainerRegistryTask#name}
  */
  readonly name: string;
  /**
  * The CRON expression for the task schedule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#schedule ContainerRegistryTask#schedule}
  */
  readonly schedule: string;
}

export function containerRegistryTaskTimerTriggerToTerraform(struct?: ContainerRegistryTaskTimerTrigger | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    name: cdktn.stringToTerraform(struct!.name),
    schedule: cdktn.stringToTerraform(struct!.schedule),
  }
}


export function containerRegistryTaskTimerTriggerToHclTerraform(struct?: ContainerRegistryTaskTimerTrigger | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    schedule: {
      value: cdktn.stringToHclTerraform(struct!.schedule),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerRegistryTaskTimerTriggerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): ContainerRegistryTaskTimerTrigger | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._schedule !== undefined) {
      hasAnyValues = true;
      internalValueResult.schedule = this._schedule;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerRegistryTaskTimerTrigger | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
      this._name = undefined;
      this._schedule = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
      this._name = value.name;
      this._schedule = value.schedule;
    }
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // schedule - computed: false, optional: false, required: true
  private _schedule?: string; 
  public get schedule() {
    return this.getStringAttribute('schedule');
  }
  public set schedule(value: string) {
    this._schedule = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scheduleInput() {
    return this._schedule;
  }
}

export class ContainerRegistryTaskTimerTriggerList extends cdktn.ComplexList {
  public internalValue? : ContainerRegistryTaskTimerTrigger[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): ContainerRegistryTaskTimerTriggerOutputReference {
    return new ContainerRegistryTaskTimerTriggerOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task azurerm_container_registry_task}
*/
export class ContainerRegistryTask extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_container_registry_task";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a ContainerRegistryTask resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ContainerRegistryTask to import
  * @param importFromId The id of the existing ContainerRegistryTask that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ContainerRegistryTask to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_container_registry_task", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_registry_task azurerm_container_registry_task} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ContainerRegistryTaskConfig
  */
  public constructor(scope: Construct, id: string, config: ContainerRegistryTaskConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_container_registry_task',
      terraformGeneratorMetadata: {
        providerName: 'azurerm',
        providerVersion: '5.16.0',
        providerVersionConstraint: '~> 5.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._agentPoolName = config.agentPoolName;
    this._containerRegistryId = config.containerRegistryId;
    this._enabled = config.enabled;
    this._id = config.id;
    this._isSystemTask = config.isSystemTask;
    this._logTemplate = config.logTemplate;
    this._name = config.name;
    this._tags = config.tags;
    this._timeoutInSeconds = config.timeoutInSeconds;
    this._agentSetting.internalValue = config.agentSetting;
    this._baseImageTrigger.internalValue = config.baseImageTrigger;
    this._dockerStep.internalValue = config.dockerStep;
    this._encodedStep.internalValue = config.encodedStep;
    this._fileStep.internalValue = config.fileStep;
    this._identity.internalValue = config.identity;
    this._platform.internalValue = config.platform;
    this._registryCredential.internalValue = config.registryCredential;
    this._sourceTrigger.internalValue = config.sourceTrigger;
    this._timeouts.internalValue = config.timeouts;
    this._timerTrigger.internalValue = config.timerTrigger;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // agent_pool_name - computed: false, optional: true, required: false
  private _agentPoolName?: string; 
  public get agentPoolName() {
    return this.getStringAttribute('agent_pool_name');
  }
  public set agentPoolName(value: string) {
    this._agentPoolName = value;
  }
  public resetAgentPoolName() {
    this._agentPoolName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get agentPoolNameInput() {
    return this._agentPoolName;
  }

  // container_registry_id - computed: false, optional: false, required: true
  private _containerRegistryId?: string; 
  public get containerRegistryId() {
    return this.getStringAttribute('container_registry_id');
  }
  public set containerRegistryId(value: string) {
    this._containerRegistryId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get containerRegistryIdInput() {
    return this._containerRegistryId;
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // is_system_task - computed: false, optional: true, required: false
  private _isSystemTask?: boolean | cdktn.IResolvable; 
  public get isSystemTask() {
    return this.getBooleanAttribute('is_system_task');
  }
  public set isSystemTask(value: boolean | cdktn.IResolvable) {
    this._isSystemTask = value;
  }
  public resetIsSystemTask() {
    this._isSystemTask = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isSystemTaskInput() {
    return this._isSystemTask;
  }

  // log_template - computed: false, optional: true, required: false
  private _logTemplate?: string; 
  public get logTemplate() {
    return this.getStringAttribute('log_template');
  }
  public set logTemplate(value: string) {
    this._logTemplate = value;
  }
  public resetLogTemplate() {
    this._logTemplate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logTemplateInput() {
    return this._logTemplate;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // tags - computed: false, optional: true, required: false
  private _tags?: { [key: string]: string }; 
  public get tags() {
    return this.getStringMapAttribute('tags');
  }
  public set tags(value: { [key: string]: string }) {
    this._tags = value;
  }
  public resetTags() {
    this._tags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags;
  }

  // timeout_in_seconds - computed: false, optional: true, required: false
  private _timeoutInSeconds?: number; 
  public get timeoutInSeconds() {
    return this.getNumberAttribute('timeout_in_seconds');
  }
  public set timeoutInSeconds(value: number) {
    this._timeoutInSeconds = value;
  }
  public resetTimeoutInSeconds() {
    this._timeoutInSeconds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutInSecondsInput() {
    return this._timeoutInSeconds;
  }

  // agent_setting - computed: false, optional: true, required: false
  private _agentSetting = new ContainerRegistryTaskAgentSettingOutputReference(this, "agent_setting");
  public get agentSetting() {
    return this._agentSetting;
  }
  public putAgentSetting(value: ContainerRegistryTaskAgentSetting) {
    this._agentSetting.internalValue = value;
  }
  public resetAgentSetting() {
    this._agentSetting.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get agentSettingInput() {
    return this._agentSetting.internalValue;
  }

  // base_image_trigger - computed: false, optional: true, required: false
  private _baseImageTrigger = new ContainerRegistryTaskBaseImageTriggerOutputReference(this, "base_image_trigger");
  public get baseImageTrigger() {
    return this._baseImageTrigger;
  }
  public putBaseImageTrigger(value: ContainerRegistryTaskBaseImageTrigger) {
    this._baseImageTrigger.internalValue = value;
  }
  public resetBaseImageTrigger() {
    this._baseImageTrigger.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get baseImageTriggerInput() {
    return this._baseImageTrigger.internalValue;
  }

  // docker_step - computed: false, optional: true, required: false
  private _dockerStep = new ContainerRegistryTaskDockerStepOutputReference(this, "docker_step");
  public get dockerStep() {
    return this._dockerStep;
  }
  public putDockerStep(value: ContainerRegistryTaskDockerStep) {
    this._dockerStep.internalValue = value;
  }
  public resetDockerStep() {
    this._dockerStep.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dockerStepInput() {
    return this._dockerStep.internalValue;
  }

  // encoded_step - computed: false, optional: true, required: false
  private _encodedStep = new ContainerRegistryTaskEncodedStepOutputReference(this, "encoded_step");
  public get encodedStep() {
    return this._encodedStep;
  }
  public putEncodedStep(value: ContainerRegistryTaskEncodedStep) {
    this._encodedStep.internalValue = value;
  }
  public resetEncodedStep() {
    this._encodedStep.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encodedStepInput() {
    return this._encodedStep.internalValue;
  }

  // file_step - computed: false, optional: true, required: false
  private _fileStep = new ContainerRegistryTaskFileStepOutputReference(this, "file_step");
  public get fileStep() {
    return this._fileStep;
  }
  public putFileStep(value: ContainerRegistryTaskFileStep) {
    this._fileStep.internalValue = value;
  }
  public resetFileStep() {
    this._fileStep.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fileStepInput() {
    return this._fileStep.internalValue;
  }

  // identity - computed: false, optional: true, required: false
  private _identity = new ContainerRegistryTaskIdentityOutputReference(this, "identity");
  public get identity() {
    return this._identity;
  }
  public putIdentity(value: ContainerRegistryTaskIdentity) {
    this._identity.internalValue = value;
  }
  public resetIdentity() {
    this._identity.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityInput() {
    return this._identity.internalValue;
  }

  // platform - computed: false, optional: true, required: false
  private _platform = new ContainerRegistryTaskPlatformOutputReference(this, "platform");
  public get platform() {
    return this._platform;
  }
  public putPlatform(value: ContainerRegistryTaskPlatform) {
    this._platform.internalValue = value;
  }
  public resetPlatform() {
    this._platform.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get platformInput() {
    return this._platform.internalValue;
  }

  // registry_credential - computed: false, optional: true, required: false
  private _registryCredential = new ContainerRegistryTaskRegistryCredentialOutputReference(this, "registry_credential");
  public get registryCredential() {
    return this._registryCredential;
  }
  public putRegistryCredential(value: ContainerRegistryTaskRegistryCredential) {
    this._registryCredential.internalValue = value;
  }
  public resetRegistryCredential() {
    this._registryCredential.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get registryCredentialInput() {
    return this._registryCredential.internalValue;
  }

  // source_trigger - computed: false, optional: true, required: false
  private _sourceTrigger = new ContainerRegistryTaskSourceTriggerList(this, "source_trigger", false);
  public get sourceTrigger() {
    return this._sourceTrigger;
  }
  public putSourceTrigger(value: ContainerRegistryTaskSourceTrigger[] | cdktn.IResolvable) {
    this._sourceTrigger.internalValue = value;
  }
  public resetSourceTrigger() {
    this._sourceTrigger.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceTriggerInput() {
    return this._sourceTrigger.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new ContainerRegistryTaskTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: ContainerRegistryTaskTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // timer_trigger - computed: false, optional: true, required: false
  private _timerTrigger = new ContainerRegistryTaskTimerTriggerList(this, "timer_trigger", false);
  public get timerTrigger() {
    return this._timerTrigger;
  }
  public putTimerTrigger(value: ContainerRegistryTaskTimerTrigger[] | cdktn.IResolvable) {
    this._timerTrigger.internalValue = value;
  }
  public resetTimerTrigger() {
    this._timerTrigger.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timerTriggerInput() {
    return this._timerTrigger.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      agent_pool_name: cdktn.stringToTerraform(this._agentPoolName),
      container_registry_id: cdktn.stringToTerraform(this._containerRegistryId),
      enabled: cdktn.booleanToTerraform(this._enabled),
      id: cdktn.stringToTerraform(this._id),
      is_system_task: cdktn.booleanToTerraform(this._isSystemTask),
      log_template: cdktn.stringToTerraform(this._logTemplate),
      name: cdktn.stringToTerraform(this._name),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      timeout_in_seconds: cdktn.numberToTerraform(this._timeoutInSeconds),
      agent_setting: containerRegistryTaskAgentSettingToTerraform(this._agentSetting.internalValue),
      base_image_trigger: containerRegistryTaskBaseImageTriggerToTerraform(this._baseImageTrigger.internalValue),
      docker_step: containerRegistryTaskDockerStepToTerraform(this._dockerStep.internalValue),
      encoded_step: containerRegistryTaskEncodedStepToTerraform(this._encodedStep.internalValue),
      file_step: containerRegistryTaskFileStepToTerraform(this._fileStep.internalValue),
      identity: containerRegistryTaskIdentityToTerraform(this._identity.internalValue),
      platform: containerRegistryTaskPlatformToTerraform(this._platform.internalValue),
      registry_credential: containerRegistryTaskRegistryCredentialToTerraform(this._registryCredential.internalValue),
      source_trigger: cdktn.listMapper(containerRegistryTaskSourceTriggerToTerraform, true)(this._sourceTrigger.internalValue),
      timeouts: containerRegistryTaskTimeoutsToTerraform(this._timeouts.internalValue),
      timer_trigger: cdktn.listMapper(containerRegistryTaskTimerTriggerToTerraform, true)(this._timerTrigger.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      agent_pool_name: {
        value: cdktn.stringToHclTerraform(this._agentPoolName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      container_registry_id: {
        value: cdktn.stringToHclTerraform(this._containerRegistryId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      is_system_task: {
        value: cdktn.booleanToHclTerraform(this._isSystemTask),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      log_template: {
        value: cdktn.stringToHclTerraform(this._logTemplate),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tags: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      timeout_in_seconds: {
        value: cdktn.numberToHclTerraform(this._timeoutInSeconds),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      agent_setting: {
        value: containerRegistryTaskAgentSettingToHclTerraform(this._agentSetting.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskAgentSettingList",
      },
      base_image_trigger: {
        value: containerRegistryTaskBaseImageTriggerToHclTerraform(this._baseImageTrigger.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskBaseImageTriggerList",
      },
      docker_step: {
        value: containerRegistryTaskDockerStepToHclTerraform(this._dockerStep.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskDockerStepList",
      },
      encoded_step: {
        value: containerRegistryTaskEncodedStepToHclTerraform(this._encodedStep.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskEncodedStepList",
      },
      file_step: {
        value: containerRegistryTaskFileStepToHclTerraform(this._fileStep.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskFileStepList",
      },
      identity: {
        value: containerRegistryTaskIdentityToHclTerraform(this._identity.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskIdentityList",
      },
      platform: {
        value: containerRegistryTaskPlatformToHclTerraform(this._platform.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskPlatformList",
      },
      registry_credential: {
        value: containerRegistryTaskRegistryCredentialToHclTerraform(this._registryCredential.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskRegistryCredentialList",
      },
      source_trigger: {
        value: cdktn.listMapperHcl(containerRegistryTaskSourceTriggerToHclTerraform, true)(this._sourceTrigger.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskSourceTriggerList",
      },
      timeouts: {
        value: containerRegistryTaskTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "ContainerRegistryTaskTimeouts",
      },
      timer_trigger: {
        value: cdktn.listMapperHcl(containerRegistryTaskTimerTriggerToHclTerraform, true)(this._timerTrigger.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerRegistryTaskTimerTriggerList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
