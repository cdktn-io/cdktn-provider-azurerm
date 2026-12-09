/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface BatchPoolConfig extends cdktn.TerraformMetaArguments {
  /**
  * The name of the Batch Account in which the pool will be created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#account_name BatchPool#account_name}
  */
  readonly accountName: string;
  /**
  * The display name of the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#display_name BatchPool#display_name}
  */
  readonly displayName?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#id BatchPool#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Whether the pool permits direct communication between nodes. This imposes restrictions on which nodes can be assigned to the pool. Enabling this value can reduce the chance of the requested number of nodes to be allocated in the pool. Values allowed are `Disabled` and `Enabled`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#inter_node_communication BatchPool#inter_node_communication}
  */
  readonly interNodeCommunication?: string;
  /**
  * The type of on-premises license to be used when deploying the operating system. This only applies to images that contain the Windows operating system, and should only be used when you hold valid on-premises licenses for the nodes which will be deployed. If omitted, no on-premises licensing discount is applied. Values are: `Windows_Server` - The on-premises license is for Windows Server. `Windows_Client` - The on-premises license is for Windows Client.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#license_type BatchPool#license_type}
  */
  readonly licenseType?: string;
  /**
  * The maximum number of tasks that can run concurrently on a single compute node in the pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#max_tasks_per_node BatchPool#max_tasks_per_node}
  */
  readonly maxTasksPerNode?: number;
  /**
  * A map of custom batch pool metadata.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#metadata BatchPool#metadata}
  */
  readonly metadata?: { [key: string]: string };
  /**
  * The name of the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#name BatchPool#name}
  */
  readonly name: string;
  /**
  * The SKU of the node agents that will be created in the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#node_agent_sku_id BatchPool#node_agent_sku_id}
  */
  readonly nodeAgentSkuId: string;
  /**
  * The ephemeral disk placement for operating system disk for all VMs in the pool. This property can be used by user in the request to choose which location the operating system should be in. e.g., cache disk space for Ephemeral OS disk provisioning. For more information on Ephemeral OS disk size requirements, refer to Ephemeral OS disk size requirements for Windows VMs at <https://learn.microsoft.com/azure/virtual-machines/windows/ephemeral-os-disks#size-requirements> and Linux VMs at <https://learn.microsoft.com/azure/virtual-machines/linux/ephemeral-os-disks#size-requirements>.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#os_disk_placement BatchPool#os_disk_placement}
  */
  readonly osDiskPlacement?: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#resource_group_name BatchPool#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * Whether to stop if there is a pending resize operation on this pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#stop_pending_resize_operation BatchPool#stop_pending_resize_operation}
  */
  readonly stopPendingResizeOperation?: boolean | cdktn.IResolvable;
  /**
  * The desired node communication mode for the pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#target_node_communication_mode BatchPool#target_node_communication_mode}
  */
  readonly targetNodeCommunicationMode?: string;
  /**
  * The size of the VM created in the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#vm_size BatchPool#vm_size}
  */
  readonly vmSize: string;
  /**
  * auto_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#auto_scale BatchPool#auto_scale}
  */
  readonly autoScale?: BatchPoolAutoScale;
  /**
  * container_configuration block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#container_configuration BatchPool#container_configuration}
  */
  readonly containerConfiguration?: BatchPoolContainerConfiguration;
  /**
  * data_disks block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#data_disks BatchPool#data_disks}
  */
  readonly dataDisks?: BatchPoolDataDisks[] | cdktn.IResolvable;
  /**
  * disk_encryption block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#disk_encryption BatchPool#disk_encryption}
  */
  readonly diskEncryption?: BatchPoolDiskEncryption[] | cdktn.IResolvable;
  /**
  * extensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#extensions BatchPool#extensions}
  */
  readonly extensions?: BatchPoolExtensions[] | cdktn.IResolvable;
  /**
  * fixed_scale block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#fixed_scale BatchPool#fixed_scale}
  */
  readonly fixedScale?: BatchPoolFixedScale;
  /**
  * identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#identity BatchPool#identity}
  */
  readonly identity?: BatchPoolIdentity;
  /**
  * mount block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#mount BatchPool#mount}
  */
  readonly mount?: BatchPoolMount[] | cdktn.IResolvable;
  /**
  * network_configuration block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#network_configuration BatchPool#network_configuration}
  */
  readonly networkConfiguration?: BatchPoolNetworkConfiguration;
  /**
  * node_placement block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#node_placement BatchPool#node_placement}
  */
  readonly nodePlacement?: BatchPoolNodePlacement[] | cdktn.IResolvable;
  /**
  * security_profile block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#security_profile BatchPool#security_profile}
  */
  readonly securityProfile?: BatchPoolSecurityProfile;
  /**
  * start_task block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#start_task BatchPool#start_task}
  */
  readonly startTask?: BatchPoolStartTask;
  /**
  * storage_image_reference block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#storage_image_reference BatchPool#storage_image_reference}
  */
  readonly storageImageReference: BatchPoolStorageImageReference;
  /**
  * task_scheduling_policy block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#task_scheduling_policy BatchPool#task_scheduling_policy}
  */
  readonly taskSchedulingPolicy?: BatchPoolTaskSchedulingPolicy[] | cdktn.IResolvable;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#timeouts BatchPool#timeouts}
  */
  readonly timeouts?: BatchPoolTimeouts;
  /**
  * user_accounts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_accounts BatchPool#user_accounts}
  */
  readonly userAccounts?: BatchPoolUserAccounts[] | cdktn.IResolvable;
  /**
  * windows block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#windows BatchPool#windows}
  */
  readonly windows?: BatchPoolWindows[] | cdktn.IResolvable;
}
export interface BatchPoolAutoScale {
  /**
  * The interval to wait before evaluating if the pool needs to be scaled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#evaluation_interval BatchPool#evaluation_interval}
  */
  readonly evaluationInterval?: string;
  /**
  * The autoscale formula that needs to be used for scaling the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#formula BatchPool#formula}
  */
  readonly formula: string;
}

export function batchPoolAutoScaleToTerraform(struct?: BatchPoolAutoScaleOutputReference | BatchPoolAutoScale): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    evaluation_interval: cdktn.stringToTerraform(struct!.evaluationInterval),
    formula: cdktn.stringToTerraform(struct!.formula),
  }
}


export function batchPoolAutoScaleToHclTerraform(struct?: BatchPoolAutoScaleOutputReference | BatchPoolAutoScale): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    evaluation_interval: {
      value: cdktn.stringToHclTerraform(struct!.evaluationInterval),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    formula: {
      value: cdktn.stringToHclTerraform(struct!.formula),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolAutoScaleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolAutoScale | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._evaluationInterval !== undefined) {
      hasAnyValues = true;
      internalValueResult.evaluationInterval = this._evaluationInterval;
    }
    if (this._formula !== undefined) {
      hasAnyValues = true;
      internalValueResult.formula = this._formula;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolAutoScale | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._evaluationInterval = undefined;
      this._formula = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._evaluationInterval = value.evaluationInterval;
      this._formula = value.formula;
    }
  }

  // evaluation_interval - computed: false, optional: true, required: false
  private _evaluationInterval?: string; 
  public get evaluationInterval() {
    return this.getStringAttribute('evaluation_interval');
  }
  public set evaluationInterval(value: string) {
    this._evaluationInterval = value;
  }
  public resetEvaluationInterval() {
    this._evaluationInterval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get evaluationIntervalInput() {
    return this._evaluationInterval;
  }

  // formula - computed: false, optional: false, required: true
  private _formula?: string; 
  public get formula() {
    return this.getStringAttribute('formula');
  }
  public set formula(value: string) {
    this._formula = value;
  }
  // Temporarily expose input value. Use with caution.
  public get formulaInput() {
    return this._formula;
  }
}
export interface BatchPoolContainerConfigurationContainerRegistries {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#password BatchPool#password}
  */
  readonly password?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#registry_server BatchPool#registry_server}
  */
  readonly registryServer?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_assigned_identity_id BatchPool#user_assigned_identity_id}
  */
  readonly userAssignedIdentityId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_name BatchPool#user_name}
  */
  readonly userName?: string;
}

export function batchPoolContainerConfigurationContainerRegistriesToTerraform(struct?: BatchPoolContainerConfigurationContainerRegistries | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password: cdktn.stringToTerraform(struct!.password),
    registry_server: cdktn.stringToTerraform(struct!.registryServer),
    user_assigned_identity_id: cdktn.stringToTerraform(struct!.userAssignedIdentityId),
    user_name: cdktn.stringToTerraform(struct!.userName),
  }
}


export function batchPoolContainerConfigurationContainerRegistriesToHclTerraform(struct?: BatchPoolContainerConfigurationContainerRegistries | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    registry_server: {
      value: cdktn.stringToHclTerraform(struct!.registryServer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_assigned_identity_id: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedIdentityId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_name: {
      value: cdktn.stringToHclTerraform(struct!.userName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolContainerConfigurationContainerRegistriesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolContainerConfigurationContainerRegistries | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._registryServer !== undefined) {
      hasAnyValues = true;
      internalValueResult.registryServer = this._registryServer;
    }
    if (this._userAssignedIdentityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedIdentityId = this._userAssignedIdentityId;
    }
    if (this._userName !== undefined) {
      hasAnyValues = true;
      internalValueResult.userName = this._userName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolContainerConfigurationContainerRegistries | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._password = undefined;
      this._registryServer = undefined;
      this._userAssignedIdentityId = undefined;
      this._userName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._password = value.password;
      this._registryServer = value.registryServer;
      this._userAssignedIdentityId = value.userAssignedIdentityId;
      this._userName = value.userName;
    }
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

  // registry_server - computed: false, optional: true, required: false
  private _registryServer?: string; 
  public get registryServer() {
    return this.getStringAttribute('registry_server');
  }
  public set registryServer(value: string) {
    this._registryServer = value;
  }
  public resetRegistryServer() {
    this._registryServer = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get registryServerInput() {
    return this._registryServer;
  }

  // user_assigned_identity_id - computed: false, optional: true, required: false
  private _userAssignedIdentityId?: string; 
  public get userAssignedIdentityId() {
    return this.getStringAttribute('user_assigned_identity_id');
  }
  public set userAssignedIdentityId(value: string) {
    this._userAssignedIdentityId = value;
  }
  public resetUserAssignedIdentityId() {
    this._userAssignedIdentityId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedIdentityIdInput() {
    return this._userAssignedIdentityId;
  }

  // user_name - computed: false, optional: true, required: false
  private _userName?: string; 
  public get userName() {
    return this.getStringAttribute('user_name');
  }
  public set userName(value: string) {
    this._userName = value;
  }
  public resetUserName() {
    this._userName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userNameInput() {
    return this._userName;
  }
}

export class BatchPoolContainerConfigurationContainerRegistriesList extends cdktn.ComplexList {
  public internalValue? : BatchPoolContainerConfigurationContainerRegistries[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolContainerConfigurationContainerRegistriesOutputReference {
    return new BatchPoolContainerConfigurationContainerRegistriesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolContainerConfiguration {
  /**
  * A list of container image names to use, as would be specified by `docker pull`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#container_image_names BatchPool#container_image_names}
  */
  readonly containerImageNames?: string[];
  /**
  * Additional container registries from which container images can be pulled by the pool's VMs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#container_registries BatchPool#container_registries}
  */
  readonly containerRegistries?: BatchPoolContainerConfigurationContainerRegistries[] | cdktn.IResolvable;
  /**
  * The type of container configuration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#type BatchPool#type}
  */
  readonly type?: string;
}

export function batchPoolContainerConfigurationToTerraform(struct?: BatchPoolContainerConfigurationOutputReference | BatchPoolContainerConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    container_image_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.containerImageNames),
    container_registries: cdktn.listMapper(batchPoolContainerConfigurationContainerRegistriesToTerraform, false)(struct!.containerRegistries),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function batchPoolContainerConfigurationToHclTerraform(struct?: BatchPoolContainerConfigurationOutputReference | BatchPoolContainerConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    container_image_names: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.containerImageNames),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    container_registries: {
      value: cdktn.listMapperHcl(batchPoolContainerConfigurationContainerRegistriesToHclTerraform, false)(struct!.containerRegistries),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolContainerConfigurationContainerRegistriesList",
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

export class BatchPoolContainerConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolContainerConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._containerImageNames !== undefined) {
      hasAnyValues = true;
      internalValueResult.containerImageNames = this._containerImageNames;
    }
    if (this._containerRegistries?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.containerRegistries = this._containerRegistries?.internalValue;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolContainerConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._containerImageNames = undefined;
      this._containerRegistries.internalValue = undefined;
      this._type = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._containerImageNames = value.containerImageNames;
      this._containerRegistries.internalValue = value.containerRegistries;
      this._type = value.type;
    }
  }

  // container_image_names - computed: false, optional: true, required: false
  private _containerImageNames?: string[]; 
  public get containerImageNames() {
    return cdktn.Fn.tolist(this.getListAttribute('container_image_names'));
  }
  public set containerImageNames(value: string[]) {
    this._containerImageNames = value;
  }
  public resetContainerImageNames() {
    this._containerImageNames = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get containerImageNamesInput() {
    return this._containerImageNames;
  }

  // container_registries - computed: false, optional: true, required: false
  private _containerRegistries = new BatchPoolContainerConfigurationContainerRegistriesList(this, "container_registries", false);
  public get containerRegistries() {
    return this._containerRegistries;
  }
  public putContainerRegistries(value: BatchPoolContainerConfigurationContainerRegistries[] | cdktn.IResolvable) {
    this._containerRegistries.internalValue = value;
  }
  public resetContainerRegistries() {
    this._containerRegistries.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get containerRegistriesInput() {
    return this._containerRegistries.internalValue;
  }

  // type - computed: false, optional: true, required: false
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}
export interface BatchPoolDataDisks {
  /**
  * The caching mode of the data disk. `none` - The caching mode for the disk is not enabled. `readOnly` - The caching mode for the disk is read only. `readWrite` - The caching mode for the disk is read and write. For information about the caching options see: <https://blogs.msdn.microsoft.com/windowsazurestorage/2012/06/27/exploring-windows-azure-drives-disks-and-images/>.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#caching BatchPool#caching}
  */
  readonly caching?: string;
  /**
  * The initial disk size in GB when creating new data disk.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#disk_size_gb BatchPool#disk_size_gb}
  */
  readonly diskSizeGb: number;
  /**
  * The LUN is used to uniquely identify each data disk. If attaching multiple disks, each should have a distinct LUN.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#lun BatchPool#lun}
  */
  readonly lun: number;
  /**
  * The Storage Account type to be used for the data disk.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#storage_account_type BatchPool#storage_account_type}
  */
  readonly storageAccountType?: string;
}

export function batchPoolDataDisksToTerraform(struct?: BatchPoolDataDisks | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    caching: cdktn.stringToTerraform(struct!.caching),
    disk_size_gb: cdktn.numberToTerraform(struct!.diskSizeGb),
    lun: cdktn.numberToTerraform(struct!.lun),
    storage_account_type: cdktn.stringToTerraform(struct!.storageAccountType),
  }
}


export function batchPoolDataDisksToHclTerraform(struct?: BatchPoolDataDisks | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    caching: {
      value: cdktn.stringToHclTerraform(struct!.caching),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    disk_size_gb: {
      value: cdktn.numberToHclTerraform(struct!.diskSizeGb),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    lun: {
      value: cdktn.numberToHclTerraform(struct!.lun),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    storage_account_type: {
      value: cdktn.stringToHclTerraform(struct!.storageAccountType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolDataDisksOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolDataDisks | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._caching !== undefined) {
      hasAnyValues = true;
      internalValueResult.caching = this._caching;
    }
    if (this._diskSizeGb !== undefined) {
      hasAnyValues = true;
      internalValueResult.diskSizeGb = this._diskSizeGb;
    }
    if (this._lun !== undefined) {
      hasAnyValues = true;
      internalValueResult.lun = this._lun;
    }
    if (this._storageAccountType !== undefined) {
      hasAnyValues = true;
      internalValueResult.storageAccountType = this._storageAccountType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolDataDisks | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._caching = undefined;
      this._diskSizeGb = undefined;
      this._lun = undefined;
      this._storageAccountType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._caching = value.caching;
      this._diskSizeGb = value.diskSizeGb;
      this._lun = value.lun;
      this._storageAccountType = value.storageAccountType;
    }
  }

  // caching - computed: false, optional: true, required: false
  private _caching?: string; 
  public get caching() {
    return this.getStringAttribute('caching');
  }
  public set caching(value: string) {
    this._caching = value;
  }
  public resetCaching() {
    this._caching = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cachingInput() {
    return this._caching;
  }

  // disk_size_gb - computed: false, optional: false, required: true
  private _diskSizeGb?: number; 
  public get diskSizeGb() {
    return this.getNumberAttribute('disk_size_gb');
  }
  public set diskSizeGb(value: number) {
    this._diskSizeGb = value;
  }
  // Temporarily expose input value. Use with caution.
  public get diskSizeGbInput() {
    return this._diskSizeGb;
  }

  // lun - computed: false, optional: false, required: true
  private _lun?: number; 
  public get lun() {
    return this.getNumberAttribute('lun');
  }
  public set lun(value: number) {
    this._lun = value;
  }
  // Temporarily expose input value. Use with caution.
  public get lunInput() {
    return this._lun;
  }

  // storage_account_type - computed: false, optional: true, required: false
  private _storageAccountType?: string; 
  public get storageAccountType() {
    return this.getStringAttribute('storage_account_type');
  }
  public set storageAccountType(value: string) {
    this._storageAccountType = value;
  }
  public resetStorageAccountType() {
    this._storageAccountType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get storageAccountTypeInput() {
    return this._storageAccountType;
  }
}

export class BatchPoolDataDisksList extends cdktn.ComplexList {
  public internalValue? : BatchPoolDataDisks[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolDataDisksOutputReference {
    return new BatchPoolDataDisksOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolDiskEncryption {
  /**
  * On Linux pool, only `TemporaryDisk` is supported; on Windows pool, `OsDisk` and `TemporaryDisk` must be specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#disk_encryption_target BatchPool#disk_encryption_target}
  */
  readonly diskEncryptionTarget: string;
}

export function batchPoolDiskEncryptionToTerraform(struct?: BatchPoolDiskEncryption | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    disk_encryption_target: cdktn.stringToTerraform(struct!.diskEncryptionTarget),
  }
}


export function batchPoolDiskEncryptionToHclTerraform(struct?: BatchPoolDiskEncryption | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    disk_encryption_target: {
      value: cdktn.stringToHclTerraform(struct!.diskEncryptionTarget),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolDiskEncryptionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolDiskEncryption | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._diskEncryptionTarget !== undefined) {
      hasAnyValues = true;
      internalValueResult.diskEncryptionTarget = this._diskEncryptionTarget;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolDiskEncryption | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._diskEncryptionTarget = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._diskEncryptionTarget = value.diskEncryptionTarget;
    }
  }

  // disk_encryption_target - computed: false, optional: false, required: true
  private _diskEncryptionTarget?: string; 
  public get diskEncryptionTarget() {
    return this.getStringAttribute('disk_encryption_target');
  }
  public set diskEncryptionTarget(value: string) {
    this._diskEncryptionTarget = value;
  }
  // Temporarily expose input value. Use with caution.
  public get diskEncryptionTargetInput() {
    return this._diskEncryptionTarget;
  }
}

export class BatchPoolDiskEncryptionList extends cdktn.ComplexList {
  public internalValue? : BatchPoolDiskEncryption[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolDiskEncryptionOutputReference {
    return new BatchPoolDiskEncryptionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolExtensions {
  /**
  * Whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#auto_upgrade_minor_version BatchPool#auto_upgrade_minor_version}
  */
  readonly autoUpgradeMinorVersion?: boolean | cdktn.IResolvable;
  /**
  * Whether the extension should be automatically upgraded by the platform if there is a newer version available.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#automatic_upgrade_enabled BatchPool#automatic_upgrade_enabled}
  */
  readonly automaticUpgradeEnabled?: boolean | cdktn.IResolvable;
  /**
  * The name of the Virtual Machine Extension.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#name BatchPool#name}
  */
  readonly name: string;
  /**
  * JSON formatted protected settings for the extension, the value should be encoded with [`jsonencode`](https://developer.hashicorp.com/terraform/language/functions/jsonencode) function. The extension can contain either `protected_settings` or `provision_after_extensions` or no protected settings at all.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#protected_settings BatchPool#protected_settings}
  */
  readonly protectedSettings?: string;
  /**
  * The collection of extension names. Collection of extension names after which this extension needs to be provisioned.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#provision_after_extensions BatchPool#provision_after_extensions}
  */
  readonly provisionAfterExtensions?: string[];
  /**
  * The name of the extension handler publisher.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#publisher BatchPool#publisher}
  */
  readonly publisher: string;
  /**
  * JSON formatted public settings for the extension, the value should be encoded with [`jsonencode`](https://developer.hashicorp.com/terraform/language/functions/jsonencode) function.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#settings_json BatchPool#settings_json}
  */
  readonly settingsJson?: string;
  /**
  * The type of the extensions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#type BatchPool#type}
  */
  readonly type: string;
  /**
  * The version of script handler.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#type_handler_version BatchPool#type_handler_version}
  */
  readonly typeHandlerVersion?: string;
}

export function batchPoolExtensionsToTerraform(struct?: BatchPoolExtensions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auto_upgrade_minor_version: cdktn.booleanToTerraform(struct!.autoUpgradeMinorVersion),
    automatic_upgrade_enabled: cdktn.booleanToTerraform(struct!.automaticUpgradeEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    protected_settings: cdktn.stringToTerraform(struct!.protectedSettings),
    provision_after_extensions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.provisionAfterExtensions),
    publisher: cdktn.stringToTerraform(struct!.publisher),
    settings_json: cdktn.stringToTerraform(struct!.settingsJson),
    type: cdktn.stringToTerraform(struct!.type),
    type_handler_version: cdktn.stringToTerraform(struct!.typeHandlerVersion),
  }
}


export function batchPoolExtensionsToHclTerraform(struct?: BatchPoolExtensions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auto_upgrade_minor_version: {
      value: cdktn.booleanToHclTerraform(struct!.autoUpgradeMinorVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    automatic_upgrade_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.automaticUpgradeEnabled),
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
    protected_settings: {
      value: cdktn.stringToHclTerraform(struct!.protectedSettings),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    provision_after_extensions: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.provisionAfterExtensions),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    publisher: {
      value: cdktn.stringToHclTerraform(struct!.publisher),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    settings_json: {
      value: cdktn.stringToHclTerraform(struct!.settingsJson),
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
    type_handler_version: {
      value: cdktn.stringToHclTerraform(struct!.typeHandlerVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolExtensionsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolExtensions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._autoUpgradeMinorVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.autoUpgradeMinorVersion = this._autoUpgradeMinorVersion;
    }
    if (this._automaticUpgradeEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.automaticUpgradeEnabled = this._automaticUpgradeEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._protectedSettings !== undefined) {
      hasAnyValues = true;
      internalValueResult.protectedSettings = this._protectedSettings;
    }
    if (this._provisionAfterExtensions !== undefined) {
      hasAnyValues = true;
      internalValueResult.provisionAfterExtensions = this._provisionAfterExtensions;
    }
    if (this._publisher !== undefined) {
      hasAnyValues = true;
      internalValueResult.publisher = this._publisher;
    }
    if (this._settingsJson !== undefined) {
      hasAnyValues = true;
      internalValueResult.settingsJson = this._settingsJson;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._typeHandlerVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.typeHandlerVersion = this._typeHandlerVersion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolExtensions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._autoUpgradeMinorVersion = undefined;
      this._automaticUpgradeEnabled = undefined;
      this._name = undefined;
      this._protectedSettings = undefined;
      this._provisionAfterExtensions = undefined;
      this._publisher = undefined;
      this._settingsJson = undefined;
      this._type = undefined;
      this._typeHandlerVersion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._autoUpgradeMinorVersion = value.autoUpgradeMinorVersion;
      this._automaticUpgradeEnabled = value.automaticUpgradeEnabled;
      this._name = value.name;
      this._protectedSettings = value.protectedSettings;
      this._provisionAfterExtensions = value.provisionAfterExtensions;
      this._publisher = value.publisher;
      this._settingsJson = value.settingsJson;
      this._type = value.type;
      this._typeHandlerVersion = value.typeHandlerVersion;
    }
  }

  // auto_upgrade_minor_version - computed: false, optional: true, required: false
  private _autoUpgradeMinorVersion?: boolean | cdktn.IResolvable; 
  public get autoUpgradeMinorVersion() {
    return this.getBooleanAttribute('auto_upgrade_minor_version');
  }
  public set autoUpgradeMinorVersion(value: boolean | cdktn.IResolvable) {
    this._autoUpgradeMinorVersion = value;
  }
  public resetAutoUpgradeMinorVersion() {
    this._autoUpgradeMinorVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoUpgradeMinorVersionInput() {
    return this._autoUpgradeMinorVersion;
  }

  // automatic_upgrade_enabled - computed: false, optional: true, required: false
  private _automaticUpgradeEnabled?: boolean | cdktn.IResolvable; 
  public get automaticUpgradeEnabled() {
    return this.getBooleanAttribute('automatic_upgrade_enabled');
  }
  public set automaticUpgradeEnabled(value: boolean | cdktn.IResolvable) {
    this._automaticUpgradeEnabled = value;
  }
  public resetAutomaticUpgradeEnabled() {
    this._automaticUpgradeEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get automaticUpgradeEnabledInput() {
    return this._automaticUpgradeEnabled;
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

  // protected_settings - computed: false, optional: true, required: false
  private _protectedSettings?: string; 
  public get protectedSettings() {
    return this.getStringAttribute('protected_settings');
  }
  public set protectedSettings(value: string) {
    this._protectedSettings = value;
  }
  public resetProtectedSettings() {
    this._protectedSettings = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get protectedSettingsInput() {
    return this._protectedSettings;
  }

  // provision_after_extensions - computed: false, optional: true, required: false
  private _provisionAfterExtensions?: string[]; 
  public get provisionAfterExtensions() {
    return cdktn.Fn.tolist(this.getListAttribute('provision_after_extensions'));
  }
  public set provisionAfterExtensions(value: string[]) {
    this._provisionAfterExtensions = value;
  }
  public resetProvisionAfterExtensions() {
    this._provisionAfterExtensions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get provisionAfterExtensionsInput() {
    return this._provisionAfterExtensions;
  }

  // publisher - computed: false, optional: false, required: true
  private _publisher?: string; 
  public get publisher() {
    return this.getStringAttribute('publisher');
  }
  public set publisher(value: string) {
    this._publisher = value;
  }
  // Temporarily expose input value. Use with caution.
  public get publisherInput() {
    return this._publisher;
  }

  // settings_json - computed: false, optional: true, required: false
  private _settingsJson?: string; 
  public get settingsJson() {
    return this.getStringAttribute('settings_json');
  }
  public set settingsJson(value: string) {
    this._settingsJson = value;
  }
  public resetSettingsJson() {
    this._settingsJson = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get settingsJsonInput() {
    return this._settingsJson;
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

  // type_handler_version - computed: false, optional: true, required: false
  private _typeHandlerVersion?: string; 
  public get typeHandlerVersion() {
    return this.getStringAttribute('type_handler_version');
  }
  public set typeHandlerVersion(value: string) {
    this._typeHandlerVersion = value;
  }
  public resetTypeHandlerVersion() {
    this._typeHandlerVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeHandlerVersionInput() {
    return this._typeHandlerVersion;
  }
}

export class BatchPoolExtensionsList extends cdktn.ComplexList {
  public internalValue? : BatchPoolExtensions[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolExtensionsOutputReference {
    return new BatchPoolExtensionsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolFixedScale {
  /**
  * It determines what to do with a node and its running task(s) if the pool size is decreasing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#node_deallocation_method BatchPool#node_deallocation_method}
  */
  readonly nodeDeallocationMethod?: string;
  /**
  * The timeout for resize operations.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#resize_timeout BatchPool#resize_timeout}
  */
  readonly resizeTimeout?: string;
  /**
  * The number of nodes in the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#target_dedicated_nodes BatchPool#target_dedicated_nodes}
  */
  readonly targetDedicatedNodes?: number;
  /**
  * The number of low priority nodes in the Batch pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#target_low_priority_nodes BatchPool#target_low_priority_nodes}
  */
  readonly targetLowPriorityNodes?: number;
}

export function batchPoolFixedScaleToTerraform(struct?: BatchPoolFixedScaleOutputReference | BatchPoolFixedScale): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    node_deallocation_method: cdktn.stringToTerraform(struct!.nodeDeallocationMethod),
    resize_timeout: cdktn.stringToTerraform(struct!.resizeTimeout),
    target_dedicated_nodes: cdktn.numberToTerraform(struct!.targetDedicatedNodes),
    target_low_priority_nodes: cdktn.numberToTerraform(struct!.targetLowPriorityNodes),
  }
}


export function batchPoolFixedScaleToHclTerraform(struct?: BatchPoolFixedScaleOutputReference | BatchPoolFixedScale): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    node_deallocation_method: {
      value: cdktn.stringToHclTerraform(struct!.nodeDeallocationMethod),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    resize_timeout: {
      value: cdktn.stringToHclTerraform(struct!.resizeTimeout),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target_dedicated_nodes: {
      value: cdktn.numberToHclTerraform(struct!.targetDedicatedNodes),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    target_low_priority_nodes: {
      value: cdktn.numberToHclTerraform(struct!.targetLowPriorityNodes),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolFixedScaleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolFixedScale | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._nodeDeallocationMethod !== undefined) {
      hasAnyValues = true;
      internalValueResult.nodeDeallocationMethod = this._nodeDeallocationMethod;
    }
    if (this._resizeTimeout !== undefined) {
      hasAnyValues = true;
      internalValueResult.resizeTimeout = this._resizeTimeout;
    }
    if (this._targetDedicatedNodes !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetDedicatedNodes = this._targetDedicatedNodes;
    }
    if (this._targetLowPriorityNodes !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetLowPriorityNodes = this._targetLowPriorityNodes;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolFixedScale | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._nodeDeallocationMethod = undefined;
      this._resizeTimeout = undefined;
      this._targetDedicatedNodes = undefined;
      this._targetLowPriorityNodes = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._nodeDeallocationMethod = value.nodeDeallocationMethod;
      this._resizeTimeout = value.resizeTimeout;
      this._targetDedicatedNodes = value.targetDedicatedNodes;
      this._targetLowPriorityNodes = value.targetLowPriorityNodes;
    }
  }

  // node_deallocation_method - computed: false, optional: true, required: false
  private _nodeDeallocationMethod?: string; 
  public get nodeDeallocationMethod() {
    return this.getStringAttribute('node_deallocation_method');
  }
  public set nodeDeallocationMethod(value: string) {
    this._nodeDeallocationMethod = value;
  }
  public resetNodeDeallocationMethod() {
    this._nodeDeallocationMethod = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeDeallocationMethodInput() {
    return this._nodeDeallocationMethod;
  }

  // resize_timeout - computed: false, optional: true, required: false
  private _resizeTimeout?: string; 
  public get resizeTimeout() {
    return this.getStringAttribute('resize_timeout');
  }
  public set resizeTimeout(value: string) {
    this._resizeTimeout = value;
  }
  public resetResizeTimeout() {
    this._resizeTimeout = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get resizeTimeoutInput() {
    return this._resizeTimeout;
  }

  // target_dedicated_nodes - computed: false, optional: true, required: false
  private _targetDedicatedNodes?: number; 
  public get targetDedicatedNodes() {
    return this.getNumberAttribute('target_dedicated_nodes');
  }
  public set targetDedicatedNodes(value: number) {
    this._targetDedicatedNodes = value;
  }
  public resetTargetDedicatedNodes() {
    this._targetDedicatedNodes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetDedicatedNodesInput() {
    return this._targetDedicatedNodes;
  }

  // target_low_priority_nodes - computed: false, optional: true, required: false
  private _targetLowPriorityNodes?: number; 
  public get targetLowPriorityNodes() {
    return this.getNumberAttribute('target_low_priority_nodes');
  }
  public set targetLowPriorityNodes(value: number) {
    this._targetLowPriorityNodes = value;
  }
  public resetTargetLowPriorityNodes() {
    this._targetLowPriorityNodes = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetLowPriorityNodesInput() {
    return this._targetLowPriorityNodes;
  }
}
export interface BatchPoolIdentity {
  /**
  * A set of User Assigned Managed Identity IDs to assign to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#identity_ids BatchPool#identity_ids}
  */
  readonly identityIds: string[];
  /**
  * The type of Managed Service Identity to configure on this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#type BatchPool#type}
  */
  readonly type: string;
}

export function batchPoolIdentityToTerraform(struct?: BatchPoolIdentityOutputReference | BatchPoolIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.identityIds),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function batchPoolIdentityToHclTerraform(struct?: BatchPoolIdentityOutputReference | BatchPoolIdentity): any {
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

export class BatchPoolIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolIdentity | undefined {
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

  public set internalValue(value: BatchPoolIdentity | undefined) {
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

  // identity_ids - computed: false, optional: false, required: true
  private _identityIds?: string[]; 
  public get identityIds() {
    return cdktn.Fn.tolist(this.getListAttribute('identity_ids'));
  }
  public set identityIds(value: string[]) {
    this._identityIds = value;
  }
  // Temporarily expose input value. Use with caution.
  public get identityIdsInput() {
    return this._identityIds;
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
export interface BatchPoolMountAzureBlobFileSystem {
  /**
  * The Azure Storage Account key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#account_key BatchPool#account_key}
  */
  readonly accountKey?: string;
  /**
  * The Azure Storage Account name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#account_name BatchPool#account_name}
  */
  readonly accountName: string;
  /**
  * Additional command line options to pass to the mount command. These are `net use` options in Windows and `mount` options in Linux.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#blobfuse_options BatchPool#blobfuse_options}
  */
  readonly blobfuseOptions?: string;
  /**
  * The Azure Blob Storage Container name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#container_name BatchPool#container_name}
  */
  readonly containerName: string;
  /**
  * The ARM resource ID of the User Assigned Identity.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#identity_id BatchPool#identity_id}
  */
  readonly identityId?: string;
  /**
  * The relative path on compute node where the file system will be mounted. All file systems are mounted relative to the Batch mounts directory, accessible via the `AZ_BATCH_NODE_MOUNTS_DIR` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#relative_mount_path BatchPool#relative_mount_path}
  */
  readonly relativeMountPath: string;
  /**
  * The Azure Storage SAS token.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#sas_key BatchPool#sas_key}
  */
  readonly sasKey?: string;
}

export function batchPoolMountAzureBlobFileSystemToTerraform(struct?: BatchPoolMountAzureBlobFileSystemOutputReference | BatchPoolMountAzureBlobFileSystem): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_key: cdktn.stringToTerraform(struct!.accountKey),
    account_name: cdktn.stringToTerraform(struct!.accountName),
    blobfuse_options: cdktn.stringToTerraform(struct!.blobfuseOptions),
    container_name: cdktn.stringToTerraform(struct!.containerName),
    identity_id: cdktn.stringToTerraform(struct!.identityId),
    relative_mount_path: cdktn.stringToTerraform(struct!.relativeMountPath),
    sas_key: cdktn.stringToTerraform(struct!.sasKey),
  }
}


export function batchPoolMountAzureBlobFileSystemToHclTerraform(struct?: BatchPoolMountAzureBlobFileSystemOutputReference | BatchPoolMountAzureBlobFileSystem): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    account_key: {
      value: cdktn.stringToHclTerraform(struct!.accountKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    account_name: {
      value: cdktn.stringToHclTerraform(struct!.accountName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    blobfuse_options: {
      value: cdktn.stringToHclTerraform(struct!.blobfuseOptions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    container_name: {
      value: cdktn.stringToHclTerraform(struct!.containerName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    identity_id: {
      value: cdktn.stringToHclTerraform(struct!.identityId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    relative_mount_path: {
      value: cdktn.stringToHclTerraform(struct!.relativeMountPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sas_key: {
      value: cdktn.stringToHclTerraform(struct!.sasKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolMountAzureBlobFileSystemOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolMountAzureBlobFileSystem | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountKey = this._accountKey;
    }
    if (this._accountName !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountName = this._accountName;
    }
    if (this._blobfuseOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.blobfuseOptions = this._blobfuseOptions;
    }
    if (this._containerName !== undefined) {
      hasAnyValues = true;
      internalValueResult.containerName = this._containerName;
    }
    if (this._identityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.identityId = this._identityId;
    }
    if (this._relativeMountPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.relativeMountPath = this._relativeMountPath;
    }
    if (this._sasKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.sasKey = this._sasKey;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolMountAzureBlobFileSystem | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._accountKey = undefined;
      this._accountName = undefined;
      this._blobfuseOptions = undefined;
      this._containerName = undefined;
      this._identityId = undefined;
      this._relativeMountPath = undefined;
      this._sasKey = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._accountKey = value.accountKey;
      this._accountName = value.accountName;
      this._blobfuseOptions = value.blobfuseOptions;
      this._containerName = value.containerName;
      this._identityId = value.identityId;
      this._relativeMountPath = value.relativeMountPath;
      this._sasKey = value.sasKey;
    }
  }

  // account_key - computed: false, optional: true, required: false
  private _accountKey?: string; 
  public get accountKey() {
    return this.getStringAttribute('account_key');
  }
  public set accountKey(value: string) {
    this._accountKey = value;
  }
  public resetAccountKey() {
    this._accountKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountKeyInput() {
    return this._accountKey;
  }

  // account_name - computed: false, optional: false, required: true
  private _accountName?: string; 
  public get accountName() {
    return this.getStringAttribute('account_name');
  }
  public set accountName(value: string) {
    this._accountName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accountNameInput() {
    return this._accountName;
  }

  // blobfuse_options - computed: false, optional: true, required: false
  private _blobfuseOptions?: string; 
  public get blobfuseOptions() {
    return this.getStringAttribute('blobfuse_options');
  }
  public set blobfuseOptions(value: string) {
    this._blobfuseOptions = value;
  }
  public resetBlobfuseOptions() {
    this._blobfuseOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get blobfuseOptionsInput() {
    return this._blobfuseOptions;
  }

  // container_name - computed: false, optional: false, required: true
  private _containerName?: string; 
  public get containerName() {
    return this.getStringAttribute('container_name');
  }
  public set containerName(value: string) {
    this._containerName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get containerNameInput() {
    return this._containerName;
  }

  // identity_id - computed: false, optional: true, required: false
  private _identityId?: string; 
  public get identityId() {
    return this.getStringAttribute('identity_id');
  }
  public set identityId(value: string) {
    this._identityId = value;
  }
  public resetIdentityId() {
    this._identityId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityIdInput() {
    return this._identityId;
  }

  // relative_mount_path - computed: false, optional: false, required: true
  private _relativeMountPath?: string; 
  public get relativeMountPath() {
    return this.getStringAttribute('relative_mount_path');
  }
  public set relativeMountPath(value: string) {
    this._relativeMountPath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get relativeMountPathInput() {
    return this._relativeMountPath;
  }

  // sas_key - computed: false, optional: true, required: false
  private _sasKey?: string; 
  public get sasKey() {
    return this.getStringAttribute('sas_key');
  }
  public set sasKey(value: string) {
    this._sasKey = value;
  }
  public resetSasKey() {
    this._sasKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sasKeyInput() {
    return this._sasKey;
  }
}
export interface BatchPoolMountAzureFileShare {
  /**
  * The Azure Storage Account key.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#account_key BatchPool#account_key}
  */
  readonly accountKey: string;
  /**
  * The Azure Storage Account name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#account_name BatchPool#account_name}
  */
  readonly accountName: string;
  /**
  * The Azure Files URL. This is of the form `https://{account}.file.core.windows.net/`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#azure_file_url BatchPool#azure_file_url}
  */
  readonly azureFileUrl: string;
  /**
  * Additional command line options to pass to the mount command. These are `net use` options in Windows and `mount` options in Linux.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#mount_options BatchPool#mount_options}
  */
  readonly mountOptions?: string;
  /**
  * The relative path on compute node where the file system will be mounted. All file systems are mounted relative to the Batch mounts directory, accessible via the `AZ_BATCH_NODE_MOUNTS_DIR` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#relative_mount_path BatchPool#relative_mount_path}
  */
  readonly relativeMountPath: string;
}

export function batchPoolMountAzureFileShareToTerraform(struct?: BatchPoolMountAzureFileShare | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_key: cdktn.stringToTerraform(struct!.accountKey),
    account_name: cdktn.stringToTerraform(struct!.accountName),
    azure_file_url: cdktn.stringToTerraform(struct!.azureFileUrl),
    mount_options: cdktn.stringToTerraform(struct!.mountOptions),
    relative_mount_path: cdktn.stringToTerraform(struct!.relativeMountPath),
  }
}


export function batchPoolMountAzureFileShareToHclTerraform(struct?: BatchPoolMountAzureFileShare | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    account_key: {
      value: cdktn.stringToHclTerraform(struct!.accountKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    account_name: {
      value: cdktn.stringToHclTerraform(struct!.accountName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    azure_file_url: {
      value: cdktn.stringToHclTerraform(struct!.azureFileUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    mount_options: {
      value: cdktn.stringToHclTerraform(struct!.mountOptions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    relative_mount_path: {
      value: cdktn.stringToHclTerraform(struct!.relativeMountPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolMountAzureFileShareOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolMountAzureFileShare | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountKey = this._accountKey;
    }
    if (this._accountName !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountName = this._accountName;
    }
    if (this._azureFileUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureFileUrl = this._azureFileUrl;
    }
    if (this._mountOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.mountOptions = this._mountOptions;
    }
    if (this._relativeMountPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.relativeMountPath = this._relativeMountPath;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolMountAzureFileShare | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accountKey = undefined;
      this._accountName = undefined;
      this._azureFileUrl = undefined;
      this._mountOptions = undefined;
      this._relativeMountPath = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accountKey = value.accountKey;
      this._accountName = value.accountName;
      this._azureFileUrl = value.azureFileUrl;
      this._mountOptions = value.mountOptions;
      this._relativeMountPath = value.relativeMountPath;
    }
  }

  // account_key - computed: false, optional: false, required: true
  private _accountKey?: string; 
  public get accountKey() {
    return this.getStringAttribute('account_key');
  }
  public set accountKey(value: string) {
    this._accountKey = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accountKeyInput() {
    return this._accountKey;
  }

  // account_name - computed: false, optional: false, required: true
  private _accountName?: string; 
  public get accountName() {
    return this.getStringAttribute('account_name');
  }
  public set accountName(value: string) {
    this._accountName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accountNameInput() {
    return this._accountName;
  }

  // azure_file_url - computed: false, optional: false, required: true
  private _azureFileUrl?: string; 
  public get azureFileUrl() {
    return this.getStringAttribute('azure_file_url');
  }
  public set azureFileUrl(value: string) {
    this._azureFileUrl = value;
  }
  // Temporarily expose input value. Use with caution.
  public get azureFileUrlInput() {
    return this._azureFileUrl;
  }

  // mount_options - computed: false, optional: true, required: false
  private _mountOptions?: string; 
  public get mountOptions() {
    return this.getStringAttribute('mount_options');
  }
  public set mountOptions(value: string) {
    this._mountOptions = value;
  }
  public resetMountOptions() {
    this._mountOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mountOptionsInput() {
    return this._mountOptions;
  }

  // relative_mount_path - computed: false, optional: false, required: true
  private _relativeMountPath?: string; 
  public get relativeMountPath() {
    return this.getStringAttribute('relative_mount_path');
  }
  public set relativeMountPath(value: string) {
    this._relativeMountPath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get relativeMountPathInput() {
    return this._relativeMountPath;
  }
}

export class BatchPoolMountAzureFileShareList extends cdktn.ComplexList {
  public internalValue? : BatchPoolMountAzureFileShare[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolMountAzureFileShareOutputReference {
    return new BatchPoolMountAzureFileShareOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolMountCifsMount {
  /**
  * Additional command line options to pass to the mount command. These are `net use` options in Windows and `mount` options in Linux.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#mount_options BatchPool#mount_options}
  */
  readonly mountOptions?: string;
  /**
  * The password to use for authentication against the CIFS file system.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#password BatchPool#password}
  */
  readonly password: string;
  /**
  * The relative path on compute node where the file system will be mounted. All file systems are mounted relative to the Batch mounts directory, accessible via the `AZ_BATCH_NODE_MOUNTS_DIR` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#relative_mount_path BatchPool#relative_mount_path}
  */
  readonly relativeMountPath: string;
  /**
  * The URI of the file system to mount.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#source BatchPool#source}
  */
  readonly source: string;
  /**
  * The user to use for authentication against the CIFS file system.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_name BatchPool#user_name}
  */
  readonly userName: string;
}

export function batchPoolMountCifsMountToTerraform(struct?: BatchPoolMountCifsMount | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    mount_options: cdktn.stringToTerraform(struct!.mountOptions),
    password: cdktn.stringToTerraform(struct!.password),
    relative_mount_path: cdktn.stringToTerraform(struct!.relativeMountPath),
    source: cdktn.stringToTerraform(struct!.source),
    user_name: cdktn.stringToTerraform(struct!.userName),
  }
}


export function batchPoolMountCifsMountToHclTerraform(struct?: BatchPoolMountCifsMount | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    mount_options: {
      value: cdktn.stringToHclTerraform(struct!.mountOptions),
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
    relative_mount_path: {
      value: cdktn.stringToHclTerraform(struct!.relativeMountPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source: {
      value: cdktn.stringToHclTerraform(struct!.source),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_name: {
      value: cdktn.stringToHclTerraform(struct!.userName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolMountCifsMountOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolMountCifsMount | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._mountOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.mountOptions = this._mountOptions;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._relativeMountPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.relativeMountPath = this._relativeMountPath;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    if (this._userName !== undefined) {
      hasAnyValues = true;
      internalValueResult.userName = this._userName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolMountCifsMount | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._mountOptions = undefined;
      this._password = undefined;
      this._relativeMountPath = undefined;
      this._source = undefined;
      this._userName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._mountOptions = value.mountOptions;
      this._password = value.password;
      this._relativeMountPath = value.relativeMountPath;
      this._source = value.source;
      this._userName = value.userName;
    }
  }

  // mount_options - computed: false, optional: true, required: false
  private _mountOptions?: string; 
  public get mountOptions() {
    return this.getStringAttribute('mount_options');
  }
  public set mountOptions(value: string) {
    this._mountOptions = value;
  }
  public resetMountOptions() {
    this._mountOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mountOptionsInput() {
    return this._mountOptions;
  }

  // password - computed: false, optional: false, required: true
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // relative_mount_path - computed: false, optional: false, required: true
  private _relativeMountPath?: string; 
  public get relativeMountPath() {
    return this.getStringAttribute('relative_mount_path');
  }
  public set relativeMountPath(value: string) {
    this._relativeMountPath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get relativeMountPathInput() {
    return this._relativeMountPath;
  }

  // source - computed: false, optional: false, required: true
  private _source?: string; 
  public get source() {
    return this.getStringAttribute('source');
  }
  public set source(value: string) {
    this._source = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }

  // user_name - computed: false, optional: false, required: true
  private _userName?: string; 
  public get userName() {
    return this.getStringAttribute('user_name');
  }
  public set userName(value: string) {
    this._userName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get userNameInput() {
    return this._userName;
  }
}

export class BatchPoolMountCifsMountList extends cdktn.ComplexList {
  public internalValue? : BatchPoolMountCifsMount[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolMountCifsMountOutputReference {
    return new BatchPoolMountCifsMountOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolMountNfsMount {
  /**
  * Additional command line options to pass to the mount command. These are `net use` options in Windows and `mount` options in Linux.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#mount_options BatchPool#mount_options}
  */
  readonly mountOptions?: string;
  /**
  * The relative path on compute node where the file system will be mounted. All file systems are mounted relative to the Batch mounts directory, accessible via the `AZ_BATCH_NODE_MOUNTS_DIR` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#relative_mount_path BatchPool#relative_mount_path}
  */
  readonly relativeMountPath: string;
  /**
  * The URI of the file system to mount.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#source BatchPool#source}
  */
  readonly source: string;
}

export function batchPoolMountNfsMountToTerraform(struct?: BatchPoolMountNfsMount | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    mount_options: cdktn.stringToTerraform(struct!.mountOptions),
    relative_mount_path: cdktn.stringToTerraform(struct!.relativeMountPath),
    source: cdktn.stringToTerraform(struct!.source),
  }
}


export function batchPoolMountNfsMountToHclTerraform(struct?: BatchPoolMountNfsMount | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    mount_options: {
      value: cdktn.stringToHclTerraform(struct!.mountOptions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    relative_mount_path: {
      value: cdktn.stringToHclTerraform(struct!.relativeMountPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source: {
      value: cdktn.stringToHclTerraform(struct!.source),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolMountNfsMountOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolMountNfsMount | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._mountOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.mountOptions = this._mountOptions;
    }
    if (this._relativeMountPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.relativeMountPath = this._relativeMountPath;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolMountNfsMount | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._mountOptions = undefined;
      this._relativeMountPath = undefined;
      this._source = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._mountOptions = value.mountOptions;
      this._relativeMountPath = value.relativeMountPath;
      this._source = value.source;
    }
  }

  // mount_options - computed: false, optional: true, required: false
  private _mountOptions?: string; 
  public get mountOptions() {
    return this.getStringAttribute('mount_options');
  }
  public set mountOptions(value: string) {
    this._mountOptions = value;
  }
  public resetMountOptions() {
    this._mountOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mountOptionsInput() {
    return this._mountOptions;
  }

  // relative_mount_path - computed: false, optional: false, required: true
  private _relativeMountPath?: string; 
  public get relativeMountPath() {
    return this.getStringAttribute('relative_mount_path');
  }
  public set relativeMountPath(value: string) {
    this._relativeMountPath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get relativeMountPathInput() {
    return this._relativeMountPath;
  }

  // source - computed: false, optional: false, required: true
  private _source?: string; 
  public get source() {
    return this.getStringAttribute('source');
  }
  public set source(value: string) {
    this._source = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }
}

export class BatchPoolMountNfsMountList extends cdktn.ComplexList {
  public internalValue? : BatchPoolMountNfsMount[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolMountNfsMountOutputReference {
    return new BatchPoolMountNfsMountOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolMount {
  /**
  * azure_blob_file_system block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#azure_blob_file_system BatchPool#azure_blob_file_system}
  */
  readonly azureBlobFileSystem?: BatchPoolMountAzureBlobFileSystem;
  /**
  * azure_file_share block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#azure_file_share BatchPool#azure_file_share}
  */
  readonly azureFileShare?: BatchPoolMountAzureFileShare[] | cdktn.IResolvable;
  /**
  * cifs_mount block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#cifs_mount BatchPool#cifs_mount}
  */
  readonly cifsMount?: BatchPoolMountCifsMount[] | cdktn.IResolvable;
  /**
  * nfs_mount block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#nfs_mount BatchPool#nfs_mount}
  */
  readonly nfsMount?: BatchPoolMountNfsMount[] | cdktn.IResolvable;
}

export function batchPoolMountToTerraform(struct?: BatchPoolMount | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_blob_file_system: batchPoolMountAzureBlobFileSystemToTerraform(struct!.azureBlobFileSystem),
    azure_file_share: cdktn.listMapper(batchPoolMountAzureFileShareToTerraform, true)(struct!.azureFileShare),
    cifs_mount: cdktn.listMapper(batchPoolMountCifsMountToTerraform, true)(struct!.cifsMount),
    nfs_mount: cdktn.listMapper(batchPoolMountNfsMountToTerraform, true)(struct!.nfsMount),
  }
}


export function batchPoolMountToHclTerraform(struct?: BatchPoolMount | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_blob_file_system: {
      value: batchPoolMountAzureBlobFileSystemToHclTerraform(struct!.azureBlobFileSystem),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolMountAzureBlobFileSystemList",
    },
    azure_file_share: {
      value: cdktn.listMapperHcl(batchPoolMountAzureFileShareToHclTerraform, true)(struct!.azureFileShare),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolMountAzureFileShareList",
    },
    cifs_mount: {
      value: cdktn.listMapperHcl(batchPoolMountCifsMountToHclTerraform, true)(struct!.cifsMount),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolMountCifsMountList",
    },
    nfs_mount: {
      value: cdktn.listMapperHcl(batchPoolMountNfsMountToHclTerraform, true)(struct!.nfsMount),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolMountNfsMountList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolMountOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolMount | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureBlobFileSystem?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureBlobFileSystem = this._azureBlobFileSystem?.internalValue;
    }
    if (this._azureFileShare?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureFileShare = this._azureFileShare?.internalValue;
    }
    if (this._cifsMount?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cifsMount = this._cifsMount?.internalValue;
    }
    if (this._nfsMount?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nfsMount = this._nfsMount?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolMount | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._azureBlobFileSystem.internalValue = undefined;
      this._azureFileShare.internalValue = undefined;
      this._cifsMount.internalValue = undefined;
      this._nfsMount.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._azureBlobFileSystem.internalValue = value.azureBlobFileSystem;
      this._azureFileShare.internalValue = value.azureFileShare;
      this._cifsMount.internalValue = value.cifsMount;
      this._nfsMount.internalValue = value.nfsMount;
    }
  }

  // azure_blob_file_system - computed: false, optional: true, required: false
  private _azureBlobFileSystem = new BatchPoolMountAzureBlobFileSystemOutputReference(this, "azure_blob_file_system");
  public get azureBlobFileSystem() {
    return this._azureBlobFileSystem;
  }
  public putAzureBlobFileSystem(value: BatchPoolMountAzureBlobFileSystem) {
    this._azureBlobFileSystem.internalValue = value;
  }
  public resetAzureBlobFileSystem() {
    this._azureBlobFileSystem.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureBlobFileSystemInput() {
    return this._azureBlobFileSystem.internalValue;
  }

  // azure_file_share - computed: false, optional: true, required: false
  private _azureFileShare = new BatchPoolMountAzureFileShareList(this, "azure_file_share", false);
  public get azureFileShare() {
    return this._azureFileShare;
  }
  public putAzureFileShare(value: BatchPoolMountAzureFileShare[] | cdktn.IResolvable) {
    this._azureFileShare.internalValue = value;
  }
  public resetAzureFileShare() {
    this._azureFileShare.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureFileShareInput() {
    return this._azureFileShare.internalValue;
  }

  // cifs_mount - computed: false, optional: true, required: false
  private _cifsMount = new BatchPoolMountCifsMountList(this, "cifs_mount", false);
  public get cifsMount() {
    return this._cifsMount;
  }
  public putCifsMount(value: BatchPoolMountCifsMount[] | cdktn.IResolvable) {
    this._cifsMount.internalValue = value;
  }
  public resetCifsMount() {
    this._cifsMount.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cifsMountInput() {
    return this._cifsMount.internalValue;
  }

  // nfs_mount - computed: false, optional: true, required: false
  private _nfsMount = new BatchPoolMountNfsMountList(this, "nfs_mount", false);
  public get nfsMount() {
    return this._nfsMount;
  }
  public putNfsMount(value: BatchPoolMountNfsMount[] | cdktn.IResolvable) {
    this._nfsMount.internalValue = value;
  }
  public resetNfsMount() {
    this._nfsMount.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nfsMountInput() {
    return this._nfsMount.internalValue;
  }
}

export class BatchPoolMountList extends cdktn.ComplexList {
  public internalValue? : BatchPoolMount[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolMountOutputReference {
    return new BatchPoolMountOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules {
  /**
  * The action that should be taken for a specified IP address, subnet range or tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#access BatchPool#access}
  */
  readonly access: string;
  /**
  * The priority for this rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#priority BatchPool#priority}
  */
  readonly priority: number;
  /**
  * The source address prefix or tag to match for the rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#source_address_prefix BatchPool#source_address_prefix}
  */
  readonly sourceAddressPrefix: string;
  /**
  * The source port ranges to match for the rule. Valid values `*` (for all ports 0 - 65535) or arrays of ports or port ranges (i.e. `100-200`). The ports should in the range of 0 to 65535 and the port ranges or ports can't overlap. If any other values are provided the request fails with HTTP status code 400.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#source_port_ranges BatchPool#source_port_ranges}
  */
  readonly sourcePortRanges?: string[];
}

export function batchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesToTerraform(struct?: BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access: cdktn.stringToTerraform(struct!.access),
    priority: cdktn.numberToTerraform(struct!.priority),
    source_address_prefix: cdktn.stringToTerraform(struct!.sourceAddressPrefix),
    source_port_ranges: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.sourcePortRanges),
  }
}


export function batchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesToHclTerraform(struct?: BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access: {
      value: cdktn.stringToHclTerraform(struct!.access),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    priority: {
      value: cdktn.numberToHclTerraform(struct!.priority),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    source_address_prefix: {
      value: cdktn.stringToHclTerraform(struct!.sourceAddressPrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    source_port_ranges: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.sourcePortRanges),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._access !== undefined) {
      hasAnyValues = true;
      internalValueResult.access = this._access;
    }
    if (this._priority !== undefined) {
      hasAnyValues = true;
      internalValueResult.priority = this._priority;
    }
    if (this._sourceAddressPrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourceAddressPrefix = this._sourceAddressPrefix;
    }
    if (this._sourcePortRanges !== undefined) {
      hasAnyValues = true;
      internalValueResult.sourcePortRanges = this._sourcePortRanges;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._access = undefined;
      this._priority = undefined;
      this._sourceAddressPrefix = undefined;
      this._sourcePortRanges = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._access = value.access;
      this._priority = value.priority;
      this._sourceAddressPrefix = value.sourceAddressPrefix;
      this._sourcePortRanges = value.sourcePortRanges;
    }
  }

  // access - computed: false, optional: false, required: true
  private _access?: string; 
  public get access() {
    return this.getStringAttribute('access');
  }
  public set access(value: string) {
    this._access = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accessInput() {
    return this._access;
  }

  // priority - computed: false, optional: false, required: true
  private _priority?: number; 
  public get priority() {
    return this.getNumberAttribute('priority');
  }
  public set priority(value: number) {
    this._priority = value;
  }
  // Temporarily expose input value. Use with caution.
  public get priorityInput() {
    return this._priority;
  }

  // source_address_prefix - computed: false, optional: false, required: true
  private _sourceAddressPrefix?: string; 
  public get sourceAddressPrefix() {
    return this.getStringAttribute('source_address_prefix');
  }
  public set sourceAddressPrefix(value: string) {
    this._sourceAddressPrefix = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceAddressPrefixInput() {
    return this._sourceAddressPrefix;
  }

  // source_port_ranges - computed: true, optional: true, required: false
  private _sourcePortRanges?: string[]; 
  public get sourcePortRanges() {
    return this.getListAttribute('source_port_ranges');
  }
  public set sourcePortRanges(value: string[]) {
    this._sourcePortRanges = value;
  }
  public resetSourcePortRanges() {
    this._sourcePortRanges = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourcePortRangesInput() {
    return this._sourcePortRanges;
  }
}

export class BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesList extends cdktn.ComplexList {
  public internalValue? : BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesOutputReference {
    return new BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolNetworkConfigurationEndpointConfiguration {
  /**
  * The port number on the compute node. Acceptable values are between `1` and `65535` except for `29876`, `29877` as these are reserved.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#backend_port BatchPool#backend_port}
  */
  readonly backendPort: number;
  /**
  * The range of external ports that will be used to provide inbound access to the backendPort on individual compute nodes in the format of `1000-1100`. Acceptable values range between `1` and `65534` except ports from `50000` to `55000` which are reserved by the Batch service. All ranges within a pool must be distinct and cannot overlap.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#frontend_port_range BatchPool#frontend_port_range}
  */
  readonly frontendPortRange: string;
  /**
  * The name of the endpoint. The name must be unique within a Batch pool, can contain letters, numbers, underscores, periods, and hyphens. Names must start with a letter or number, must end with a letter, number, or underscore, and cannot exceed 77 characters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#name BatchPool#name}
  */
  readonly name: string;
  /**
  * The protocol of the endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#protocol BatchPool#protocol}
  */
  readonly protocol: string;
  /**
  * network_security_group_rules block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#network_security_group_rules BatchPool#network_security_group_rules}
  */
  readonly networkSecurityGroupRules?: BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules[] | cdktn.IResolvable;
}

export function batchPoolNetworkConfigurationEndpointConfigurationToTerraform(struct?: BatchPoolNetworkConfigurationEndpointConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    backend_port: cdktn.numberToTerraform(struct!.backendPort),
    frontend_port_range: cdktn.stringToTerraform(struct!.frontendPortRange),
    name: cdktn.stringToTerraform(struct!.name),
    protocol: cdktn.stringToTerraform(struct!.protocol),
    network_security_group_rules: cdktn.listMapper(batchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesToTerraform, true)(struct!.networkSecurityGroupRules),
  }
}


export function batchPoolNetworkConfigurationEndpointConfigurationToHclTerraform(struct?: BatchPoolNetworkConfigurationEndpointConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    backend_port: {
      value: cdktn.numberToHclTerraform(struct!.backendPort),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    frontend_port_range: {
      value: cdktn.stringToHclTerraform(struct!.frontendPortRange),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    protocol: {
      value: cdktn.stringToHclTerraform(struct!.protocol),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    network_security_group_rules: {
      value: cdktn.listMapperHcl(batchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesToHclTerraform, true)(struct!.networkSecurityGroupRules),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolNetworkConfigurationEndpointConfigurationOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolNetworkConfigurationEndpointConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backendPort !== undefined) {
      hasAnyValues = true;
      internalValueResult.backendPort = this._backendPort;
    }
    if (this._frontendPortRange !== undefined) {
      hasAnyValues = true;
      internalValueResult.frontendPortRange = this._frontendPortRange;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._protocol !== undefined) {
      hasAnyValues = true;
      internalValueResult.protocol = this._protocol;
    }
    if (this._networkSecurityGroupRules?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.networkSecurityGroupRules = this._networkSecurityGroupRules?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolNetworkConfigurationEndpointConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._backendPort = undefined;
      this._frontendPortRange = undefined;
      this._name = undefined;
      this._protocol = undefined;
      this._networkSecurityGroupRules.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._backendPort = value.backendPort;
      this._frontendPortRange = value.frontendPortRange;
      this._name = value.name;
      this._protocol = value.protocol;
      this._networkSecurityGroupRules.internalValue = value.networkSecurityGroupRules;
    }
  }

  // backend_port - computed: false, optional: false, required: true
  private _backendPort?: number; 
  public get backendPort() {
    return this.getNumberAttribute('backend_port');
  }
  public set backendPort(value: number) {
    this._backendPort = value;
  }
  // Temporarily expose input value. Use with caution.
  public get backendPortInput() {
    return this._backendPort;
  }

  // frontend_port_range - computed: false, optional: false, required: true
  private _frontendPortRange?: string; 
  public get frontendPortRange() {
    return this.getStringAttribute('frontend_port_range');
  }
  public set frontendPortRange(value: string) {
    this._frontendPortRange = value;
  }
  // Temporarily expose input value. Use with caution.
  public get frontendPortRangeInput() {
    return this._frontendPortRange;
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

  // protocol - computed: false, optional: false, required: true
  private _protocol?: string; 
  public get protocol() {
    return this.getStringAttribute('protocol');
  }
  public set protocol(value: string) {
    this._protocol = value;
  }
  // Temporarily expose input value. Use with caution.
  public get protocolInput() {
    return this._protocol;
  }

  // network_security_group_rules - computed: false, optional: true, required: false
  private _networkSecurityGroupRules = new BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRulesList(this, "network_security_group_rules", false);
  public get networkSecurityGroupRules() {
    return this._networkSecurityGroupRules;
  }
  public putNetworkSecurityGroupRules(value: BatchPoolNetworkConfigurationEndpointConfigurationNetworkSecurityGroupRules[] | cdktn.IResolvable) {
    this._networkSecurityGroupRules.internalValue = value;
  }
  public resetNetworkSecurityGroupRules() {
    this._networkSecurityGroupRules.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get networkSecurityGroupRulesInput() {
    return this._networkSecurityGroupRules.internalValue;
  }
}

export class BatchPoolNetworkConfigurationEndpointConfigurationList extends cdktn.ComplexList {
  public internalValue? : BatchPoolNetworkConfigurationEndpointConfiguration[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolNetworkConfigurationEndpointConfigurationOutputReference {
    return new BatchPoolNetworkConfigurationEndpointConfigurationOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolNetworkConfiguration {
  /**
  * Whether to enable accelerated networking.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#accelerated_networking_enabled BatchPool#accelerated_networking_enabled}
  */
  readonly acceleratedNetworkingEnabled?: boolean | cdktn.IResolvable;
  /**
  * The scope of dynamic VNet assignment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#dynamic_vnet_assignment_scope BatchPool#dynamic_vnet_assignment_scope}
  */
  readonly dynamicVnetAssignmentScope?: string;
  /**
  * Type of public IP address provisioning.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#public_address_provisioning_type BatchPool#public_address_provisioning_type}
  */
  readonly publicAddressProvisioningType?: string;
  /**
  * A list of public IP IDs that will be allocated to nodes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#public_ips BatchPool#public_ips}
  */
  readonly publicIps?: string[];
  /**
  * The ARM resource identifier of the Virtual Network subnet which the compute nodes of the pool will join.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#subnet_id BatchPool#subnet_id}
  */
  readonly subnetId?: string;
  /**
  * endpoint_configuration block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#endpoint_configuration BatchPool#endpoint_configuration}
  */
  readonly endpointConfiguration?: BatchPoolNetworkConfigurationEndpointConfiguration[] | cdktn.IResolvable;
}

export function batchPoolNetworkConfigurationToTerraform(struct?: BatchPoolNetworkConfigurationOutputReference | BatchPoolNetworkConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    accelerated_networking_enabled: cdktn.booleanToTerraform(struct!.acceleratedNetworkingEnabled),
    dynamic_vnet_assignment_scope: cdktn.stringToTerraform(struct!.dynamicVnetAssignmentScope),
    public_address_provisioning_type: cdktn.stringToTerraform(struct!.publicAddressProvisioningType),
    public_ips: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.publicIps),
    subnet_id: cdktn.stringToTerraform(struct!.subnetId),
    endpoint_configuration: cdktn.listMapper(batchPoolNetworkConfigurationEndpointConfigurationToTerraform, true)(struct!.endpointConfiguration),
  }
}


export function batchPoolNetworkConfigurationToHclTerraform(struct?: BatchPoolNetworkConfigurationOutputReference | BatchPoolNetworkConfiguration): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    accelerated_networking_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.acceleratedNetworkingEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    dynamic_vnet_assignment_scope: {
      value: cdktn.stringToHclTerraform(struct!.dynamicVnetAssignmentScope),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    public_address_provisioning_type: {
      value: cdktn.stringToHclTerraform(struct!.publicAddressProvisioningType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    public_ips: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.publicIps),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    subnet_id: {
      value: cdktn.stringToHclTerraform(struct!.subnetId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    endpoint_configuration: {
      value: cdktn.listMapperHcl(batchPoolNetworkConfigurationEndpointConfigurationToHclTerraform, true)(struct!.endpointConfiguration),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolNetworkConfigurationEndpointConfigurationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolNetworkConfigurationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolNetworkConfiguration | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._acceleratedNetworkingEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.acceleratedNetworkingEnabled = this._acceleratedNetworkingEnabled;
    }
    if (this._dynamicVnetAssignmentScope !== undefined) {
      hasAnyValues = true;
      internalValueResult.dynamicVnetAssignmentScope = this._dynamicVnetAssignmentScope;
    }
    if (this._publicAddressProvisioningType !== undefined) {
      hasAnyValues = true;
      internalValueResult.publicAddressProvisioningType = this._publicAddressProvisioningType;
    }
    if (this._publicIps !== undefined) {
      hasAnyValues = true;
      internalValueResult.publicIps = this._publicIps;
    }
    if (this._subnetId !== undefined) {
      hasAnyValues = true;
      internalValueResult.subnetId = this._subnetId;
    }
    if (this._endpointConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointConfiguration = this._endpointConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolNetworkConfiguration | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._acceleratedNetworkingEnabled = undefined;
      this._dynamicVnetAssignmentScope = undefined;
      this._publicAddressProvisioningType = undefined;
      this._publicIps = undefined;
      this._subnetId = undefined;
      this._endpointConfiguration.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._acceleratedNetworkingEnabled = value.acceleratedNetworkingEnabled;
      this._dynamicVnetAssignmentScope = value.dynamicVnetAssignmentScope;
      this._publicAddressProvisioningType = value.publicAddressProvisioningType;
      this._publicIps = value.publicIps;
      this._subnetId = value.subnetId;
      this._endpointConfiguration.internalValue = value.endpointConfiguration;
    }
  }

  // accelerated_networking_enabled - computed: false, optional: true, required: false
  private _acceleratedNetworkingEnabled?: boolean | cdktn.IResolvable; 
  public get acceleratedNetworkingEnabled() {
    return this.getBooleanAttribute('accelerated_networking_enabled');
  }
  public set acceleratedNetworkingEnabled(value: boolean | cdktn.IResolvable) {
    this._acceleratedNetworkingEnabled = value;
  }
  public resetAcceleratedNetworkingEnabled() {
    this._acceleratedNetworkingEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get acceleratedNetworkingEnabledInput() {
    return this._acceleratedNetworkingEnabled;
  }

  // dynamic_vnet_assignment_scope - computed: false, optional: true, required: false
  private _dynamicVnetAssignmentScope?: string; 
  public get dynamicVnetAssignmentScope() {
    return this.getStringAttribute('dynamic_vnet_assignment_scope');
  }
  public set dynamicVnetAssignmentScope(value: string) {
    this._dynamicVnetAssignmentScope = value;
  }
  public resetDynamicVnetAssignmentScope() {
    this._dynamicVnetAssignmentScope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dynamicVnetAssignmentScopeInput() {
    return this._dynamicVnetAssignmentScope;
  }

  // public_address_provisioning_type - computed: false, optional: true, required: false
  private _publicAddressProvisioningType?: string; 
  public get publicAddressProvisioningType() {
    return this.getStringAttribute('public_address_provisioning_type');
  }
  public set publicAddressProvisioningType(value: string) {
    this._publicAddressProvisioningType = value;
  }
  public resetPublicAddressProvisioningType() {
    this._publicAddressProvisioningType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get publicAddressProvisioningTypeInput() {
    return this._publicAddressProvisioningType;
  }

  // public_ips - computed: false, optional: true, required: false
  private _publicIps?: string[]; 
  public get publicIps() {
    return cdktn.Fn.tolist(this.getListAttribute('public_ips'));
  }
  public set publicIps(value: string[]) {
    this._publicIps = value;
  }
  public resetPublicIps() {
    this._publicIps = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get publicIpsInput() {
    return this._publicIps;
  }

  // subnet_id - computed: false, optional: true, required: false
  private _subnetId?: string; 
  public get subnetId() {
    return this.getStringAttribute('subnet_id');
  }
  public set subnetId(value: string) {
    this._subnetId = value;
  }
  public resetSubnetId() {
    this._subnetId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subnetIdInput() {
    return this._subnetId;
  }

  // endpoint_configuration - computed: false, optional: true, required: false
  private _endpointConfiguration = new BatchPoolNetworkConfigurationEndpointConfigurationList(this, "endpoint_configuration", false);
  public get endpointConfiguration() {
    return this._endpointConfiguration;
  }
  public putEndpointConfiguration(value: BatchPoolNetworkConfigurationEndpointConfiguration[] | cdktn.IResolvable) {
    this._endpointConfiguration.internalValue = value;
  }
  public resetEndpointConfiguration() {
    this._endpointConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointConfigurationInput() {
    return this._endpointConfiguration.internalValue;
  }
}
export interface BatchPoolNodePlacement {
  /**
  * The placement policy for allocating nodes in the pool. `Regional`: All nodes in the pool will be allocated in the same region; `Zonal`: Nodes in the pool will be spread across different zones with the best effort balancing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#policy BatchPool#policy}
  */
  readonly policy?: string;
}

export function batchPoolNodePlacementToTerraform(struct?: BatchPoolNodePlacement | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    policy: cdktn.stringToTerraform(struct!.policy),
  }
}


export function batchPoolNodePlacementToHclTerraform(struct?: BatchPoolNodePlacement | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    policy: {
      value: cdktn.stringToHclTerraform(struct!.policy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolNodePlacementOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolNodePlacement | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._policy !== undefined) {
      hasAnyValues = true;
      internalValueResult.policy = this._policy;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolNodePlacement | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._policy = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._policy = value.policy;
    }
  }

  // policy - computed: false, optional: true, required: false
  private _policy?: string; 
  public get policy() {
    return this.getStringAttribute('policy');
  }
  public set policy(value: string) {
    this._policy = value;
  }
  public resetPolicy() {
    this._policy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get policyInput() {
    return this._policy;
  }
}

export class BatchPoolNodePlacementList extends cdktn.ComplexList {
  public internalValue? : BatchPoolNodePlacement[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolNodePlacementOutputReference {
    return new BatchPoolNodePlacementOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolSecurityProfile {
  /**
  * Whether to enable host encryption for the Virtual Machine or Virtual Machine Scale Set. This will enable the encryption for all the disks including Resource/Temp disk at host itself.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#host_encryption_enabled BatchPool#host_encryption_enabled}
  */
  readonly hostEncryptionEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether to enable secure boot for the Virtual Machine or Virtual Machine Scale Set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#secure_boot_enabled BatchPool#secure_boot_enabled}
  */
  readonly secureBootEnabled?: boolean | cdktn.IResolvable;
  /**
  * The security type of the Virtual Machine.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#security_type BatchPool#security_type}
  */
  readonly securityType?: string;
  /**
  * Whether to enable virtual trusted platform module (vTPM) for the Virtual Machine or Virtual Machine Scale Set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#vtpm_enabled BatchPool#vtpm_enabled}
  */
  readonly vtpmEnabled?: boolean | cdktn.IResolvable;
}

export function batchPoolSecurityProfileToTerraform(struct?: BatchPoolSecurityProfileOutputReference | BatchPoolSecurityProfile): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    host_encryption_enabled: cdktn.booleanToTerraform(struct!.hostEncryptionEnabled),
    secure_boot_enabled: cdktn.booleanToTerraform(struct!.secureBootEnabled),
    security_type: cdktn.stringToTerraform(struct!.securityType),
    vtpm_enabled: cdktn.booleanToTerraform(struct!.vtpmEnabled),
  }
}


export function batchPoolSecurityProfileToHclTerraform(struct?: BatchPoolSecurityProfileOutputReference | BatchPoolSecurityProfile): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    host_encryption_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.hostEncryptionEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    secure_boot_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.secureBootEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    security_type: {
      value: cdktn.stringToHclTerraform(struct!.securityType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    vtpm_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.vtpmEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolSecurityProfileOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolSecurityProfile | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostEncryptionEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostEncryptionEnabled = this._hostEncryptionEnabled;
    }
    if (this._secureBootEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.secureBootEnabled = this._secureBootEnabled;
    }
    if (this._securityType !== undefined) {
      hasAnyValues = true;
      internalValueResult.securityType = this._securityType;
    }
    if (this._vtpmEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.vtpmEnabled = this._vtpmEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolSecurityProfile | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._hostEncryptionEnabled = undefined;
      this._secureBootEnabled = undefined;
      this._securityType = undefined;
      this._vtpmEnabled = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._hostEncryptionEnabled = value.hostEncryptionEnabled;
      this._secureBootEnabled = value.secureBootEnabled;
      this._securityType = value.securityType;
      this._vtpmEnabled = value.vtpmEnabled;
    }
  }

  // host_encryption_enabled - computed: false, optional: true, required: false
  private _hostEncryptionEnabled?: boolean | cdktn.IResolvable; 
  public get hostEncryptionEnabled() {
    return this.getBooleanAttribute('host_encryption_enabled');
  }
  public set hostEncryptionEnabled(value: boolean | cdktn.IResolvable) {
    this._hostEncryptionEnabled = value;
  }
  public resetHostEncryptionEnabled() {
    this._hostEncryptionEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostEncryptionEnabledInput() {
    return this._hostEncryptionEnabled;
  }

  // secure_boot_enabled - computed: false, optional: true, required: false
  private _secureBootEnabled?: boolean | cdktn.IResolvable; 
  public get secureBootEnabled() {
    return this.getBooleanAttribute('secure_boot_enabled');
  }
  public set secureBootEnabled(value: boolean | cdktn.IResolvable) {
    this._secureBootEnabled = value;
  }
  public resetSecureBootEnabled() {
    this._secureBootEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secureBootEnabledInput() {
    return this._secureBootEnabled;
  }

  // security_type - computed: false, optional: true, required: false
  private _securityType?: string; 
  public get securityType() {
    return this.getStringAttribute('security_type');
  }
  public set securityType(value: string) {
    this._securityType = value;
  }
  public resetSecurityType() {
    this._securityType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityTypeInput() {
    return this._securityType;
  }

  // vtpm_enabled - computed: false, optional: true, required: false
  private _vtpmEnabled?: boolean | cdktn.IResolvable; 
  public get vtpmEnabled() {
    return this.getBooleanAttribute('vtpm_enabled');
  }
  public set vtpmEnabled(value: boolean | cdktn.IResolvable) {
    this._vtpmEnabled = value;
  }
  public resetVtpmEnabled() {
    this._vtpmEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get vtpmEnabledInput() {
    return this._vtpmEnabled;
  }
}
export interface BatchPoolStartTaskContainerRegistry {
  /**
  * The password to log into the registry server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#password BatchPool#password}
  */
  readonly password?: string;
  /**
  * The container registry URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#registry_server BatchPool#registry_server}
  */
  readonly registryServer: string;
  /**
  * The reference to the User Assigned Identity to use to access an Azure Container Registry instead of username and password.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_assigned_identity_id BatchPool#user_assigned_identity_id}
  */
  readonly userAssignedIdentityId?: string;
  /**
  * The user name to log into the registry server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_name BatchPool#user_name}
  */
  readonly userName?: string;
}

export function batchPoolStartTaskContainerRegistryToTerraform(struct?: BatchPoolStartTaskContainerRegistry | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password: cdktn.stringToTerraform(struct!.password),
    registry_server: cdktn.stringToTerraform(struct!.registryServer),
    user_assigned_identity_id: cdktn.stringToTerraform(struct!.userAssignedIdentityId),
    user_name: cdktn.stringToTerraform(struct!.userName),
  }
}


export function batchPoolStartTaskContainerRegistryToHclTerraform(struct?: BatchPoolStartTaskContainerRegistry | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    registry_server: {
      value: cdktn.stringToHclTerraform(struct!.registryServer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_assigned_identity_id: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedIdentityId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_name: {
      value: cdktn.stringToHclTerraform(struct!.userName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStartTaskContainerRegistryOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolStartTaskContainerRegistry | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._registryServer !== undefined) {
      hasAnyValues = true;
      internalValueResult.registryServer = this._registryServer;
    }
    if (this._userAssignedIdentityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedIdentityId = this._userAssignedIdentityId;
    }
    if (this._userName !== undefined) {
      hasAnyValues = true;
      internalValueResult.userName = this._userName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStartTaskContainerRegistry | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._password = undefined;
      this._registryServer = undefined;
      this._userAssignedIdentityId = undefined;
      this._userName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._password = value.password;
      this._registryServer = value.registryServer;
      this._userAssignedIdentityId = value.userAssignedIdentityId;
      this._userName = value.userName;
    }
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

  // registry_server - computed: false, optional: false, required: true
  private _registryServer?: string; 
  public get registryServer() {
    return this.getStringAttribute('registry_server');
  }
  public set registryServer(value: string) {
    this._registryServer = value;
  }
  // Temporarily expose input value. Use with caution.
  public get registryServerInput() {
    return this._registryServer;
  }

  // user_assigned_identity_id - computed: false, optional: true, required: false
  private _userAssignedIdentityId?: string; 
  public get userAssignedIdentityId() {
    return this.getStringAttribute('user_assigned_identity_id');
  }
  public set userAssignedIdentityId(value: string) {
    this._userAssignedIdentityId = value;
  }
  public resetUserAssignedIdentityId() {
    this._userAssignedIdentityId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedIdentityIdInput() {
    return this._userAssignedIdentityId;
  }

  // user_name - computed: false, optional: true, required: false
  private _userName?: string; 
  public get userName() {
    return this.getStringAttribute('user_name');
  }
  public set userName(value: string) {
    this._userName = value;
  }
  public resetUserName() {
    this._userName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userNameInput() {
    return this._userName;
  }
}

export class BatchPoolStartTaskContainerRegistryList extends cdktn.ComplexList {
  public internalValue? : BatchPoolStartTaskContainerRegistry[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolStartTaskContainerRegistryOutputReference {
    return new BatchPoolStartTaskContainerRegistryOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolStartTaskContainer {
  /**
  * The image to use to create the container in which the task will run. This is the full image reference, as would be specified to `docker pull`. If no tag is provided as part of the image name, the tag `:latest` is used as a default.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#image_name BatchPool#image_name}
  */
  readonly imageName: string;
  /**
  * Additional options to the container create command. These additional options are supplied as arguments to the "docker create" command, in addition to those controlled by the Batch Service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#run_options BatchPool#run_options}
  */
  readonly runOptions?: string;
  /**
  * A flag to indicate where the container task working directory is.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#working_directory BatchPool#working_directory}
  */
  readonly workingDirectory?: string;
  /**
  * registry block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#registry BatchPool#registry}
  */
  readonly registry?: BatchPoolStartTaskContainerRegistry[] | cdktn.IResolvable;
}

export function batchPoolStartTaskContainerToTerraform(struct?: BatchPoolStartTaskContainer | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    image_name: cdktn.stringToTerraform(struct!.imageName),
    run_options: cdktn.stringToTerraform(struct!.runOptions),
    working_directory: cdktn.stringToTerraform(struct!.workingDirectory),
    registry: cdktn.listMapper(batchPoolStartTaskContainerRegistryToTerraform, true)(struct!.registry),
  }
}


export function batchPoolStartTaskContainerToHclTerraform(struct?: BatchPoolStartTaskContainer | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    image_name: {
      value: cdktn.stringToHclTerraform(struct!.imageName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    run_options: {
      value: cdktn.stringToHclTerraform(struct!.runOptions),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    working_directory: {
      value: cdktn.stringToHclTerraform(struct!.workingDirectory),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    registry: {
      value: cdktn.listMapperHcl(batchPoolStartTaskContainerRegistryToHclTerraform, true)(struct!.registry),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolStartTaskContainerRegistryList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStartTaskContainerOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolStartTaskContainer | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._imageName !== undefined) {
      hasAnyValues = true;
      internalValueResult.imageName = this._imageName;
    }
    if (this._runOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.runOptions = this._runOptions;
    }
    if (this._workingDirectory !== undefined) {
      hasAnyValues = true;
      internalValueResult.workingDirectory = this._workingDirectory;
    }
    if (this._registry?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.registry = this._registry?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStartTaskContainer | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._imageName = undefined;
      this._runOptions = undefined;
      this._workingDirectory = undefined;
      this._registry.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._imageName = value.imageName;
      this._runOptions = value.runOptions;
      this._workingDirectory = value.workingDirectory;
      this._registry.internalValue = value.registry;
    }
  }

  // image_name - computed: false, optional: false, required: true
  private _imageName?: string; 
  public get imageName() {
    return this.getStringAttribute('image_name');
  }
  public set imageName(value: string) {
    this._imageName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get imageNameInput() {
    return this._imageName;
  }

  // run_options - computed: false, optional: true, required: false
  private _runOptions?: string; 
  public get runOptions() {
    return this.getStringAttribute('run_options');
  }
  public set runOptions(value: string) {
    this._runOptions = value;
  }
  public resetRunOptions() {
    this._runOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get runOptionsInput() {
    return this._runOptions;
  }

  // working_directory - computed: false, optional: true, required: false
  private _workingDirectory?: string; 
  public get workingDirectory() {
    return this.getStringAttribute('working_directory');
  }
  public set workingDirectory(value: string) {
    this._workingDirectory = value;
  }
  public resetWorkingDirectory() {
    this._workingDirectory = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workingDirectoryInput() {
    return this._workingDirectory;
  }

  // registry - computed: false, optional: true, required: false
  private _registry = new BatchPoolStartTaskContainerRegistryList(this, "registry", false);
  public get registry() {
    return this._registry;
  }
  public putRegistry(value: BatchPoolStartTaskContainerRegistry[] | cdktn.IResolvable) {
    this._registry.internalValue = value;
  }
  public resetRegistry() {
    this._registry.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get registryInput() {
    return this._registry.internalValue;
  }
}

export class BatchPoolStartTaskContainerList extends cdktn.ComplexList {
  public internalValue? : BatchPoolStartTaskContainer[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolStartTaskContainerOutputReference {
    return new BatchPoolStartTaskContainerOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolStartTaskResourceFile {
  /**
  * The Storage Container name in the auto Storage Account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#auto_storage_container_name BatchPool#auto_storage_container_name}
  */
  readonly autoStorageContainerName?: string;
  /**
  * The blob prefix to use when downloading blobs from an Azure Storage Container. Only the blobs whose names begin with the specified prefix will be downloaded. The property is valid only when `auto_storage_container_name` or `storage_container_url` is used. This prefix can be a partial filename or a subdirectory. If a prefix is not specified, all the files in the container will be downloaded.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#blob_prefix BatchPool#blob_prefix}
  */
  readonly blobPrefix?: string;
  /**
  * The file permission mode represented as a string in octal format (e.g. `"0644"`). This property applies only to files being downloaded to Linux compute nodes. It will be ignored if it is specified for a `resource_file` which will be downloaded to a Windows node. If this property is not specified for a Linux node, then a default value of 0770 is applied to the file.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#file_mode BatchPool#file_mode}
  */
  readonly fileMode?: string;
  /**
  * The location on the compute node to which to download the file, relative to the task's working directory. If the `http_url` property is specified, the `file_path` is required and describes the path which the file will be downloaded to, including the filename. Otherwise, if the `auto_storage_container_name` or `storage_container_url` property is specified, `file_path` is optional and is the directory to download the files to. In the case where `file_path` is used as a directory, any directory structure already associated with the input data will be retained in full and appended to the specified filePath directory. The specified relative path cannot break out of the task's working directory (for example by using `.`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#file_path BatchPool#file_path}
  */
  readonly filePath?: string;
  /**
  * The URL of the file to download. If the URL is Azure Blob Storage, it must be readable using anonymous access; that is, the Batch service does not present any credentials when downloading the blob. There are two ways to get such a URL for a blob in Azure storage: include a Shared Access Signature (SAS) granting read permissions on the blob, or set the ACL for the blob or its container to allow public access.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#http_url BatchPool#http_url}
  */
  readonly httpUrl?: string;
  /**
  * The URL of the blob container within Azure Blob Storage. This URL must be readable and listable using anonymous access; that is, the Batch service does not present any credentials when downloading the blob. There are two ways to get such a URL for a blob in Azure storage: include a Shared Access Signature (SAS) granting read and list permissions on the blob, or set the ACL for the blob or its container to allow public access.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#storage_container_url BatchPool#storage_container_url}
  */
  readonly storageContainerUrl?: string;
  /**
  * An identity reference from pool's User Assigned Managed Identity list.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_assigned_identity_id BatchPool#user_assigned_identity_id}
  */
  readonly userAssignedIdentityId?: string;
}

export function batchPoolStartTaskResourceFileToTerraform(struct?: BatchPoolStartTaskResourceFile | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auto_storage_container_name: cdktn.stringToTerraform(struct!.autoStorageContainerName),
    blob_prefix: cdktn.stringToTerraform(struct!.blobPrefix),
    file_mode: cdktn.stringToTerraform(struct!.fileMode),
    file_path: cdktn.stringToTerraform(struct!.filePath),
    http_url: cdktn.stringToTerraform(struct!.httpUrl),
    storage_container_url: cdktn.stringToTerraform(struct!.storageContainerUrl),
    user_assigned_identity_id: cdktn.stringToTerraform(struct!.userAssignedIdentityId),
  }
}


export function batchPoolStartTaskResourceFileToHclTerraform(struct?: BatchPoolStartTaskResourceFile | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auto_storage_container_name: {
      value: cdktn.stringToHclTerraform(struct!.autoStorageContainerName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    blob_prefix: {
      value: cdktn.stringToHclTerraform(struct!.blobPrefix),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    file_mode: {
      value: cdktn.stringToHclTerraform(struct!.fileMode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    file_path: {
      value: cdktn.stringToHclTerraform(struct!.filePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    http_url: {
      value: cdktn.stringToHclTerraform(struct!.httpUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    storage_container_url: {
      value: cdktn.stringToHclTerraform(struct!.storageContainerUrl),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_assigned_identity_id: {
      value: cdktn.stringToHclTerraform(struct!.userAssignedIdentityId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStartTaskResourceFileOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolStartTaskResourceFile | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._autoStorageContainerName !== undefined) {
      hasAnyValues = true;
      internalValueResult.autoStorageContainerName = this._autoStorageContainerName;
    }
    if (this._blobPrefix !== undefined) {
      hasAnyValues = true;
      internalValueResult.blobPrefix = this._blobPrefix;
    }
    if (this._fileMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.fileMode = this._fileMode;
    }
    if (this._filePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.filePath = this._filePath;
    }
    if (this._httpUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.httpUrl = this._httpUrl;
    }
    if (this._storageContainerUrl !== undefined) {
      hasAnyValues = true;
      internalValueResult.storageContainerUrl = this._storageContainerUrl;
    }
    if (this._userAssignedIdentityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedIdentityId = this._userAssignedIdentityId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStartTaskResourceFile | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._autoStorageContainerName = undefined;
      this._blobPrefix = undefined;
      this._fileMode = undefined;
      this._filePath = undefined;
      this._httpUrl = undefined;
      this._storageContainerUrl = undefined;
      this._userAssignedIdentityId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._autoStorageContainerName = value.autoStorageContainerName;
      this._blobPrefix = value.blobPrefix;
      this._fileMode = value.fileMode;
      this._filePath = value.filePath;
      this._httpUrl = value.httpUrl;
      this._storageContainerUrl = value.storageContainerUrl;
      this._userAssignedIdentityId = value.userAssignedIdentityId;
    }
  }

  // auto_storage_container_name - computed: false, optional: true, required: false
  private _autoStorageContainerName?: string; 
  public get autoStorageContainerName() {
    return this.getStringAttribute('auto_storage_container_name');
  }
  public set autoStorageContainerName(value: string) {
    this._autoStorageContainerName = value;
  }
  public resetAutoStorageContainerName() {
    this._autoStorageContainerName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoStorageContainerNameInput() {
    return this._autoStorageContainerName;
  }

  // blob_prefix - computed: false, optional: true, required: false
  private _blobPrefix?: string; 
  public get blobPrefix() {
    return this.getStringAttribute('blob_prefix');
  }
  public set blobPrefix(value: string) {
    this._blobPrefix = value;
  }
  public resetBlobPrefix() {
    this._blobPrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get blobPrefixInput() {
    return this._blobPrefix;
  }

  // file_mode - computed: false, optional: true, required: false
  private _fileMode?: string; 
  public get fileMode() {
    return this.getStringAttribute('file_mode');
  }
  public set fileMode(value: string) {
    this._fileMode = value;
  }
  public resetFileMode() {
    this._fileMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fileModeInput() {
    return this._fileMode;
  }

  // file_path - computed: false, optional: true, required: false
  private _filePath?: string; 
  public get filePath() {
    return this.getStringAttribute('file_path');
  }
  public set filePath(value: string) {
    this._filePath = value;
  }
  public resetFilePath() {
    this._filePath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filePathInput() {
    return this._filePath;
  }

  // http_url - computed: false, optional: true, required: false
  private _httpUrl?: string; 
  public get httpUrl() {
    return this.getStringAttribute('http_url');
  }
  public set httpUrl(value: string) {
    this._httpUrl = value;
  }
  public resetHttpUrl() {
    this._httpUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpUrlInput() {
    return this._httpUrl;
  }

  // storage_container_url - computed: false, optional: true, required: false
  private _storageContainerUrl?: string; 
  public get storageContainerUrl() {
    return this.getStringAttribute('storage_container_url');
  }
  public set storageContainerUrl(value: string) {
    this._storageContainerUrl = value;
  }
  public resetStorageContainerUrl() {
    this._storageContainerUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get storageContainerUrlInput() {
    return this._storageContainerUrl;
  }

  // user_assigned_identity_id - computed: false, optional: true, required: false
  private _userAssignedIdentityId?: string; 
  public get userAssignedIdentityId() {
    return this.getStringAttribute('user_assigned_identity_id');
  }
  public set userAssignedIdentityId(value: string) {
    this._userAssignedIdentityId = value;
  }
  public resetUserAssignedIdentityId() {
    this._userAssignedIdentityId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAssignedIdentityIdInput() {
    return this._userAssignedIdentityId;
  }
}

export class BatchPoolStartTaskResourceFileList extends cdktn.ComplexList {
  public internalValue? : BatchPoolStartTaskResourceFile[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolStartTaskResourceFileOutputReference {
    return new BatchPoolStartTaskResourceFileOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolStartTaskUserIdentityAutoUser {
  /**
  * The elevation level of the user identity under which the start task runs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#elevation_level BatchPool#elevation_level}
  */
  readonly elevationLevel?: string;
  /**
  * The scope of the user identity under which the start task runs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#scope BatchPool#scope}
  */
  readonly scope?: string;
}

export function batchPoolStartTaskUserIdentityAutoUserToTerraform(struct?: BatchPoolStartTaskUserIdentityAutoUserOutputReference | BatchPoolStartTaskUserIdentityAutoUser): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    elevation_level: cdktn.stringToTerraform(struct!.elevationLevel),
    scope: cdktn.stringToTerraform(struct!.scope),
  }
}


export function batchPoolStartTaskUserIdentityAutoUserToHclTerraform(struct?: BatchPoolStartTaskUserIdentityAutoUserOutputReference | BatchPoolStartTaskUserIdentityAutoUser): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    elevation_level: {
      value: cdktn.stringToHclTerraform(struct!.elevationLevel),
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
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStartTaskUserIdentityAutoUserOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolStartTaskUserIdentityAutoUser | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._elevationLevel !== undefined) {
      hasAnyValues = true;
      internalValueResult.elevationLevel = this._elevationLevel;
    }
    if (this._scope !== undefined) {
      hasAnyValues = true;
      internalValueResult.scope = this._scope;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStartTaskUserIdentityAutoUser | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._elevationLevel = undefined;
      this._scope = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._elevationLevel = value.elevationLevel;
      this._scope = value.scope;
    }
  }

  // elevation_level - computed: false, optional: true, required: false
  private _elevationLevel?: string; 
  public get elevationLevel() {
    return this.getStringAttribute('elevation_level');
  }
  public set elevationLevel(value: string) {
    this._elevationLevel = value;
  }
  public resetElevationLevel() {
    this._elevationLevel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get elevationLevelInput() {
    return this._elevationLevel;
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
}
export interface BatchPoolStartTaskUserIdentity {
  /**
  * The username to be used by the Batch pool start task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_name BatchPool#user_name}
  */
  readonly userName?: string;
  /**
  * auto_user block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#auto_user BatchPool#auto_user}
  */
  readonly autoUser?: BatchPoolStartTaskUserIdentityAutoUser;
}

export function batchPoolStartTaskUserIdentityToTerraform(struct?: BatchPoolStartTaskUserIdentityOutputReference | BatchPoolStartTaskUserIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    user_name: cdktn.stringToTerraform(struct!.userName),
    auto_user: batchPoolStartTaskUserIdentityAutoUserToTerraform(struct!.autoUser),
  }
}


export function batchPoolStartTaskUserIdentityToHclTerraform(struct?: BatchPoolStartTaskUserIdentityOutputReference | BatchPoolStartTaskUserIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    user_name: {
      value: cdktn.stringToHclTerraform(struct!.userName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auto_user: {
      value: batchPoolStartTaskUserIdentityAutoUserToHclTerraform(struct!.autoUser),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolStartTaskUserIdentityAutoUserList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStartTaskUserIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolStartTaskUserIdentity | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._userName !== undefined) {
      hasAnyValues = true;
      internalValueResult.userName = this._userName;
    }
    if (this._autoUser?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.autoUser = this._autoUser?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStartTaskUserIdentity | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._userName = undefined;
      this._autoUser.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._userName = value.userName;
      this._autoUser.internalValue = value.autoUser;
    }
  }

  // user_name - computed: false, optional: true, required: false
  private _userName?: string; 
  public get userName() {
    return this.getStringAttribute('user_name');
  }
  public set userName(value: string) {
    this._userName = value;
  }
  public resetUserName() {
    this._userName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userNameInput() {
    return this._userName;
  }

  // auto_user - computed: false, optional: true, required: false
  private _autoUser = new BatchPoolStartTaskUserIdentityAutoUserOutputReference(this, "auto_user");
  public get autoUser() {
    return this._autoUser;
  }
  public putAutoUser(value: BatchPoolStartTaskUserIdentityAutoUser) {
    this._autoUser.internalValue = value;
  }
  public resetAutoUser() {
    this._autoUser.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoUserInput() {
    return this._autoUser.internalValue;
  }
}
export interface BatchPoolStartTask {
  /**
  * The command line executed by the start task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#command_line BatchPool#command_line}
  */
  readonly commandLine: string;
  /**
  * A map of strings (key, value) that represents the environment variables to set in the start task.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#common_environment_properties BatchPool#common_environment_properties}
  */
  readonly commonEnvironmentProperties?: { [key: string]: string };
  /**
  * The number of retries. If this is set to `0`, the Batch service does not retry Tasks. If this is set to `-1`, the Batch service retries Batch Tasks without limit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#task_retry_maximum BatchPool#task_retry_maximum}
  */
  readonly taskRetryMaximum?: number;
  /**
  * A flag that indicates if the Batch pool should wait for the start task to be completed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#wait_for_success BatchPool#wait_for_success}
  */
  readonly waitForSuccess?: boolean | cdktn.IResolvable;
  /**
  * container block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#container BatchPool#container}
  */
  readonly container?: BatchPoolStartTaskContainer[] | cdktn.IResolvable;
  /**
  * resource_file block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#resource_file BatchPool#resource_file}
  */
  readonly resourceFile?: BatchPoolStartTaskResourceFile[] | cdktn.IResolvable;
  /**
  * user_identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#user_identity BatchPool#user_identity}
  */
  readonly userIdentity: BatchPoolStartTaskUserIdentity;
}

export function batchPoolStartTaskToTerraform(struct?: BatchPoolStartTaskOutputReference | BatchPoolStartTask): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    command_line: cdktn.stringToTerraform(struct!.commandLine),
    common_environment_properties: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.commonEnvironmentProperties),
    task_retry_maximum: cdktn.numberToTerraform(struct!.taskRetryMaximum),
    wait_for_success: cdktn.booleanToTerraform(struct!.waitForSuccess),
    container: cdktn.listMapper(batchPoolStartTaskContainerToTerraform, true)(struct!.container),
    resource_file: cdktn.listMapper(batchPoolStartTaskResourceFileToTerraform, true)(struct!.resourceFile),
    user_identity: batchPoolStartTaskUserIdentityToTerraform(struct!.userIdentity),
  }
}


export function batchPoolStartTaskToHclTerraform(struct?: BatchPoolStartTaskOutputReference | BatchPoolStartTask): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    command_line: {
      value: cdktn.stringToHclTerraform(struct!.commandLine),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    common_environment_properties: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.commonEnvironmentProperties),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    task_retry_maximum: {
      value: cdktn.numberToHclTerraform(struct!.taskRetryMaximum),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    wait_for_success: {
      value: cdktn.booleanToHclTerraform(struct!.waitForSuccess),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    container: {
      value: cdktn.listMapperHcl(batchPoolStartTaskContainerToHclTerraform, true)(struct!.container),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolStartTaskContainerList",
    },
    resource_file: {
      value: cdktn.listMapperHcl(batchPoolStartTaskResourceFileToHclTerraform, true)(struct!.resourceFile),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolStartTaskResourceFileList",
    },
    user_identity: {
      value: batchPoolStartTaskUserIdentityToHclTerraform(struct!.userIdentity),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolStartTaskUserIdentityList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStartTaskOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolStartTask | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._commandLine !== undefined) {
      hasAnyValues = true;
      internalValueResult.commandLine = this._commandLine;
    }
    if (this._commonEnvironmentProperties !== undefined) {
      hasAnyValues = true;
      internalValueResult.commonEnvironmentProperties = this._commonEnvironmentProperties;
    }
    if (this._taskRetryMaximum !== undefined) {
      hasAnyValues = true;
      internalValueResult.taskRetryMaximum = this._taskRetryMaximum;
    }
    if (this._waitForSuccess !== undefined) {
      hasAnyValues = true;
      internalValueResult.waitForSuccess = this._waitForSuccess;
    }
    if (this._container?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.container = this._container?.internalValue;
    }
    if (this._resourceFile?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.resourceFile = this._resourceFile?.internalValue;
    }
    if (this._userIdentity?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.userIdentity = this._userIdentity?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStartTask | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._commandLine = undefined;
      this._commonEnvironmentProperties = undefined;
      this._taskRetryMaximum = undefined;
      this._waitForSuccess = undefined;
      this._container.internalValue = undefined;
      this._resourceFile.internalValue = undefined;
      this._userIdentity.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._commandLine = value.commandLine;
      this._commonEnvironmentProperties = value.commonEnvironmentProperties;
      this._taskRetryMaximum = value.taskRetryMaximum;
      this._waitForSuccess = value.waitForSuccess;
      this._container.internalValue = value.container;
      this._resourceFile.internalValue = value.resourceFile;
      this._userIdentity.internalValue = value.userIdentity;
    }
  }

  // command_line - computed: false, optional: false, required: true
  private _commandLine?: string; 
  public get commandLine() {
    return this.getStringAttribute('command_line');
  }
  public set commandLine(value: string) {
    this._commandLine = value;
  }
  // Temporarily expose input value. Use with caution.
  public get commandLineInput() {
    return this._commandLine;
  }

  // common_environment_properties - computed: false, optional: true, required: false
  private _commonEnvironmentProperties?: { [key: string]: string }; 
  public get commonEnvironmentProperties() {
    return this.getStringMapAttribute('common_environment_properties');
  }
  public set commonEnvironmentProperties(value: { [key: string]: string }) {
    this._commonEnvironmentProperties = value;
  }
  public resetCommonEnvironmentProperties() {
    this._commonEnvironmentProperties = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get commonEnvironmentPropertiesInput() {
    return this._commonEnvironmentProperties;
  }

  // task_retry_maximum - computed: false, optional: true, required: false
  private _taskRetryMaximum?: number; 
  public get taskRetryMaximum() {
    return this.getNumberAttribute('task_retry_maximum');
  }
  public set taskRetryMaximum(value: number) {
    this._taskRetryMaximum = value;
  }
  public resetTaskRetryMaximum() {
    this._taskRetryMaximum = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get taskRetryMaximumInput() {
    return this._taskRetryMaximum;
  }

  // wait_for_success - computed: false, optional: true, required: false
  private _waitForSuccess?: boolean | cdktn.IResolvable; 
  public get waitForSuccess() {
    return this.getBooleanAttribute('wait_for_success');
  }
  public set waitForSuccess(value: boolean | cdktn.IResolvable) {
    this._waitForSuccess = value;
  }
  public resetWaitForSuccess() {
    this._waitForSuccess = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get waitForSuccessInput() {
    return this._waitForSuccess;
  }

  // container - computed: false, optional: true, required: false
  private _container = new BatchPoolStartTaskContainerList(this, "container", false);
  public get container() {
    return this._container;
  }
  public putContainer(value: BatchPoolStartTaskContainer[] | cdktn.IResolvable) {
    this._container.internalValue = value;
  }
  public resetContainer() {
    this._container.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get containerInput() {
    return this._container.internalValue;
  }

  // resource_file - computed: false, optional: true, required: false
  private _resourceFile = new BatchPoolStartTaskResourceFileList(this, "resource_file", false);
  public get resourceFile() {
    return this._resourceFile;
  }
  public putResourceFile(value: BatchPoolStartTaskResourceFile[] | cdktn.IResolvable) {
    this._resourceFile.internalValue = value;
  }
  public resetResourceFile() {
    this._resourceFile.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get resourceFileInput() {
    return this._resourceFile.internalValue;
  }

  // user_identity - computed: false, optional: false, required: true
  private _userIdentity = new BatchPoolStartTaskUserIdentityOutputReference(this, "user_identity");
  public get userIdentity() {
    return this._userIdentity;
  }
  public putUserIdentity(value: BatchPoolStartTaskUserIdentity) {
    this._userIdentity.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get userIdentityInput() {
    return this._userIdentity.internalValue;
  }
}
export interface BatchPoolStorageImageReference {
  /**
  * The ID of the Custom Image which the Virtual Machines should be created from. See [official documentation](https://learn.microsoft.com/azure/batch/batch-custom-images) for more details.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#id BatchPool#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The offer of the image used to create the Virtual Machines.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#offer BatchPool#offer}
  */
  readonly offer?: string;
  /**
  * The publisher of the image used to create the Virtual Machines.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#publisher BatchPool#publisher}
  */
  readonly publisher?: string;
  /**
  * The SKU of the image used to create the Virtual Machines.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#sku BatchPool#sku}
  */
  readonly sku?: string;
  /**
  * The version of the image used to create the Virtual Machines.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#version BatchPool#version}
  */
  readonly version?: string;
}

export function batchPoolStorageImageReferenceToTerraform(struct?: BatchPoolStorageImageReferenceOutputReference | BatchPoolStorageImageReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.stringToTerraform(struct!.id),
    offer: cdktn.stringToTerraform(struct!.offer),
    publisher: cdktn.stringToTerraform(struct!.publisher),
    sku: cdktn.stringToTerraform(struct!.sku),
    version: cdktn.stringToTerraform(struct!.version),
  }
}


export function batchPoolStorageImageReferenceToHclTerraform(struct?: BatchPoolStorageImageReferenceOutputReference | BatchPoolStorageImageReference): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    offer: {
      value: cdktn.stringToHclTerraform(struct!.offer),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    publisher: {
      value: cdktn.stringToHclTerraform(struct!.publisher),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    sku: {
      value: cdktn.stringToHclTerraform(struct!.sku),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    version: {
      value: cdktn.stringToHclTerraform(struct!.version),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolStorageImageReferenceOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BatchPoolStorageImageReference | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._offer !== undefined) {
      hasAnyValues = true;
      internalValueResult.offer = this._offer;
    }
    if (this._publisher !== undefined) {
      hasAnyValues = true;
      internalValueResult.publisher = this._publisher;
    }
    if (this._sku !== undefined) {
      hasAnyValues = true;
      internalValueResult.sku = this._sku;
    }
    if (this._version !== undefined) {
      hasAnyValues = true;
      internalValueResult.version = this._version;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolStorageImageReference | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._id = undefined;
      this._offer = undefined;
      this._publisher = undefined;
      this._sku = undefined;
      this._version = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._id = value.id;
      this._offer = value.offer;
      this._publisher = value.publisher;
      this._sku = value.sku;
      this._version = value.version;
    }
  }

  // id - computed: false, optional: true, required: false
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

  // offer - computed: false, optional: true, required: false
  private _offer?: string; 
  public get offer() {
    return this.getStringAttribute('offer');
  }
  public set offer(value: string) {
    this._offer = value;
  }
  public resetOffer() {
    this._offer = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get offerInput() {
    return this._offer;
  }

  // publisher - computed: false, optional: true, required: false
  private _publisher?: string; 
  public get publisher() {
    return this.getStringAttribute('publisher');
  }
  public set publisher(value: string) {
    this._publisher = value;
  }
  public resetPublisher() {
    this._publisher = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get publisherInput() {
    return this._publisher;
  }

  // sku - computed: false, optional: true, required: false
  private _sku?: string; 
  public get sku() {
    return this.getStringAttribute('sku');
  }
  public set sku(value: string) {
    this._sku = value;
  }
  public resetSku() {
    this._sku = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get skuInput() {
    return this._sku;
  }

  // version - computed: false, optional: true, required: false
  private _version?: string; 
  public get version() {
    return this.getStringAttribute('version');
  }
  public set version(value: string) {
    this._version = value;
  }
  public resetVersion() {
    this._version = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get versionInput() {
    return this._version;
  }
}
export interface BatchPoolTaskSchedulingPolicy {
  /**
  * `Pack` means as many tasks as possible (taskSlotsPerNode) should be assigned to each node in the pool before any tasks are assigned to the next node in the pool. `Spread` means that tasks should be assigned evenly across all nodes in the pool.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#node_fill_type BatchPool#node_fill_type}
  */
  readonly nodeFillType?: string;
}

export function batchPoolTaskSchedulingPolicyToTerraform(struct?: BatchPoolTaskSchedulingPolicy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    node_fill_type: cdktn.stringToTerraform(struct!.nodeFillType),
  }
}


export function batchPoolTaskSchedulingPolicyToHclTerraform(struct?: BatchPoolTaskSchedulingPolicy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    node_fill_type: {
      value: cdktn.stringToHclTerraform(struct!.nodeFillType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolTaskSchedulingPolicyOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolTaskSchedulingPolicy | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._nodeFillType !== undefined) {
      hasAnyValues = true;
      internalValueResult.nodeFillType = this._nodeFillType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolTaskSchedulingPolicy | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._nodeFillType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._nodeFillType = value.nodeFillType;
    }
  }

  // node_fill_type - computed: true, optional: true, required: false
  private _nodeFillType?: string; 
  public get nodeFillType() {
    return this.getStringAttribute('node_fill_type');
  }
  public set nodeFillType(value: string) {
    this._nodeFillType = value;
  }
  public resetNodeFillType() {
    this._nodeFillType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeFillTypeInput() {
    return this._nodeFillType;
  }
}

export class BatchPoolTaskSchedulingPolicyList extends cdktn.ComplexList {
  public internalValue? : BatchPoolTaskSchedulingPolicy[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolTaskSchedulingPolicyOutputReference {
    return new BatchPoolTaskSchedulingPolicyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#create BatchPool#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#delete BatchPool#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#read BatchPool#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#update BatchPool#update}
  */
  readonly update?: string;
}

export function batchPoolTimeoutsToTerraform(struct?: BatchPoolTimeouts | cdktn.IResolvable): any {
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


export function batchPoolTimeoutsToHclTerraform(struct?: BatchPoolTimeouts | cdktn.IResolvable): any {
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

export class BatchPoolTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): BatchPoolTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: BatchPoolTimeouts | cdktn.IResolvable | undefined) {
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
export interface BatchPoolUserAccountsLinuxUserConfiguration {
  /**
  * The user ID of the user account. The `uid` and `gid` properties must be specified together or not at all. If not specified the underlying operating system picks the uid.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#gid BatchPool#gid}
  */
  readonly gid?: number;
  /**
  * The SSH private key for the user account. The private key must not be password protected. The private key is used to automatically configure asymmetric-key based authentication for SSH between nodes in a Linux pool when the pool's enableInterNodeCommunication property is true (it is ignored if enableInterNodeCommunication is false). It does this by placing the key pair into the user's .ssh directory. If not specified, password-less SSH is not configured between nodes (no modification of the user's .ssh directory is done).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#ssh_private_key BatchPool#ssh_private_key}
  */
  readonly sshPrivateKey?: string;
  /**
  * The group ID for the user account. The `uid` and `gid` properties must be specified together or not at all. If not specified the underlying operating system picks the gid.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#uid BatchPool#uid}
  */
  readonly uid?: number;
}

export function batchPoolUserAccountsLinuxUserConfigurationToTerraform(struct?: BatchPoolUserAccountsLinuxUserConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    gid: cdktn.numberToTerraform(struct!.gid),
    ssh_private_key: cdktn.stringToTerraform(struct!.sshPrivateKey),
    uid: cdktn.numberToTerraform(struct!.uid),
  }
}


export function batchPoolUserAccountsLinuxUserConfigurationToHclTerraform(struct?: BatchPoolUserAccountsLinuxUserConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    gid: {
      value: cdktn.numberToHclTerraform(struct!.gid),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    ssh_private_key: {
      value: cdktn.stringToHclTerraform(struct!.sshPrivateKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    uid: {
      value: cdktn.numberToHclTerraform(struct!.uid),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolUserAccountsLinuxUserConfigurationOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolUserAccountsLinuxUserConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._gid !== undefined) {
      hasAnyValues = true;
      internalValueResult.gid = this._gid;
    }
    if (this._sshPrivateKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.sshPrivateKey = this._sshPrivateKey;
    }
    if (this._uid !== undefined) {
      hasAnyValues = true;
      internalValueResult.uid = this._uid;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolUserAccountsLinuxUserConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._gid = undefined;
      this._sshPrivateKey = undefined;
      this._uid = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._gid = value.gid;
      this._sshPrivateKey = value.sshPrivateKey;
      this._uid = value.uid;
    }
  }

  // gid - computed: false, optional: true, required: false
  private _gid?: number; 
  public get gid() {
    return this.getNumberAttribute('gid');
  }
  public set gid(value: number) {
    this._gid = value;
  }
  public resetGid() {
    this._gid = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get gidInput() {
    return this._gid;
  }

  // ssh_private_key - computed: false, optional: true, required: false
  private _sshPrivateKey?: string; 
  public get sshPrivateKey() {
    return this.getStringAttribute('ssh_private_key');
  }
  public set sshPrivateKey(value: string) {
    this._sshPrivateKey = value;
  }
  public resetSshPrivateKey() {
    this._sshPrivateKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sshPrivateKeyInput() {
    return this._sshPrivateKey;
  }

  // uid - computed: false, optional: true, required: false
  private _uid?: number; 
  public get uid() {
    return this.getNumberAttribute('uid');
  }
  public set uid(value: number) {
    this._uid = value;
  }
  public resetUid() {
    this._uid = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get uidInput() {
    return this._uid;
  }
}

export class BatchPoolUserAccountsLinuxUserConfigurationList extends cdktn.ComplexList {
  public internalValue? : BatchPoolUserAccountsLinuxUserConfiguration[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolUserAccountsLinuxUserConfigurationOutputReference {
    return new BatchPoolUserAccountsLinuxUserConfigurationOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolUserAccountsWindowsUserConfiguration {
  /**
  * The login mode for the user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#login_mode BatchPool#login_mode}
  */
  readonly loginMode: string;
}

export function batchPoolUserAccountsWindowsUserConfigurationToTerraform(struct?: BatchPoolUserAccountsWindowsUserConfiguration | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    login_mode: cdktn.stringToTerraform(struct!.loginMode),
  }
}


export function batchPoolUserAccountsWindowsUserConfigurationToHclTerraform(struct?: BatchPoolUserAccountsWindowsUserConfiguration | cdktn.IResolvable): any {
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

export class BatchPoolUserAccountsWindowsUserConfigurationOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolUserAccountsWindowsUserConfiguration | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._loginMode !== undefined) {
      hasAnyValues = true;
      internalValueResult.loginMode = this._loginMode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolUserAccountsWindowsUserConfiguration | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._loginMode = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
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

export class BatchPoolUserAccountsWindowsUserConfigurationList extends cdktn.ComplexList {
  public internalValue? : BatchPoolUserAccountsWindowsUserConfiguration[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolUserAccountsWindowsUserConfigurationOutputReference {
    return new BatchPoolUserAccountsWindowsUserConfigurationOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolUserAccounts {
  /**
  * The elevation level of the user account. `NonAdmin` - The auto user is a standard user without elevated access. `Admin` - The auto user is a user with elevated access and operates with full Administrator permissions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#elevation_level BatchPool#elevation_level}
  */
  readonly elevationLevel: string;
  /**
  * The name of the user account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#name BatchPool#name}
  */
  readonly name: string;
  /**
  * The password for the user account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#password BatchPool#password}
  */
  readonly password: string;
  /**
  * linux_user_configuration block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#linux_user_configuration BatchPool#linux_user_configuration}
  */
  readonly linuxUserConfiguration?: BatchPoolUserAccountsLinuxUserConfiguration[] | cdktn.IResolvable;
  /**
  * windows_user_configuration block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#windows_user_configuration BatchPool#windows_user_configuration}
  */
  readonly windowsUserConfiguration?: BatchPoolUserAccountsWindowsUserConfiguration[] | cdktn.IResolvable;
}

export function batchPoolUserAccountsToTerraform(struct?: BatchPoolUserAccounts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    elevation_level: cdktn.stringToTerraform(struct!.elevationLevel),
    name: cdktn.stringToTerraform(struct!.name),
    password: cdktn.stringToTerraform(struct!.password),
    linux_user_configuration: cdktn.listMapper(batchPoolUserAccountsLinuxUserConfigurationToTerraform, true)(struct!.linuxUserConfiguration),
    windows_user_configuration: cdktn.listMapper(batchPoolUserAccountsWindowsUserConfigurationToTerraform, true)(struct!.windowsUserConfiguration),
  }
}


export function batchPoolUserAccountsToHclTerraform(struct?: BatchPoolUserAccounts | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    elevation_level: {
      value: cdktn.stringToHclTerraform(struct!.elevationLevel),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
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
    linux_user_configuration: {
      value: cdktn.listMapperHcl(batchPoolUserAccountsLinuxUserConfigurationToHclTerraform, true)(struct!.linuxUserConfiguration),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolUserAccountsLinuxUserConfigurationList",
    },
    windows_user_configuration: {
      value: cdktn.listMapperHcl(batchPoolUserAccountsWindowsUserConfigurationToHclTerraform, true)(struct!.windowsUserConfiguration),
      isBlock: true,
      type: "list",
      storageClassType: "BatchPoolUserAccountsWindowsUserConfigurationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolUserAccountsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolUserAccounts | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._elevationLevel !== undefined) {
      hasAnyValues = true;
      internalValueResult.elevationLevel = this._elevationLevel;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._linuxUserConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.linuxUserConfiguration = this._linuxUserConfiguration?.internalValue;
    }
    if (this._windowsUserConfiguration?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.windowsUserConfiguration = this._windowsUserConfiguration?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolUserAccounts | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._elevationLevel = undefined;
      this._name = undefined;
      this._password = undefined;
      this._linuxUserConfiguration.internalValue = undefined;
      this._windowsUserConfiguration.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._elevationLevel = value.elevationLevel;
      this._name = value.name;
      this._password = value.password;
      this._linuxUserConfiguration.internalValue = value.linuxUserConfiguration;
      this._windowsUserConfiguration.internalValue = value.windowsUserConfiguration;
    }
  }

  // elevation_level - computed: false, optional: false, required: true
  private _elevationLevel?: string; 
  public get elevationLevel() {
    return this.getStringAttribute('elevation_level');
  }
  public set elevationLevel(value: string) {
    this._elevationLevel = value;
  }
  // Temporarily expose input value. Use with caution.
  public get elevationLevelInput() {
    return this._elevationLevel;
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

  // password - computed: false, optional: false, required: true
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // linux_user_configuration - computed: false, optional: true, required: false
  private _linuxUserConfiguration = new BatchPoolUserAccountsLinuxUserConfigurationList(this, "linux_user_configuration", false);
  public get linuxUserConfiguration() {
    return this._linuxUserConfiguration;
  }
  public putLinuxUserConfiguration(value: BatchPoolUserAccountsLinuxUserConfiguration[] | cdktn.IResolvable) {
    this._linuxUserConfiguration.internalValue = value;
  }
  public resetLinuxUserConfiguration() {
    this._linuxUserConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get linuxUserConfigurationInput() {
    return this._linuxUserConfiguration.internalValue;
  }

  // windows_user_configuration - computed: false, optional: true, required: false
  private _windowsUserConfiguration = new BatchPoolUserAccountsWindowsUserConfigurationList(this, "windows_user_configuration", false);
  public get windowsUserConfiguration() {
    return this._windowsUserConfiguration;
  }
  public putWindowsUserConfiguration(value: BatchPoolUserAccountsWindowsUserConfiguration[] | cdktn.IResolvable) {
    this._windowsUserConfiguration.internalValue = value;
  }
  public resetWindowsUserConfiguration() {
    this._windowsUserConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get windowsUserConfigurationInput() {
    return this._windowsUserConfiguration.internalValue;
  }
}

export class BatchPoolUserAccountsList extends cdktn.ComplexList {
  public internalValue? : BatchPoolUserAccounts[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolUserAccountsOutputReference {
    return new BatchPoolUserAccountsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BatchPoolWindows {
  /**
  * Whether automatic updates are enabled on the Virtual Machine.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#enable_automatic_updates BatchPool#enable_automatic_updates}
  */
  readonly enableAutomaticUpdates?: boolean | cdktn.IResolvable;
}

export function batchPoolWindowsToTerraform(struct?: BatchPoolWindows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enable_automatic_updates: cdktn.booleanToTerraform(struct!.enableAutomaticUpdates),
  }
}


export function batchPoolWindowsToHclTerraform(struct?: BatchPoolWindows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enable_automatic_updates: {
      value: cdktn.booleanToHclTerraform(struct!.enableAutomaticUpdates),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BatchPoolWindowsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): BatchPoolWindows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enableAutomaticUpdates !== undefined) {
      hasAnyValues = true;
      internalValueResult.enableAutomaticUpdates = this._enableAutomaticUpdates;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BatchPoolWindows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enableAutomaticUpdates = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enableAutomaticUpdates = value.enableAutomaticUpdates;
    }
  }

  // enable_automatic_updates - computed: false, optional: true, required: false
  private _enableAutomaticUpdates?: boolean | cdktn.IResolvable; 
  public get enableAutomaticUpdates() {
    return this.getBooleanAttribute('enable_automatic_updates');
  }
  public set enableAutomaticUpdates(value: boolean | cdktn.IResolvable) {
    this._enableAutomaticUpdates = value;
  }
  public resetEnableAutomaticUpdates() {
    this._enableAutomaticUpdates = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enableAutomaticUpdatesInput() {
    return this._enableAutomaticUpdates;
  }
}

export class BatchPoolWindowsList extends cdktn.ComplexList {
  public internalValue? : BatchPoolWindows[] | cdktn.IResolvable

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
  public get(index: number): BatchPoolWindowsOutputReference {
    return new BatchPoolWindowsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool azurerm_batch_pool}
*/
export class BatchPool extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_batch_pool";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a BatchPool resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the BatchPool to import
  * @param importFromId The id of the existing BatchPool that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the BatchPool to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_batch_pool", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/batch_pool azurerm_batch_pool} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options BatchPoolConfig
  */
  public constructor(scope: Construct, id: string, config: BatchPoolConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_batch_pool',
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
    this._accountName = config.accountName;
    this._displayName = config.displayName;
    this._id = config.id;
    this._interNodeCommunication = config.interNodeCommunication;
    this._licenseType = config.licenseType;
    this._maxTasksPerNode = config.maxTasksPerNode;
    this._metadata = config.metadata;
    this._name = config.name;
    this._nodeAgentSkuId = config.nodeAgentSkuId;
    this._osDiskPlacement = config.osDiskPlacement;
    this._resourceGroupName = config.resourceGroupName;
    this._stopPendingResizeOperation = config.stopPendingResizeOperation;
    this._targetNodeCommunicationMode = config.targetNodeCommunicationMode;
    this._vmSize = config.vmSize;
    this._autoScale.internalValue = config.autoScale;
    this._containerConfiguration.internalValue = config.containerConfiguration;
    this._dataDisks.internalValue = config.dataDisks;
    this._diskEncryption.internalValue = config.diskEncryption;
    this._extensions.internalValue = config.extensions;
    this._fixedScale.internalValue = config.fixedScale;
    this._identity.internalValue = config.identity;
    this._mount.internalValue = config.mount;
    this._networkConfiguration.internalValue = config.networkConfiguration;
    this._nodePlacement.internalValue = config.nodePlacement;
    this._securityProfile.internalValue = config.securityProfile;
    this._startTask.internalValue = config.startTask;
    this._storageImageReference.internalValue = config.storageImageReference;
    this._taskSchedulingPolicy.internalValue = config.taskSchedulingPolicy;
    this._timeouts.internalValue = config.timeouts;
    this._userAccounts.internalValue = config.userAccounts;
    this._windows.internalValue = config.windows;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // account_name - computed: false, optional: false, required: true
  private _accountName?: string; 
  public get accountName() {
    return this.getStringAttribute('account_name');
  }
  public set accountName(value: string) {
    this._accountName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accountNameInput() {
    return this._accountName;
  }

  // display_name - computed: false, optional: true, required: false
  private _displayName?: string; 
  public get displayName() {
    return this.getStringAttribute('display_name');
  }
  public set displayName(value: string) {
    this._displayName = value;
  }
  public resetDisplayName() {
    this._displayName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get displayNameInput() {
    return this._displayName;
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

  // inter_node_communication - computed: false, optional: true, required: false
  private _interNodeCommunication?: string; 
  public get interNodeCommunication() {
    return this.getStringAttribute('inter_node_communication');
  }
  public set interNodeCommunication(value: string) {
    this._interNodeCommunication = value;
  }
  public resetInterNodeCommunication() {
    this._interNodeCommunication = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get interNodeCommunicationInput() {
    return this._interNodeCommunication;
  }

  // license_type - computed: false, optional: true, required: false
  private _licenseType?: string; 
  public get licenseType() {
    return this.getStringAttribute('license_type');
  }
  public set licenseType(value: string) {
    this._licenseType = value;
  }
  public resetLicenseType() {
    this._licenseType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get licenseTypeInput() {
    return this._licenseType;
  }

  // max_tasks_per_node - computed: false, optional: true, required: false
  private _maxTasksPerNode?: number; 
  public get maxTasksPerNode() {
    return this.getNumberAttribute('max_tasks_per_node');
  }
  public set maxTasksPerNode(value: number) {
    this._maxTasksPerNode = value;
  }
  public resetMaxTasksPerNode() {
    this._maxTasksPerNode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxTasksPerNodeInput() {
    return this._maxTasksPerNode;
  }

  // metadata - computed: false, optional: true, required: false
  private _metadata?: { [key: string]: string }; 
  public get metadata() {
    return this.getStringMapAttribute('metadata');
  }
  public set metadata(value: { [key: string]: string }) {
    this._metadata = value;
  }
  public resetMetadata() {
    this._metadata = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metadataInput() {
    return this._metadata;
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

  // node_agent_sku_id - computed: false, optional: false, required: true
  private _nodeAgentSkuId?: string; 
  public get nodeAgentSkuId() {
    return this.getStringAttribute('node_agent_sku_id');
  }
  public set nodeAgentSkuId(value: string) {
    this._nodeAgentSkuId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nodeAgentSkuIdInput() {
    return this._nodeAgentSkuId;
  }

  // os_disk_placement - computed: false, optional: true, required: false
  private _osDiskPlacement?: string; 
  public get osDiskPlacement() {
    return this.getStringAttribute('os_disk_placement');
  }
  public set osDiskPlacement(value: string) {
    this._osDiskPlacement = value;
  }
  public resetOsDiskPlacement() {
    this._osDiskPlacement = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get osDiskPlacementInput() {
    return this._osDiskPlacement;
  }

  // resource_group_name - computed: false, optional: false, required: true
  private _resourceGroupName?: string; 
  public get resourceGroupName() {
    return this.getStringAttribute('resource_group_name');
  }
  public set resourceGroupName(value: string) {
    this._resourceGroupName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get resourceGroupNameInput() {
    return this._resourceGroupName;
  }

  // stop_pending_resize_operation - computed: false, optional: true, required: false
  private _stopPendingResizeOperation?: boolean | cdktn.IResolvable; 
  public get stopPendingResizeOperation() {
    return this.getBooleanAttribute('stop_pending_resize_operation');
  }
  public set stopPendingResizeOperation(value: boolean | cdktn.IResolvable) {
    this._stopPendingResizeOperation = value;
  }
  public resetStopPendingResizeOperation() {
    this._stopPendingResizeOperation = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stopPendingResizeOperationInput() {
    return this._stopPendingResizeOperation;
  }

  // target_node_communication_mode - computed: false, optional: true, required: false
  private _targetNodeCommunicationMode?: string; 
  public get targetNodeCommunicationMode() {
    return this.getStringAttribute('target_node_communication_mode');
  }
  public set targetNodeCommunicationMode(value: string) {
    this._targetNodeCommunicationMode = value;
  }
  public resetTargetNodeCommunicationMode() {
    this._targetNodeCommunicationMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetNodeCommunicationModeInput() {
    return this._targetNodeCommunicationMode;
  }

  // vm_size - computed: false, optional: false, required: true
  private _vmSize?: string; 
  public get vmSize() {
    return this.getStringAttribute('vm_size');
  }
  public set vmSize(value: string) {
    this._vmSize = value;
  }
  // Temporarily expose input value. Use with caution.
  public get vmSizeInput() {
    return this._vmSize;
  }

  // auto_scale - computed: false, optional: true, required: false
  private _autoScale = new BatchPoolAutoScaleOutputReference(this, "auto_scale");
  public get autoScale() {
    return this._autoScale;
  }
  public putAutoScale(value: BatchPoolAutoScale) {
    this._autoScale.internalValue = value;
  }
  public resetAutoScale() {
    this._autoScale.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoScaleInput() {
    return this._autoScale.internalValue;
  }

  // container_configuration - computed: false, optional: true, required: false
  private _containerConfiguration = new BatchPoolContainerConfigurationOutputReference(this, "container_configuration");
  public get containerConfiguration() {
    return this._containerConfiguration;
  }
  public putContainerConfiguration(value: BatchPoolContainerConfiguration) {
    this._containerConfiguration.internalValue = value;
  }
  public resetContainerConfiguration() {
    this._containerConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get containerConfigurationInput() {
    return this._containerConfiguration.internalValue;
  }

  // data_disks - computed: false, optional: true, required: false
  private _dataDisks = new BatchPoolDataDisksList(this, "data_disks", false);
  public get dataDisks() {
    return this._dataDisks;
  }
  public putDataDisks(value: BatchPoolDataDisks[] | cdktn.IResolvable) {
    this._dataDisks.internalValue = value;
  }
  public resetDataDisks() {
    this._dataDisks.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataDisksInput() {
    return this._dataDisks.internalValue;
  }

  // disk_encryption - computed: false, optional: true, required: false
  private _diskEncryption = new BatchPoolDiskEncryptionList(this, "disk_encryption", false);
  public get diskEncryption() {
    return this._diskEncryption;
  }
  public putDiskEncryption(value: BatchPoolDiskEncryption[] | cdktn.IResolvable) {
    this._diskEncryption.internalValue = value;
  }
  public resetDiskEncryption() {
    this._diskEncryption.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get diskEncryptionInput() {
    return this._diskEncryption.internalValue;
  }

  // extensions - computed: false, optional: true, required: false
  private _extensions = new BatchPoolExtensionsList(this, "extensions", false);
  public get extensions() {
    return this._extensions;
  }
  public putExtensions(value: BatchPoolExtensions[] | cdktn.IResolvable) {
    this._extensions.internalValue = value;
  }
  public resetExtensions() {
    this._extensions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get extensionsInput() {
    return this._extensions.internalValue;
  }

  // fixed_scale - computed: false, optional: true, required: false
  private _fixedScale = new BatchPoolFixedScaleOutputReference(this, "fixed_scale");
  public get fixedScale() {
    return this._fixedScale;
  }
  public putFixedScale(value: BatchPoolFixedScale) {
    this._fixedScale.internalValue = value;
  }
  public resetFixedScale() {
    this._fixedScale.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fixedScaleInput() {
    return this._fixedScale.internalValue;
  }

  // identity - computed: false, optional: true, required: false
  private _identity = new BatchPoolIdentityOutputReference(this, "identity");
  public get identity() {
    return this._identity;
  }
  public putIdentity(value: BatchPoolIdentity) {
    this._identity.internalValue = value;
  }
  public resetIdentity() {
    this._identity.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityInput() {
    return this._identity.internalValue;
  }

  // mount - computed: false, optional: true, required: false
  private _mount = new BatchPoolMountList(this, "mount", false);
  public get mount() {
    return this._mount;
  }
  public putMount(value: BatchPoolMount[] | cdktn.IResolvable) {
    this._mount.internalValue = value;
  }
  public resetMount() {
    this._mount.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mountInput() {
    return this._mount.internalValue;
  }

  // network_configuration - computed: false, optional: true, required: false
  private _networkConfiguration = new BatchPoolNetworkConfigurationOutputReference(this, "network_configuration");
  public get networkConfiguration() {
    return this._networkConfiguration;
  }
  public putNetworkConfiguration(value: BatchPoolNetworkConfiguration) {
    this._networkConfiguration.internalValue = value;
  }
  public resetNetworkConfiguration() {
    this._networkConfiguration.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get networkConfigurationInput() {
    return this._networkConfiguration.internalValue;
  }

  // node_placement - computed: false, optional: true, required: false
  private _nodePlacement = new BatchPoolNodePlacementList(this, "node_placement", false);
  public get nodePlacement() {
    return this._nodePlacement;
  }
  public putNodePlacement(value: BatchPoolNodePlacement[] | cdktn.IResolvable) {
    this._nodePlacement.internalValue = value;
  }
  public resetNodePlacement() {
    this._nodePlacement.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nodePlacementInput() {
    return this._nodePlacement.internalValue;
  }

  // security_profile - computed: false, optional: true, required: false
  private _securityProfile = new BatchPoolSecurityProfileOutputReference(this, "security_profile");
  public get securityProfile() {
    return this._securityProfile;
  }
  public putSecurityProfile(value: BatchPoolSecurityProfile) {
    this._securityProfile.internalValue = value;
  }
  public resetSecurityProfile() {
    this._securityProfile.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityProfileInput() {
    return this._securityProfile.internalValue;
  }

  // start_task - computed: false, optional: true, required: false
  private _startTask = new BatchPoolStartTaskOutputReference(this, "start_task");
  public get startTask() {
    return this._startTask;
  }
  public putStartTask(value: BatchPoolStartTask) {
    this._startTask.internalValue = value;
  }
  public resetStartTask() {
    this._startTask.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get startTaskInput() {
    return this._startTask.internalValue;
  }

  // storage_image_reference - computed: false, optional: false, required: true
  private _storageImageReference = new BatchPoolStorageImageReferenceOutputReference(this, "storage_image_reference");
  public get storageImageReference() {
    return this._storageImageReference;
  }
  public putStorageImageReference(value: BatchPoolStorageImageReference) {
    this._storageImageReference.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get storageImageReferenceInput() {
    return this._storageImageReference.internalValue;
  }

  // task_scheduling_policy - computed: false, optional: true, required: false
  private _taskSchedulingPolicy = new BatchPoolTaskSchedulingPolicyList(this, "task_scheduling_policy", false);
  public get taskSchedulingPolicy() {
    return this._taskSchedulingPolicy;
  }
  public putTaskSchedulingPolicy(value: BatchPoolTaskSchedulingPolicy[] | cdktn.IResolvable) {
    this._taskSchedulingPolicy.internalValue = value;
  }
  public resetTaskSchedulingPolicy() {
    this._taskSchedulingPolicy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get taskSchedulingPolicyInput() {
    return this._taskSchedulingPolicy.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new BatchPoolTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: BatchPoolTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // user_accounts - computed: false, optional: true, required: false
  private _userAccounts = new BatchPoolUserAccountsList(this, "user_accounts", false);
  public get userAccounts() {
    return this._userAccounts;
  }
  public putUserAccounts(value: BatchPoolUserAccounts[] | cdktn.IResolvable) {
    this._userAccounts.internalValue = value;
  }
  public resetUserAccounts() {
    this._userAccounts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userAccountsInput() {
    return this._userAccounts.internalValue;
  }

  // windows - computed: false, optional: true, required: false
  private _windows = new BatchPoolWindowsList(this, "windows", false);
  public get windows() {
    return this._windows;
  }
  public putWindows(value: BatchPoolWindows[] | cdktn.IResolvable) {
    this._windows.internalValue = value;
  }
  public resetWindows() {
    this._windows.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get windowsInput() {
    return this._windows.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      account_name: cdktn.stringToTerraform(this._accountName),
      display_name: cdktn.stringToTerraform(this._displayName),
      id: cdktn.stringToTerraform(this._id),
      inter_node_communication: cdktn.stringToTerraform(this._interNodeCommunication),
      license_type: cdktn.stringToTerraform(this._licenseType),
      max_tasks_per_node: cdktn.numberToTerraform(this._maxTasksPerNode),
      metadata: cdktn.hashMapper(cdktn.stringToTerraform)(this._metadata),
      name: cdktn.stringToTerraform(this._name),
      node_agent_sku_id: cdktn.stringToTerraform(this._nodeAgentSkuId),
      os_disk_placement: cdktn.stringToTerraform(this._osDiskPlacement),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      stop_pending_resize_operation: cdktn.booleanToTerraform(this._stopPendingResizeOperation),
      target_node_communication_mode: cdktn.stringToTerraform(this._targetNodeCommunicationMode),
      vm_size: cdktn.stringToTerraform(this._vmSize),
      auto_scale: batchPoolAutoScaleToTerraform(this._autoScale.internalValue),
      container_configuration: batchPoolContainerConfigurationToTerraform(this._containerConfiguration.internalValue),
      data_disks: cdktn.listMapper(batchPoolDataDisksToTerraform, true)(this._dataDisks.internalValue),
      disk_encryption: cdktn.listMapper(batchPoolDiskEncryptionToTerraform, true)(this._diskEncryption.internalValue),
      extensions: cdktn.listMapper(batchPoolExtensionsToTerraform, true)(this._extensions.internalValue),
      fixed_scale: batchPoolFixedScaleToTerraform(this._fixedScale.internalValue),
      identity: batchPoolIdentityToTerraform(this._identity.internalValue),
      mount: cdktn.listMapper(batchPoolMountToTerraform, true)(this._mount.internalValue),
      network_configuration: batchPoolNetworkConfigurationToTerraform(this._networkConfiguration.internalValue),
      node_placement: cdktn.listMapper(batchPoolNodePlacementToTerraform, true)(this._nodePlacement.internalValue),
      security_profile: batchPoolSecurityProfileToTerraform(this._securityProfile.internalValue),
      start_task: batchPoolStartTaskToTerraform(this._startTask.internalValue),
      storage_image_reference: batchPoolStorageImageReferenceToTerraform(this._storageImageReference.internalValue),
      task_scheduling_policy: cdktn.listMapper(batchPoolTaskSchedulingPolicyToTerraform, true)(this._taskSchedulingPolicy.internalValue),
      timeouts: batchPoolTimeoutsToTerraform(this._timeouts.internalValue),
      user_accounts: cdktn.listMapper(batchPoolUserAccountsToTerraform, true)(this._userAccounts.internalValue),
      windows: cdktn.listMapper(batchPoolWindowsToTerraform, true)(this._windows.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      account_name: {
        value: cdktn.stringToHclTerraform(this._accountName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      display_name: {
        value: cdktn.stringToHclTerraform(this._displayName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      inter_node_communication: {
        value: cdktn.stringToHclTerraform(this._interNodeCommunication),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      license_type: {
        value: cdktn.stringToHclTerraform(this._licenseType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      max_tasks_per_node: {
        value: cdktn.numberToHclTerraform(this._maxTasksPerNode),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      metadata: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._metadata),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      node_agent_sku_id: {
        value: cdktn.stringToHclTerraform(this._nodeAgentSkuId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      os_disk_placement: {
        value: cdktn.stringToHclTerraform(this._osDiskPlacement),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      resource_group_name: {
        value: cdktn.stringToHclTerraform(this._resourceGroupName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      stop_pending_resize_operation: {
        value: cdktn.booleanToHclTerraform(this._stopPendingResizeOperation),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      target_node_communication_mode: {
        value: cdktn.stringToHclTerraform(this._targetNodeCommunicationMode),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      vm_size: {
        value: cdktn.stringToHclTerraform(this._vmSize),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      auto_scale: {
        value: batchPoolAutoScaleToHclTerraform(this._autoScale.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolAutoScaleList",
      },
      container_configuration: {
        value: batchPoolContainerConfigurationToHclTerraform(this._containerConfiguration.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolContainerConfigurationList",
      },
      data_disks: {
        value: cdktn.listMapperHcl(batchPoolDataDisksToHclTerraform, true)(this._dataDisks.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolDataDisksList",
      },
      disk_encryption: {
        value: cdktn.listMapperHcl(batchPoolDiskEncryptionToHclTerraform, true)(this._diskEncryption.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolDiskEncryptionList",
      },
      extensions: {
        value: cdktn.listMapperHcl(batchPoolExtensionsToHclTerraform, true)(this._extensions.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolExtensionsList",
      },
      fixed_scale: {
        value: batchPoolFixedScaleToHclTerraform(this._fixedScale.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolFixedScaleList",
      },
      identity: {
        value: batchPoolIdentityToHclTerraform(this._identity.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolIdentityList",
      },
      mount: {
        value: cdktn.listMapperHcl(batchPoolMountToHclTerraform, true)(this._mount.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolMountList",
      },
      network_configuration: {
        value: batchPoolNetworkConfigurationToHclTerraform(this._networkConfiguration.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolNetworkConfigurationList",
      },
      node_placement: {
        value: cdktn.listMapperHcl(batchPoolNodePlacementToHclTerraform, true)(this._nodePlacement.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolNodePlacementList",
      },
      security_profile: {
        value: batchPoolSecurityProfileToHclTerraform(this._securityProfile.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolSecurityProfileList",
      },
      start_task: {
        value: batchPoolStartTaskToHclTerraform(this._startTask.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolStartTaskList",
      },
      storage_image_reference: {
        value: batchPoolStorageImageReferenceToHclTerraform(this._storageImageReference.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolStorageImageReferenceList",
      },
      task_scheduling_policy: {
        value: cdktn.listMapperHcl(batchPoolTaskSchedulingPolicyToHclTerraform, true)(this._taskSchedulingPolicy.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolTaskSchedulingPolicyList",
      },
      timeouts: {
        value: batchPoolTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "BatchPoolTimeouts",
      },
      user_accounts: {
        value: cdktn.listMapperHcl(batchPoolUserAccountsToHclTerraform, true)(this._userAccounts.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolUserAccountsList",
      },
      windows: {
        value: cdktn.listMapperHcl(batchPoolWindowsToHclTerraform, true)(this._windows.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BatchPoolWindowsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
