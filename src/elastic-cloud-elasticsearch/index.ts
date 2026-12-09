/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface ElasticCloudElasticsearchConfig extends cdktn.TerraformMetaArguments {
  /**
  * The Email Address which should be associated with this Elasticsearch account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#elastic_cloud_email_address ElasticCloudElasticsearch#elastic_cloud_email_address}
  */
  readonly elasticCloudEmailAddress: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#id ElasticCloudElasticsearch#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#location ElasticCloudElasticsearch#location}
  */
  readonly location: string;
  /**
  * Whether the Elasticsearch should have monitoring configured.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#monitoring_enabled ElasticCloudElasticsearch#monitoring_enabled}
  */
  readonly monitoringEnabled?: boolean | cdktn.IResolvable;
  /**
  * The name which should be used for this Elasticsearch resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#name ElasticCloudElasticsearch#name}
  */
  readonly name: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#resource_group_name ElasticCloudElasticsearch#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * The name of the SKU for this Elasticsearch.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#sku_name ElasticCloudElasticsearch#sku_name}
  */
  readonly skuName: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#tags ElasticCloudElasticsearch#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * logs block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#logs ElasticCloudElasticsearch#logs}
  */
  readonly logs?: ElasticCloudElasticsearchLogs;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#timeouts ElasticCloudElasticsearch#timeouts}
  */
  readonly timeouts?: ElasticCloudElasticsearchTimeouts;
}
export interface ElasticCloudElasticsearchLogsFilteringTag {
  /**
  * The type of action which should be taken when the Tag matches the `name` and `value`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#action ElasticCloudElasticsearch#action}
  */
  readonly action: string;
  /**
  * The name (key) of the Tag which should be filtered.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#name ElasticCloudElasticsearch#name}
  */
  readonly name: string;
  /**
  * The value of the Tag which should be filtered.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#value ElasticCloudElasticsearch#value}
  */
  readonly value: string;
}

export function elasticCloudElasticsearchLogsFilteringTagToTerraform(struct?: ElasticCloudElasticsearchLogsFilteringTag | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    action: cdktn.stringToTerraform(struct!.action),
    name: cdktn.stringToTerraform(struct!.name),
    value: cdktn.stringToTerraform(struct!.value),
  }
}


export function elasticCloudElasticsearchLogsFilteringTagToHclTerraform(struct?: ElasticCloudElasticsearchLogsFilteringTag | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    action: {
      value: cdktn.stringToHclTerraform(struct!.action),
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
    value: {
      value: cdktn.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ElasticCloudElasticsearchLogsFilteringTagOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ElasticCloudElasticsearchLogsFilteringTag | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._action !== undefined) {
      hasAnyValues = true;
      internalValueResult.action = this._action;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ElasticCloudElasticsearchLogsFilteringTag | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._action = undefined;
      this._name = undefined;
      this._value = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._action = value.action;
      this._name = value.name;
      this._value = value.value;
    }
  }

  // action - computed: false, optional: false, required: true
  private _action?: string; 
  public get action() {
    return this.getStringAttribute('action');
  }
  public set action(value: string) {
    this._action = value;
  }
  // Temporarily expose input value. Use with caution.
  public get actionInput() {
    return this._action;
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

  // value - computed: false, optional: false, required: true
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class ElasticCloudElasticsearchLogsFilteringTagList extends cdktn.ComplexList {
  public internalValue? : ElasticCloudElasticsearchLogsFilteringTag[] | cdktn.IResolvable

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
  public get(index: number): ElasticCloudElasticsearchLogsFilteringTagOutputReference {
    return new ElasticCloudElasticsearchLogsFilteringTagOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ElasticCloudElasticsearchLogs {
  /**
  * Whether the Azure Activity Logs should be sent to the Elasticsearch cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#send_activity_logs ElasticCloudElasticsearch#send_activity_logs}
  */
  readonly sendActivityLogs?: boolean | cdktn.IResolvable;
  /**
  * Whether the AzureAD Logs should be sent to the Elasticsearch cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#send_azuread_logs ElasticCloudElasticsearch#send_azuread_logs}
  */
  readonly sendAzureadLogs?: boolean | cdktn.IResolvable;
  /**
  * Whether the Azure Subscription Logs should be sent to the Elasticsearch cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#send_subscription_logs ElasticCloudElasticsearch#send_subscription_logs}
  */
  readonly sendSubscriptionLogs?: boolean | cdktn.IResolvable;
  /**
  * filtering_tag block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#filtering_tag ElasticCloudElasticsearch#filtering_tag}
  */
  readonly filteringTag?: ElasticCloudElasticsearchLogsFilteringTag[] | cdktn.IResolvable;
}

export function elasticCloudElasticsearchLogsToTerraform(struct?: ElasticCloudElasticsearchLogsOutputReference | ElasticCloudElasticsearchLogs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    send_activity_logs: cdktn.booleanToTerraform(struct!.sendActivityLogs),
    send_azuread_logs: cdktn.booleanToTerraform(struct!.sendAzureadLogs),
    send_subscription_logs: cdktn.booleanToTerraform(struct!.sendSubscriptionLogs),
    filtering_tag: cdktn.listMapper(elasticCloudElasticsearchLogsFilteringTagToTerraform, true)(struct!.filteringTag),
  }
}


export function elasticCloudElasticsearchLogsToHclTerraform(struct?: ElasticCloudElasticsearchLogsOutputReference | ElasticCloudElasticsearchLogs): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    send_activity_logs: {
      value: cdktn.booleanToHclTerraform(struct!.sendActivityLogs),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    send_azuread_logs: {
      value: cdktn.booleanToHclTerraform(struct!.sendAzureadLogs),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    send_subscription_logs: {
      value: cdktn.booleanToHclTerraform(struct!.sendSubscriptionLogs),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    filtering_tag: {
      value: cdktn.listMapperHcl(elasticCloudElasticsearchLogsFilteringTagToHclTerraform, true)(struct!.filteringTag),
      isBlock: true,
      type: "list",
      storageClassType: "ElasticCloudElasticsearchLogsFilteringTagList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ElasticCloudElasticsearchLogsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ElasticCloudElasticsearchLogs | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._sendActivityLogs !== undefined) {
      hasAnyValues = true;
      internalValueResult.sendActivityLogs = this._sendActivityLogs;
    }
    if (this._sendAzureadLogs !== undefined) {
      hasAnyValues = true;
      internalValueResult.sendAzureadLogs = this._sendAzureadLogs;
    }
    if (this._sendSubscriptionLogs !== undefined) {
      hasAnyValues = true;
      internalValueResult.sendSubscriptionLogs = this._sendSubscriptionLogs;
    }
    if (this._filteringTag?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.filteringTag = this._filteringTag?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ElasticCloudElasticsearchLogs | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._sendActivityLogs = undefined;
      this._sendAzureadLogs = undefined;
      this._sendSubscriptionLogs = undefined;
      this._filteringTag.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._sendActivityLogs = value.sendActivityLogs;
      this._sendAzureadLogs = value.sendAzureadLogs;
      this._sendSubscriptionLogs = value.sendSubscriptionLogs;
      this._filteringTag.internalValue = value.filteringTag;
    }
  }

  // send_activity_logs - computed: false, optional: true, required: false
  private _sendActivityLogs?: boolean | cdktn.IResolvable; 
  public get sendActivityLogs() {
    return this.getBooleanAttribute('send_activity_logs');
  }
  public set sendActivityLogs(value: boolean | cdktn.IResolvable) {
    this._sendActivityLogs = value;
  }
  public resetSendActivityLogs() {
    this._sendActivityLogs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sendActivityLogsInput() {
    return this._sendActivityLogs;
  }

  // send_azuread_logs - computed: false, optional: true, required: false
  private _sendAzureadLogs?: boolean | cdktn.IResolvable; 
  public get sendAzureadLogs() {
    return this.getBooleanAttribute('send_azuread_logs');
  }
  public set sendAzureadLogs(value: boolean | cdktn.IResolvable) {
    this._sendAzureadLogs = value;
  }
  public resetSendAzureadLogs() {
    this._sendAzureadLogs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sendAzureadLogsInput() {
    return this._sendAzureadLogs;
  }

  // send_subscription_logs - computed: false, optional: true, required: false
  private _sendSubscriptionLogs?: boolean | cdktn.IResolvable; 
  public get sendSubscriptionLogs() {
    return this.getBooleanAttribute('send_subscription_logs');
  }
  public set sendSubscriptionLogs(value: boolean | cdktn.IResolvable) {
    this._sendSubscriptionLogs = value;
  }
  public resetSendSubscriptionLogs() {
    this._sendSubscriptionLogs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sendSubscriptionLogsInput() {
    return this._sendSubscriptionLogs;
  }

  // filtering_tag - computed: false, optional: true, required: false
  private _filteringTag = new ElasticCloudElasticsearchLogsFilteringTagList(this, "filtering_tag", false);
  public get filteringTag() {
    return this._filteringTag;
  }
  public putFilteringTag(value: ElasticCloudElasticsearchLogsFilteringTag[] | cdktn.IResolvable) {
    this._filteringTag.internalValue = value;
  }
  public resetFilteringTag() {
    this._filteringTag.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filteringTagInput() {
    return this._filteringTag.internalValue;
  }
}
export interface ElasticCloudElasticsearchTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#create ElasticCloudElasticsearch#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#delete ElasticCloudElasticsearch#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#read ElasticCloudElasticsearch#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#update ElasticCloudElasticsearch#update}
  */
  readonly update?: string;
}

export function elasticCloudElasticsearchTimeoutsToTerraform(struct?: ElasticCloudElasticsearchTimeouts | cdktn.IResolvable): any {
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


export function elasticCloudElasticsearchTimeoutsToHclTerraform(struct?: ElasticCloudElasticsearchTimeouts | cdktn.IResolvable): any {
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

export class ElasticCloudElasticsearchTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): ElasticCloudElasticsearchTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: ElasticCloudElasticsearchTimeouts | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch azurerm_elastic_cloud_elasticsearch}
*/
export class ElasticCloudElasticsearch extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_elastic_cloud_elasticsearch";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a ElasticCloudElasticsearch resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ElasticCloudElasticsearch to import
  * @param importFromId The id of the existing ElasticCloudElasticsearch that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ElasticCloudElasticsearch to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_elastic_cloud_elasticsearch", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/elastic_cloud_elasticsearch azurerm_elastic_cloud_elasticsearch} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ElasticCloudElasticsearchConfig
  */
  public constructor(scope: Construct, id: string, config: ElasticCloudElasticsearchConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_elastic_cloud_elasticsearch',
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
    this._elasticCloudEmailAddress = config.elasticCloudEmailAddress;
    this._id = config.id;
    this._location = config.location;
    this._monitoringEnabled = config.monitoringEnabled;
    this._name = config.name;
    this._resourceGroupName = config.resourceGroupName;
    this._skuName = config.skuName;
    this._tags = config.tags;
    this._logs.internalValue = config.logs;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // elastic_cloud_deployment_id - computed: true, optional: false, required: false
  public get elasticCloudDeploymentId() {
    return this.getStringAttribute('elastic_cloud_deployment_id');
  }

  // elastic_cloud_email_address - computed: false, optional: false, required: true
  private _elasticCloudEmailAddress?: string; 
  public get elasticCloudEmailAddress() {
    return this.getStringAttribute('elastic_cloud_email_address');
  }
  public set elasticCloudEmailAddress(value: string) {
    this._elasticCloudEmailAddress = value;
  }
  // Temporarily expose input value. Use with caution.
  public get elasticCloudEmailAddressInput() {
    return this._elasticCloudEmailAddress;
  }

  // elastic_cloud_sso_default_url - computed: true, optional: false, required: false
  public get elasticCloudSsoDefaultUrl() {
    return this.getStringAttribute('elastic_cloud_sso_default_url');
  }

  // elastic_cloud_user_id - computed: true, optional: false, required: false
  public get elasticCloudUserId() {
    return this.getStringAttribute('elastic_cloud_user_id');
  }

  // elasticsearch_service_url - computed: true, optional: false, required: false
  public get elasticsearchServiceUrl() {
    return this.getStringAttribute('elasticsearch_service_url');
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

  // kibana_service_url - computed: true, optional: false, required: false
  public get kibanaServiceUrl() {
    return this.getStringAttribute('kibana_service_url');
  }

  // kibana_sso_uri - computed: true, optional: false, required: false
  public get kibanaSsoUri() {
    return this.getStringAttribute('kibana_sso_uri');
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

  // monitoring_enabled - computed: false, optional: true, required: false
  private _monitoringEnabled?: boolean | cdktn.IResolvable; 
  public get monitoringEnabled() {
    return this.getBooleanAttribute('monitoring_enabled');
  }
  public set monitoringEnabled(value: boolean | cdktn.IResolvable) {
    this._monitoringEnabled = value;
  }
  public resetMonitoringEnabled() {
    this._monitoringEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get monitoringEnabledInput() {
    return this._monitoringEnabled;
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

  // sku_name - computed: false, optional: false, required: true
  private _skuName?: string; 
  public get skuName() {
    return this.getStringAttribute('sku_name');
  }
  public set skuName(value: string) {
    this._skuName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get skuNameInput() {
    return this._skuName;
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

  // logs - computed: false, optional: true, required: false
  private _logs = new ElasticCloudElasticsearchLogsOutputReference(this, "logs");
  public get logs() {
    return this._logs;
  }
  public putLogs(value: ElasticCloudElasticsearchLogs) {
    this._logs.internalValue = value;
  }
  public resetLogs() {
    this._logs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logsInput() {
    return this._logs.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new ElasticCloudElasticsearchTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: ElasticCloudElasticsearchTimeouts) {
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
      elastic_cloud_email_address: cdktn.stringToTerraform(this._elasticCloudEmailAddress),
      id: cdktn.stringToTerraform(this._id),
      location: cdktn.stringToTerraform(this._location),
      monitoring_enabled: cdktn.booleanToTerraform(this._monitoringEnabled),
      name: cdktn.stringToTerraform(this._name),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      sku_name: cdktn.stringToTerraform(this._skuName),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      logs: elasticCloudElasticsearchLogsToTerraform(this._logs.internalValue),
      timeouts: elasticCloudElasticsearchTimeoutsToTerraform(this._timeouts.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      elastic_cloud_email_address: {
        value: cdktn.stringToHclTerraform(this._elasticCloudEmailAddress),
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
      location: {
        value: cdktn.stringToHclTerraform(this._location),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      monitoring_enabled: {
        value: cdktn.booleanToHclTerraform(this._monitoringEnabled),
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
      resource_group_name: {
        value: cdktn.stringToHclTerraform(this._resourceGroupName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      sku_name: {
        value: cdktn.stringToHclTerraform(this._skuName),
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
      logs: {
        value: elasticCloudElasticsearchLogsToHclTerraform(this._logs.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ElasticCloudElasticsearchLogsList",
      },
      timeouts: {
        value: elasticCloudElasticsearchTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "ElasticCloudElasticsearchTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
