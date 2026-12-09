/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface ContainerAppEnvironmentConfig extends cdktn.TerraformMetaArguments {
  /**
  * Application Insights connection string used by Dapr to export Service to Service communication telemetry.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#dapr_application_insights_connection_string ContainerAppEnvironment#dapr_application_insights_connection_string}
  */
  readonly daprApplicationInsightsConnectionString?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#id ContainerAppEnvironment#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Name of the platform-managed Resource Group created for the Managed Environment to host infrastructure resources.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#infrastructure_resource_group_name ContainerAppEnvironment#infrastructure_resource_group_name}
  */
  readonly infrastructureResourceGroupName?: string;
  /**
  * The existing Subnet to use for the Container Apps Control Plane.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#infrastructure_subnet_id ContainerAppEnvironment#infrastructure_subnet_id}
  */
  readonly infrastructureSubnetId?: string;
  /**
  * Whether the Container Environment should operate in Internal Load Balancing Mode.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#internal_load_balancer_enabled ContainerAppEnvironment#internal_load_balancer_enabled}
  */
  readonly internalLoadBalancerEnabled?: boolean | cdktn.IResolvable;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#location ContainerAppEnvironment#location}
  */
  readonly location: string;
  /**
  * The ID for the Log Analytics Workspace to link this Container Apps Managed Environment to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#log_analytics_workspace_id ContainerAppEnvironment#log_analytics_workspace_id}
  */
  readonly logAnalyticsWorkspaceId?: string;
  /**
  * Where the application logs will be saved for this Container Apps Managed Environment. Omitting this value will result in logs being streamed only.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#logs_destination ContainerAppEnvironment#logs_destination}
  */
  readonly logsDestination?: string;
  /**
  * Whether mutual transport layer security (mTLS) should be enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#mutual_tls_enabled ContainerAppEnvironment#mutual_tls_enabled}
  */
  readonly mutualTlsEnabled?: boolean | cdktn.IResolvable;
  /**
  * The name of the Container Apps Managed Environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#name ContainerAppEnvironment#name}
  */
  readonly name: string;
  /**
  * The public network access setting for the Container App Environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#public_network_access ContainerAppEnvironment#public_network_access}
  */
  readonly publicNetworkAccess?: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#resource_group_name ContainerAppEnvironment#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#tags ContainerAppEnvironment#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * Whether the Container App Environment should be created with Zone Redundancy enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#zone_redundancy_enabled ContainerAppEnvironment#zone_redundancy_enabled}
  */
  readonly zoneRedundancyEnabled?: boolean | cdktn.IResolvable;
  /**
  * identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#identity ContainerAppEnvironment#identity}
  */
  readonly identity?: ContainerAppEnvironmentIdentity;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#timeouts ContainerAppEnvironment#timeouts}
  */
  readonly timeouts?: ContainerAppEnvironmentTimeouts;
  /**
  * workload_profile block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#workload_profile ContainerAppEnvironment#workload_profile}
  */
  readonly workloadProfile?: ContainerAppEnvironmentWorkloadProfile[] | cdktn.IResolvable;
}
export interface ContainerAppEnvironmentIdentity {
  /**
  * A set of User Assigned Managed Identity IDs to assign to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#identity_ids ContainerAppEnvironment#identity_ids}
  */
  readonly identityIds?: string[];
  /**
  * The type of Managed Service Identity to configure on this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#type ContainerAppEnvironment#type}
  */
  readonly type: string;
}

export function containerAppEnvironmentIdentityToTerraform(struct?: ContainerAppEnvironmentIdentityOutputReference | ContainerAppEnvironmentIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.identityIds),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function containerAppEnvironmentIdentityToHclTerraform(struct?: ContainerAppEnvironmentIdentityOutputReference | ContainerAppEnvironmentIdentity): any {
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

export class ContainerAppEnvironmentIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ContainerAppEnvironmentIdentity | undefined {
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

  public set internalValue(value: ContainerAppEnvironmentIdentity | undefined) {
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
export interface ContainerAppEnvironmentTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#create ContainerAppEnvironment#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#delete ContainerAppEnvironment#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#read ContainerAppEnvironment#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#update ContainerAppEnvironment#update}
  */
  readonly update?: string;
}

export function containerAppEnvironmentTimeoutsToTerraform(struct?: ContainerAppEnvironmentTimeouts | cdktn.IResolvable): any {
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


export function containerAppEnvironmentTimeoutsToHclTerraform(struct?: ContainerAppEnvironmentTimeouts | cdktn.IResolvable): any {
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

export class ContainerAppEnvironmentTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): ContainerAppEnvironmentTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: ContainerAppEnvironmentTimeouts | cdktn.IResolvable | undefined) {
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
export interface ContainerAppEnvironmentWorkloadProfile {
  /**
  * The maximum number of instances of workload profile that can be deployed in the Container App Environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#maximum_count ContainerAppEnvironment#maximum_count}
  */
  readonly maximumCount?: number;
  /**
  * The minimum number of instances of workload profile that can be deployed in the Container App Environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#minimum_count ContainerAppEnvironment#minimum_count}
  */
  readonly minimumCount?: number;
  /**
  * The name of the workload profile.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#name ContainerAppEnvironment#name}
  */
  readonly name: string;
  /**
  * Workload profile type for the workloads to run on.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#workload_profile_type ContainerAppEnvironment#workload_profile_type}
  */
  readonly workloadProfileType: string;
}

export function containerAppEnvironmentWorkloadProfileToTerraform(struct?: ContainerAppEnvironmentWorkloadProfile | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    maximum_count: cdktn.numberToTerraform(struct!.maximumCount),
    minimum_count: cdktn.numberToTerraform(struct!.minimumCount),
    name: cdktn.stringToTerraform(struct!.name),
    workload_profile_type: cdktn.stringToTerraform(struct!.workloadProfileType),
  }
}


export function containerAppEnvironmentWorkloadProfileToHclTerraform(struct?: ContainerAppEnvironmentWorkloadProfile | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    maximum_count: {
      value: cdktn.numberToHclTerraform(struct!.maximumCount),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    minimum_count: {
      value: cdktn.numberToHclTerraform(struct!.minimumCount),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    workload_profile_type: {
      value: cdktn.stringToHclTerraform(struct!.workloadProfileType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ContainerAppEnvironmentWorkloadProfileOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ContainerAppEnvironmentWorkloadProfile | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maximumCount !== undefined) {
      hasAnyValues = true;
      internalValueResult.maximumCount = this._maximumCount;
    }
    if (this._minimumCount !== undefined) {
      hasAnyValues = true;
      internalValueResult.minimumCount = this._minimumCount;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._workloadProfileType !== undefined) {
      hasAnyValues = true;
      internalValueResult.workloadProfileType = this._workloadProfileType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ContainerAppEnvironmentWorkloadProfile | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maximumCount = undefined;
      this._minimumCount = undefined;
      this._name = undefined;
      this._workloadProfileType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maximumCount = value.maximumCount;
      this._minimumCount = value.minimumCount;
      this._name = value.name;
      this._workloadProfileType = value.workloadProfileType;
    }
  }

  // maximum_count - computed: false, optional: true, required: false
  private _maximumCount?: number; 
  public get maximumCount() {
    return this.getNumberAttribute('maximum_count');
  }
  public set maximumCount(value: number) {
    this._maximumCount = value;
  }
  public resetMaximumCount() {
    this._maximumCount = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maximumCountInput() {
    return this._maximumCount;
  }

  // minimum_count - computed: false, optional: true, required: false
  private _minimumCount?: number; 
  public get minimumCount() {
    return this.getNumberAttribute('minimum_count');
  }
  public set minimumCount(value: number) {
    this._minimumCount = value;
  }
  public resetMinimumCount() {
    this._minimumCount = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minimumCountInput() {
    return this._minimumCount;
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

  // workload_profile_type - computed: false, optional: false, required: true
  private _workloadProfileType?: string; 
  public get workloadProfileType() {
    return this.getStringAttribute('workload_profile_type');
  }
  public set workloadProfileType(value: string) {
    this._workloadProfileType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get workloadProfileTypeInput() {
    return this._workloadProfileType;
  }
}

export class ContainerAppEnvironmentWorkloadProfileList extends cdktn.ComplexList {
  public internalValue? : ContainerAppEnvironmentWorkloadProfile[] | cdktn.IResolvable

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
  public get(index: number): ContainerAppEnvironmentWorkloadProfileOutputReference {
    return new ContainerAppEnvironmentWorkloadProfileOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment azurerm_container_app_environment}
*/
export class ContainerAppEnvironment extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_container_app_environment";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a ContainerAppEnvironment resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ContainerAppEnvironment to import
  * @param importFromId The id of the existing ContainerAppEnvironment that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ContainerAppEnvironment to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_container_app_environment", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/container_app_environment azurerm_container_app_environment} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ContainerAppEnvironmentConfig
  */
  public constructor(scope: Construct, id: string, config: ContainerAppEnvironmentConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_container_app_environment',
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
    this._daprApplicationInsightsConnectionString = config.daprApplicationInsightsConnectionString;
    this._id = config.id;
    this._infrastructureResourceGroupName = config.infrastructureResourceGroupName;
    this._infrastructureSubnetId = config.infrastructureSubnetId;
    this._internalLoadBalancerEnabled = config.internalLoadBalancerEnabled;
    this._location = config.location;
    this._logAnalyticsWorkspaceId = config.logAnalyticsWorkspaceId;
    this._logsDestination = config.logsDestination;
    this._mutualTlsEnabled = config.mutualTlsEnabled;
    this._name = config.name;
    this._publicNetworkAccess = config.publicNetworkAccess;
    this._resourceGroupName = config.resourceGroupName;
    this._tags = config.tags;
    this._zoneRedundancyEnabled = config.zoneRedundancyEnabled;
    this._identity.internalValue = config.identity;
    this._timeouts.internalValue = config.timeouts;
    this._workloadProfile.internalValue = config.workloadProfile;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // custom_domain_verification_id - computed: true, optional: false, required: false
  public get customDomainVerificationId() {
    return this.getStringAttribute('custom_domain_verification_id');
  }

  // dapr_application_insights_connection_string - computed: false, optional: true, required: false
  private _daprApplicationInsightsConnectionString?: string; 
  public get daprApplicationInsightsConnectionString() {
    return this.getStringAttribute('dapr_application_insights_connection_string');
  }
  public set daprApplicationInsightsConnectionString(value: string) {
    this._daprApplicationInsightsConnectionString = value;
  }
  public resetDaprApplicationInsightsConnectionString() {
    this._daprApplicationInsightsConnectionString = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get daprApplicationInsightsConnectionStringInput() {
    return this._daprApplicationInsightsConnectionString;
  }

  // default_domain - computed: true, optional: false, required: false
  public get defaultDomain() {
    return this.getStringAttribute('default_domain');
  }

  // docker_bridge_cidr - computed: true, optional: false, required: false
  public get dockerBridgeCidr() {
    return this.getStringAttribute('docker_bridge_cidr');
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

  // infrastructure_resource_group_name - computed: false, optional: true, required: false
  private _infrastructureResourceGroupName?: string; 
  public get infrastructureResourceGroupName() {
    return this.getStringAttribute('infrastructure_resource_group_name');
  }
  public set infrastructureResourceGroupName(value: string) {
    this._infrastructureResourceGroupName = value;
  }
  public resetInfrastructureResourceGroupName() {
    this._infrastructureResourceGroupName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get infrastructureResourceGroupNameInput() {
    return this._infrastructureResourceGroupName;
  }

  // infrastructure_subnet_id - computed: false, optional: true, required: false
  private _infrastructureSubnetId?: string; 
  public get infrastructureSubnetId() {
    return this.getStringAttribute('infrastructure_subnet_id');
  }
  public set infrastructureSubnetId(value: string) {
    this._infrastructureSubnetId = value;
  }
  public resetInfrastructureSubnetId() {
    this._infrastructureSubnetId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get infrastructureSubnetIdInput() {
    return this._infrastructureSubnetId;
  }

  // internal_load_balancer_enabled - computed: false, optional: true, required: false
  private _internalLoadBalancerEnabled?: boolean | cdktn.IResolvable; 
  public get internalLoadBalancerEnabled() {
    return this.getBooleanAttribute('internal_load_balancer_enabled');
  }
  public set internalLoadBalancerEnabled(value: boolean | cdktn.IResolvable) {
    this._internalLoadBalancerEnabled = value;
  }
  public resetInternalLoadBalancerEnabled() {
    this._internalLoadBalancerEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get internalLoadBalancerEnabledInput() {
    return this._internalLoadBalancerEnabled;
  }

  // location - computed: false, optional: false, required: true
  private _location?: string; 
  public get location() {
    return this.getStringAttribute('location');
  }
  public set location(value: string) {
    this._location = value;
  }
  // Temporarily expose input value. Use with caution.
  public get locationInput() {
    return this._location;
  }

  // log_analytics_workspace_id - computed: false, optional: true, required: false
  private _logAnalyticsWorkspaceId?: string; 
  public get logAnalyticsWorkspaceId() {
    return this.getStringAttribute('log_analytics_workspace_id');
  }
  public set logAnalyticsWorkspaceId(value: string) {
    this._logAnalyticsWorkspaceId = value;
  }
  public resetLogAnalyticsWorkspaceId() {
    this._logAnalyticsWorkspaceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logAnalyticsWorkspaceIdInput() {
    return this._logAnalyticsWorkspaceId;
  }

  // logs_destination - computed: false, optional: true, required: false
  private _logsDestination?: string; 
  public get logsDestination() {
    return this.getStringAttribute('logs_destination');
  }
  public set logsDestination(value: string) {
    this._logsDestination = value;
  }
  public resetLogsDestination() {
    this._logsDestination = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logsDestinationInput() {
    return this._logsDestination;
  }

  // mutual_tls_enabled - computed: false, optional: true, required: false
  private _mutualTlsEnabled?: boolean | cdktn.IResolvable; 
  public get mutualTlsEnabled() {
    return this.getBooleanAttribute('mutual_tls_enabled');
  }
  public set mutualTlsEnabled(value: boolean | cdktn.IResolvable) {
    this._mutualTlsEnabled = value;
  }
  public resetMutualTlsEnabled() {
    this._mutualTlsEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mutualTlsEnabledInput() {
    return this._mutualTlsEnabled;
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

  // platform_reserved_cidr - computed: true, optional: false, required: false
  public get platformReservedCidr() {
    return this.getStringAttribute('platform_reserved_cidr');
  }

  // platform_reserved_dns_ip_address - computed: true, optional: false, required: false
  public get platformReservedDnsIpAddress() {
    return this.getStringAttribute('platform_reserved_dns_ip_address');
  }

  // public_network_access - computed: true, optional: true, required: false
  private _publicNetworkAccess?: string; 
  public get publicNetworkAccess() {
    return this.getStringAttribute('public_network_access');
  }
  public set publicNetworkAccess(value: string) {
    this._publicNetworkAccess = value;
  }
  public resetPublicNetworkAccess() {
    this._publicNetworkAccess = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get publicNetworkAccessInput() {
    return this._publicNetworkAccess;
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

  // static_ip_address - computed: true, optional: false, required: false
  public get staticIpAddress() {
    return this.getStringAttribute('static_ip_address');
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

  // zone_redundancy_enabled - computed: false, optional: true, required: false
  private _zoneRedundancyEnabled?: boolean | cdktn.IResolvable; 
  public get zoneRedundancyEnabled() {
    return this.getBooleanAttribute('zone_redundancy_enabled');
  }
  public set zoneRedundancyEnabled(value: boolean | cdktn.IResolvable) {
    this._zoneRedundancyEnabled = value;
  }
  public resetZoneRedundancyEnabled() {
    this._zoneRedundancyEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get zoneRedundancyEnabledInput() {
    return this._zoneRedundancyEnabled;
  }

  // identity - computed: false, optional: true, required: false
  private _identity = new ContainerAppEnvironmentIdentityOutputReference(this, "identity");
  public get identity() {
    return this._identity;
  }
  public putIdentity(value: ContainerAppEnvironmentIdentity) {
    this._identity.internalValue = value;
  }
  public resetIdentity() {
    this._identity.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityInput() {
    return this._identity.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new ContainerAppEnvironmentTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: ContainerAppEnvironmentTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // workload_profile - computed: false, optional: true, required: false
  private _workloadProfile = new ContainerAppEnvironmentWorkloadProfileList(this, "workload_profile", true);
  public get workloadProfile() {
    return this._workloadProfile;
  }
  public putWorkloadProfile(value: ContainerAppEnvironmentWorkloadProfile[] | cdktn.IResolvable) {
    this._workloadProfile.internalValue = value;
  }
  public resetWorkloadProfile() {
    this._workloadProfile.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workloadProfileInput() {
    return this._workloadProfile.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      dapr_application_insights_connection_string: cdktn.stringToTerraform(this._daprApplicationInsightsConnectionString),
      id: cdktn.stringToTerraform(this._id),
      infrastructure_resource_group_name: cdktn.stringToTerraform(this._infrastructureResourceGroupName),
      infrastructure_subnet_id: cdktn.stringToTerraform(this._infrastructureSubnetId),
      internal_load_balancer_enabled: cdktn.booleanToTerraform(this._internalLoadBalancerEnabled),
      location: cdktn.stringToTerraform(this._location),
      log_analytics_workspace_id: cdktn.stringToTerraform(this._logAnalyticsWorkspaceId),
      logs_destination: cdktn.stringToTerraform(this._logsDestination),
      mutual_tls_enabled: cdktn.booleanToTerraform(this._mutualTlsEnabled),
      name: cdktn.stringToTerraform(this._name),
      public_network_access: cdktn.stringToTerraform(this._publicNetworkAccess),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      zone_redundancy_enabled: cdktn.booleanToTerraform(this._zoneRedundancyEnabled),
      identity: containerAppEnvironmentIdentityToTerraform(this._identity.internalValue),
      timeouts: containerAppEnvironmentTimeoutsToTerraform(this._timeouts.internalValue),
      workload_profile: cdktn.listMapper(containerAppEnvironmentWorkloadProfileToTerraform, true)(this._workloadProfile.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      dapr_application_insights_connection_string: {
        value: cdktn.stringToHclTerraform(this._daprApplicationInsightsConnectionString),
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
      infrastructure_resource_group_name: {
        value: cdktn.stringToHclTerraform(this._infrastructureResourceGroupName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      infrastructure_subnet_id: {
        value: cdktn.stringToHclTerraform(this._infrastructureSubnetId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      internal_load_balancer_enabled: {
        value: cdktn.booleanToHclTerraform(this._internalLoadBalancerEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      location: {
        value: cdktn.stringToHclTerraform(this._location),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      log_analytics_workspace_id: {
        value: cdktn.stringToHclTerraform(this._logAnalyticsWorkspaceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      logs_destination: {
        value: cdktn.stringToHclTerraform(this._logsDestination),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      mutual_tls_enabled: {
        value: cdktn.booleanToHclTerraform(this._mutualTlsEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      public_network_access: {
        value: cdktn.stringToHclTerraform(this._publicNetworkAccess),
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
      tags: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      zone_redundancy_enabled: {
        value: cdktn.booleanToHclTerraform(this._zoneRedundancyEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      identity: {
        value: containerAppEnvironmentIdentityToHclTerraform(this._identity.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ContainerAppEnvironmentIdentityList",
      },
      timeouts: {
        value: containerAppEnvironmentTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "ContainerAppEnvironmentTimeouts",
      },
      workload_profile: {
        value: cdktn.listMapperHcl(containerAppEnvironmentWorkloadProfileToHclTerraform, true)(this._workloadProfile.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "ContainerAppEnvironmentWorkloadProfileList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
