/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface MachineLearningRegistryConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id MachineLearningRegistry#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location MachineLearningRegistry#location}
  */
  readonly location: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name MachineLearningRegistry#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access MachineLearningRegistry#public_network_access}
  */
  readonly publicNetworkAccess?: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#resource_group_name MachineLearningRegistry#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}
  */
  readonly systemCreatedStorageAccountHierarchicalNamespaceEnabled?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type MachineLearningRegistry#system_created_storage_account_type}
  */
  readonly systemCreatedStorageAccountType?: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#tags MachineLearningRegistry#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity MachineLearningRegistry#identity}
  */
  readonly identity: MachineLearningRegistryIdentity;
  /**
  * replication_region block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#replication_region MachineLearningRegistry#replication_region}
  */
  readonly replicationRegion?: MachineLearningRegistryReplicationRegion[] | cdktn.IResolvable;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#timeouts MachineLearningRegistry#timeouts}
  */
  readonly timeouts?: MachineLearningRegistryTimeouts;
}
export interface MachineLearningRegistryIdentity {
  /**
  * A set of User Assigned Managed Identity IDs to assign to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity_ids MachineLearningRegistry#identity_ids}
  */
  readonly identityIds?: string[];
  /**
  * The type of Managed Service Identity to configure on this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#type MachineLearningRegistry#type}
  */
  readonly type: string;
}

export function machineLearningRegistryIdentityToTerraform(struct?: MachineLearningRegistryIdentityOutputReference | MachineLearningRegistryIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.identityIds),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function machineLearningRegistryIdentityToHclTerraform(struct?: MachineLearningRegistryIdentityOutputReference | MachineLearningRegistryIdentity): any {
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

export class MachineLearningRegistryIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): MachineLearningRegistryIdentity | undefined {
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

  public set internalValue(value: MachineLearningRegistryIdentity | undefined) {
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
export interface MachineLearningRegistryReplicationRegion {
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location MachineLearningRegistry#location}
  */
  readonly location: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}
  */
  readonly systemCreatedStorageAccountHierarchicalNamespaceEnabled?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type MachineLearningRegistry#system_created_storage_account_type}
  */
  readonly systemCreatedStorageAccountType?: string;
}

export function machineLearningRegistryReplicationRegionToTerraform(struct?: MachineLearningRegistryReplicationRegion | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    location: cdktn.stringToTerraform(struct!.location),
    system_created_storage_account_hierarchical_namespace_enabled: cdktn.booleanToTerraform(struct!.systemCreatedStorageAccountHierarchicalNamespaceEnabled),
    system_created_storage_account_type: cdktn.stringToTerraform(struct!.systemCreatedStorageAccountType),
  }
}


export function machineLearningRegistryReplicationRegionToHclTerraform(struct?: MachineLearningRegistryReplicationRegion | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    location: {
      value: cdktn.stringToHclTerraform(struct!.location),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    system_created_storage_account_hierarchical_namespace_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.systemCreatedStorageAccountHierarchicalNamespaceEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    system_created_storage_account_type: {
      value: cdktn.stringToHclTerraform(struct!.systemCreatedStorageAccountType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class MachineLearningRegistryReplicationRegionOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): MachineLearningRegistryReplicationRegion | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._location !== undefined) {
      hasAnyValues = true;
      internalValueResult.location = this._location;
    }
    if (this._systemCreatedStorageAccountHierarchicalNamespaceEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.systemCreatedStorageAccountHierarchicalNamespaceEnabled = this._systemCreatedStorageAccountHierarchicalNamespaceEnabled;
    }
    if (this._systemCreatedStorageAccountType !== undefined) {
      hasAnyValues = true;
      internalValueResult.systemCreatedStorageAccountType = this._systemCreatedStorageAccountType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: MachineLearningRegistryReplicationRegion | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._location = undefined;
      this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = undefined;
      this._systemCreatedStorageAccountType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._location = value.location;
      this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = value.systemCreatedStorageAccountHierarchicalNamespaceEnabled;
      this._systemCreatedStorageAccountType = value.systemCreatedStorageAccountType;
    }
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

  // system_created_container_registry_id - computed: true, optional: false, required: false
  public get systemCreatedContainerRegistryId() {
    return this.getStringAttribute('system_created_container_registry_id');
  }

  // system_created_container_registry_name - computed: true, optional: false, required: false
  public get systemCreatedContainerRegistryName() {
    return this.getStringAttribute('system_created_container_registry_name');
  }

  // system_created_storage_account_hierarchical_namespace_enabled - computed: false, optional: true, required: false
  private _systemCreatedStorageAccountHierarchicalNamespaceEnabled?: boolean | cdktn.IResolvable; 
  public get systemCreatedStorageAccountHierarchicalNamespaceEnabled() {
    return this.getBooleanAttribute('system_created_storage_account_hierarchical_namespace_enabled');
  }
  public set systemCreatedStorageAccountHierarchicalNamespaceEnabled(value: boolean | cdktn.IResolvable) {
    this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = value;
  }
  public resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled() {
    this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get systemCreatedStorageAccountHierarchicalNamespaceEnabledInput() {
    return this._systemCreatedStorageAccountHierarchicalNamespaceEnabled;
  }

  // system_created_storage_account_id - computed: true, optional: false, required: false
  public get systemCreatedStorageAccountId() {
    return this.getStringAttribute('system_created_storage_account_id');
  }

  // system_created_storage_account_name - computed: true, optional: false, required: false
  public get systemCreatedStorageAccountName() {
    return this.getStringAttribute('system_created_storage_account_name');
  }

  // system_created_storage_account_type - computed: false, optional: true, required: false
  private _systemCreatedStorageAccountType?: string; 
  public get systemCreatedStorageAccountType() {
    return this.getStringAttribute('system_created_storage_account_type');
  }
  public set systemCreatedStorageAccountType(value: string) {
    this._systemCreatedStorageAccountType = value;
  }
  public resetSystemCreatedStorageAccountType() {
    this._systemCreatedStorageAccountType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get systemCreatedStorageAccountTypeInput() {
    return this._systemCreatedStorageAccountType;
  }
}

export class MachineLearningRegistryReplicationRegionList extends cdktn.ComplexList {
  public internalValue? : MachineLearningRegistryReplicationRegion[] | cdktn.IResolvable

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
  public get(index: number): MachineLearningRegistryReplicationRegionOutputReference {
    return new MachineLearningRegistryReplicationRegionOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface MachineLearningRegistryTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#create MachineLearningRegistry#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#delete MachineLearningRegistry#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#read MachineLearningRegistry#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#update MachineLearningRegistry#update}
  */
  readonly update?: string;
}

export function machineLearningRegistryTimeoutsToTerraform(struct?: MachineLearningRegistryTimeouts | cdktn.IResolvable): any {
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


export function machineLearningRegistryTimeoutsToHclTerraform(struct?: MachineLearningRegistryTimeouts | cdktn.IResolvable): any {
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

export class MachineLearningRegistryTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): MachineLearningRegistryTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: MachineLearningRegistryTimeouts | cdktn.IResolvable | undefined) {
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

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry azurerm_machine_learning_registry}
*/
export class MachineLearningRegistry extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_machine_learning_registry";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a MachineLearningRegistry resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the MachineLearningRegistry to import
  * @param importFromId The id of the existing MachineLearningRegistry that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the MachineLearningRegistry to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_machine_learning_registry", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry azurerm_machine_learning_registry} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options MachineLearningRegistryConfig
  */
  public constructor(scope: Construct, id: string, config: MachineLearningRegistryConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_machine_learning_registry',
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
    this._id = config.id;
    this._location = config.location;
    this._name = config.name;
    this._publicNetworkAccess = config.publicNetworkAccess;
    this._resourceGroupName = config.resourceGroupName;
    this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = config.systemCreatedStorageAccountHierarchicalNamespaceEnabled;
    this._systemCreatedStorageAccountType = config.systemCreatedStorageAccountType;
    this._tags = config.tags;
    this._identity.internalValue = config.identity;
    this._replicationRegion.internalValue = config.replicationRegion;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // discovery_url - computed: true, optional: false, required: false
  public get discoveryUrl() {
    return this.getStringAttribute('discovery_url');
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

  // intellectual_property_publisher - computed: true, optional: false, required: false
  public get intellectualPropertyPublisher() {
    return this.getStringAttribute('intellectual_property_publisher');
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

  // machine_learning_flow_registry_uri - computed: true, optional: false, required: false
  public get machineLearningFlowRegistryUri() {
    return this.getStringAttribute('machine_learning_flow_registry_uri');
  }

  // managed_resource_group_id - computed: true, optional: false, required: false
  public get managedResourceGroupId() {
    return this.getStringAttribute('managed_resource_group_id');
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

  // public_network_access - computed: false, optional: true, required: false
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

  // system_created_container_registry_id - computed: true, optional: false, required: false
  public get systemCreatedContainerRegistryId() {
    return this.getStringAttribute('system_created_container_registry_id');
  }

  // system_created_container_registry_name - computed: true, optional: false, required: false
  public get systemCreatedContainerRegistryName() {
    return this.getStringAttribute('system_created_container_registry_name');
  }

  // system_created_storage_account_hierarchical_namespace_enabled - computed: false, optional: true, required: false
  private _systemCreatedStorageAccountHierarchicalNamespaceEnabled?: boolean | cdktn.IResolvable; 
  public get systemCreatedStorageAccountHierarchicalNamespaceEnabled() {
    return this.getBooleanAttribute('system_created_storage_account_hierarchical_namespace_enabled');
  }
  public set systemCreatedStorageAccountHierarchicalNamespaceEnabled(value: boolean | cdktn.IResolvable) {
    this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = value;
  }
  public resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled() {
    this._systemCreatedStorageAccountHierarchicalNamespaceEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get systemCreatedStorageAccountHierarchicalNamespaceEnabledInput() {
    return this._systemCreatedStorageAccountHierarchicalNamespaceEnabled;
  }

  // system_created_storage_account_id - computed: true, optional: false, required: false
  public get systemCreatedStorageAccountId() {
    return this.getStringAttribute('system_created_storage_account_id');
  }

  // system_created_storage_account_name - computed: true, optional: false, required: false
  public get systemCreatedStorageAccountName() {
    return this.getStringAttribute('system_created_storage_account_name');
  }

  // system_created_storage_account_type - computed: false, optional: true, required: false
  private _systemCreatedStorageAccountType?: string; 
  public get systemCreatedStorageAccountType() {
    return this.getStringAttribute('system_created_storage_account_type');
  }
  public set systemCreatedStorageAccountType(value: string) {
    this._systemCreatedStorageAccountType = value;
  }
  public resetSystemCreatedStorageAccountType() {
    this._systemCreatedStorageAccountType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get systemCreatedStorageAccountTypeInput() {
    return this._systemCreatedStorageAccountType;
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

  // identity - computed: false, optional: false, required: true
  private _identity = new MachineLearningRegistryIdentityOutputReference(this, "identity");
  public get identity() {
    return this._identity;
  }
  public putIdentity(value: MachineLearningRegistryIdentity) {
    this._identity.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get identityInput() {
    return this._identity.internalValue;
  }

  // replication_region - computed: false, optional: true, required: false
  private _replicationRegion = new MachineLearningRegistryReplicationRegionList(this, "replication_region", false);
  public get replicationRegion() {
    return this._replicationRegion;
  }
  public putReplicationRegion(value: MachineLearningRegistryReplicationRegion[] | cdktn.IResolvable) {
    this._replicationRegion.internalValue = value;
  }
  public resetReplicationRegion() {
    this._replicationRegion.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get replicationRegionInput() {
    return this._replicationRegion.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new MachineLearningRegistryTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: MachineLearningRegistryTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      id: cdktn.stringToTerraform(this._id),
      location: cdktn.stringToTerraform(this._location),
      name: cdktn.stringToTerraform(this._name),
      public_network_access: cdktn.stringToTerraform(this._publicNetworkAccess),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      system_created_storage_account_hierarchical_namespace_enabled: cdktn.booleanToTerraform(this._systemCreatedStorageAccountHierarchicalNamespaceEnabled),
      system_created_storage_account_type: cdktn.stringToTerraform(this._systemCreatedStorageAccountType),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      identity: machineLearningRegistryIdentityToTerraform(this._identity.internalValue),
      replication_region: cdktn.listMapper(machineLearningRegistryReplicationRegionToTerraform, true)(this._replicationRegion.internalValue),
      timeouts: machineLearningRegistryTimeoutsToTerraform(this._timeouts.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      location: {
        value: cdktn.stringToHclTerraform(this._location),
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
      system_created_storage_account_hierarchical_namespace_enabled: {
        value: cdktn.booleanToHclTerraform(this._systemCreatedStorageAccountHierarchicalNamespaceEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      system_created_storage_account_type: {
        value: cdktn.stringToHclTerraform(this._systemCreatedStorageAccountType),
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
      identity: {
        value: machineLearningRegistryIdentityToHclTerraform(this._identity.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "MachineLearningRegistryIdentityList",
      },
      replication_region: {
        value: cdktn.listMapperHcl(machineLearningRegistryReplicationRegionToHclTerraform, true)(this._replicationRegion.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "MachineLearningRegistryReplicationRegionList",
      },
      timeouts: {
        value: machineLearningRegistryTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "MachineLearningRegistryTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
