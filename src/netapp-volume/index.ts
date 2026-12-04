/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface NetappVolumeConfig extends cdktn.TerraformMetaArguments {
  /**
  * While auto splitting the short term clone volume, if the parent pool does not have enough space to accommodate the volume after split, it will be automatically resized, which will lead to increased billing. To accept capacity pool size auto grow and create a short term clone volume, set the property as accepted. Can only be used in conjunction with `create_from_snapshot_resource_id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#accept_grow_capacity_pool_for_short_term_clone_split NetappVolume#accept_grow_capacity_pool_for_short_term_clone_split}
  */
  readonly acceptGrowCapacityPoolForShortTermCloneSplit?: string;
  /**
  * The name of the NetApp account in which the NetApp Pool should be created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#account_name NetappVolume#account_name}
  */
  readonly accountName: string;
  /**
  * Whether the NetApp Volume is enabled for Azure VMware Solution (AVS) datastore purpose.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#azure_vmware_data_store_enabled NetappVolume#azure_vmware_data_store_enabled}
  */
  readonly azureVmwareDataStoreEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether the large volume runs in Breakthrough Mode, placing it on dedicated capacity that delivers higher throughput and larger capacity.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#breakthrough_mode_enabled NetappVolume#breakthrough_mode_enabled}
  */
  readonly breakthroughModeEnabled?: boolean | cdktn.IResolvable;
  /**
  * Creates volume from snapshot. Following properties must be the same as the original volume where the snapshot was taken from: `protocols`, `subnet_id`, `location`, `service_level`, `resource_group_name` and `account_name`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#create_from_snapshot_resource_id NetappVolume#create_from_snapshot_resource_id}
  */
  readonly createFromSnapshotResourceId?: string;
  /**
  * The encryption key source, it can be `Microsoft.NetApp` for platform managed keys or `Microsoft.KeyVault` for customer-managed keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#encryption_key_source NetappVolume#encryption_key_source}
  */
  readonly encryptionKeySource?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#id NetappVolume#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Enable to allow Kerberos secured volumes. Requires appropriate export rules as well as the parent `azurerm_netapp_account` having a defined AD connection.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_enabled NetappVolume#kerberos_enabled}
  */
  readonly kerberosEnabled?: boolean | cdktn.IResolvable;
  /**
  * The Private Endpoint ID for Key Vault, which is required when using customer-managed keys.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#key_vault_private_endpoint_id NetappVolume#key_vault_private_endpoint_id}
  */
  readonly keyVaultPrivateEndpointId?: string;
  /**
  * Whether the volume is a large volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#large_volume_enabled NetappVolume#large_volume_enabled}
  */
  readonly largeVolumeEnabled?: boolean | cdktn.IResolvable;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#location NetappVolume#location}
  */
  readonly location: string;
  /**
  * The name of the NetApp Volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#name NetappVolume#name}
  */
  readonly name: string;
  /**
  * Which network feature to use. This is a feature in public preview and for more information about it and how to register, refer to [Configure network features for an Azure NetApp Files volume](https://learn.microsoft.com/azure/azure-netapp-files/configure-network-features).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#network_features NetappVolume#network_features}
  */
  readonly networkFeatures?: string;
  /**
  * The name of the NetApp pool in which the NetApp Volume should be created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#pool_name NetappVolume#pool_name}
  */
  readonly poolName: string;
  /**
  * The target volume protocol expressed as a list. Protocol conversion between `NFSv3` and `NFSv4.1` and vice-versa is supported without recreating the volume, however export policy rules must be updated accordingly to avoid configuration drift (e.g., when converting from `NFSv3` to `NFSv4.1`, set `nfsv3_enabled = false` and `nfsv41_enabled = true` in export policy rules). Dual protocol scenario is supported for CIFS and NFSv3, for more information, refer to [Create a dual-protocol volume for Azure NetApp Files](https://learn.microsoft.com/azure/azure-netapp-files/create-volumes-dual-protocol) document.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#protocols NetappVolume#protocols}
  */
  readonly protocols?: string[];
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#resource_group_name NetappVolume#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * Volume security style. In a dual-protocol volume, if not provided, its value will be `ntfs`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#security_style NetappVolume#security_style}
  */
  readonly securityStyle?: string;
  /**
  * The target performance of the file system.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#service_level NetappVolume#service_level}
  */
  readonly serviceLevel: string;
  /**
  * SMB3 encryption option should be used only for SMB/DualProtocol volumes. Using it for any other workloads is not supported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#smb3_protocol_encryption_enabled NetappVolume#smb3_protocol_encryption_enabled}
  */
  readonly smb3ProtocolEncryptionEnabled?: boolean | cdktn.IResolvable;
  /**
  * Enable access based enumeration setting for SMB/Dual Protocol volume. When enabled, users who do not have permission to access a shared folder or file underneath it, do not see that shared resource displayed in their environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#smb_access_based_enumeration_enabled NetappVolume#smb_access_based_enumeration_enabled}
  */
  readonly smbAccessBasedEnumerationEnabled?: boolean | cdktn.IResolvable;
  /**
  * Continuous availability option should be used only for SQL and FSLogix workloads. Using it for any other SMB workloads is not supported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#smb_continuous_availability_enabled NetappVolume#smb_continuous_availability_enabled}
  */
  readonly smbContinuousAvailabilityEnabled?: boolean | cdktn.IResolvable;
  /**
  * Enable non browsable share setting for SMB/Dual Protocol volume. When enabled, it restricts windows clients to browse the share.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#smb_non_browsable_enabled NetappVolume#smb_non_browsable_enabled}
  */
  readonly smbNonBrowsableEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether the .snapshot (NFS clients) or ~snapshot (SMB clients) path of a volume is visible.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#snapshot_directory_visible NetappVolume#snapshot_directory_visible}
  */
  readonly snapshotDirectoryVisible?: boolean | cdktn.IResolvable;
  /**
  * The maximum Storage Quota allowed for a file system in Gigabytes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#storage_quota_in_gb NetappVolume#storage_quota_in_gb}
  */
  readonly storageQuotaInGb: number;
  /**
  * The ID of the Subnet the NetApp Volume resides in, which must have the `Microsoft.NetApp/volumes` delegation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#subnet_id NetappVolume#subnet_id}
  */
  readonly subnetId: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#tags NetappVolume#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * Throughput of this volume in Mibps.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#throughput_in_mibps NetappVolume#throughput_in_mibps}
  */
  readonly throughputInMibps?: number;
  /**
  * The unix permissions for an NFS volume are accepted in a four-digit octal format. The first digit selects the set user ID (4), set group ID (2), and sticky bit (1) attributes. The second digit selects the permissions for the owner of the file: read (4), write (2), and execute (1). The third digit selects the permissions for users in the same group. The fourth digit selects the permissions for users not in the group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#unix_permissions NetappVolume#unix_permissions}
  */
  readonly unixPermissions?: string;
  /**
  * A unique file path for the volume. Used when creating mount targets.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#volume_path NetappVolume#volume_path}
  */
  readonly volumePath: string;
  /**
  * The availability zone to deploy to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#zone NetappVolume#zone}
  */
  readonly zone?: string;
  /**
  * cool_access block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#cool_access NetappVolume#cool_access}
  */
  readonly coolAccess?: NetappVolumeCoolAccess;
  /**
  * data_protection_advanced_ransomware block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#data_protection_advanced_ransomware NetappVolume#data_protection_advanced_ransomware}
  */
  readonly dataProtectionAdvancedRansomware?: NetappVolumeDataProtectionAdvancedRansomware;
  /**
  * data_protection_backup_policy block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#data_protection_backup_policy NetappVolume#data_protection_backup_policy}
  */
  readonly dataProtectionBackupPolicy?: NetappVolumeDataProtectionBackupPolicy;
  /**
  * data_protection_replication block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#data_protection_replication NetappVolume#data_protection_replication}
  */
  readonly dataProtectionReplication?: NetappVolumeDataProtectionReplication;
  /**
  * data_protection_snapshot_policy block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#data_protection_snapshot_policy NetappVolume#data_protection_snapshot_policy}
  */
  readonly dataProtectionSnapshotPolicy?: NetappVolumeDataProtectionSnapshotPolicy;
  /**
  * export_policy_rule block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#export_policy_rule NetappVolume#export_policy_rule}
  */
  readonly exportPolicyRule?: NetappVolumeExportPolicyRule[] | cdktn.IResolvable;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#timeouts NetappVolume#timeouts}
  */
  readonly timeouts?: NetappVolumeTimeouts;
}
export interface NetappVolumeMountTarget {
}

export function netappVolumeMountTargetToTerraform(struct?: NetappVolumeMountTarget): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function netappVolumeMountTargetToHclTerraform(struct?: NetappVolumeMountTarget): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class NetappVolumeMountTargetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): NetappVolumeMountTarget | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeMountTarget | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // ip_address - computed: true, optional: false, required: false
  public get ipAddress() {
    return this.getStringAttribute('ip_address');
  }

  // smb_server_fqdn - computed: true, optional: false, required: false
  public get smbServerFqdn() {
    return this.getStringAttribute('smb_server_fqdn');
  }
}

export class NetappVolumeMountTargetList extends cdktn.ComplexList {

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
  public get(index: number): NetappVolumeMountTargetOutputReference {
    return new NetappVolumeMountTargetOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface NetappVolumeCoolAccess {
  /**
  * The coolness period in days for the volume. Possible vales are between `2` and `183`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#coolness_period_in_days NetappVolume#coolness_period_in_days}
  */
  readonly coolnessPeriodInDays: number;
  /**
  * The cool access retrieval policy for the volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#retrieval_policy NetappVolume#retrieval_policy}
  */
  readonly retrievalPolicy: string;
  /**
  * The cool access tiering policy for the volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#tiering_policy NetappVolume#tiering_policy}
  */
  readonly tieringPolicy: string;
}

export function netappVolumeCoolAccessToTerraform(struct?: NetappVolumeCoolAccessOutputReference | NetappVolumeCoolAccess): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    coolness_period_in_days: cdktn.numberToTerraform(struct!.coolnessPeriodInDays),
    retrieval_policy: cdktn.stringToTerraform(struct!.retrievalPolicy),
    tiering_policy: cdktn.stringToTerraform(struct!.tieringPolicy),
  }
}


export function netappVolumeCoolAccessToHclTerraform(struct?: NetappVolumeCoolAccessOutputReference | NetappVolumeCoolAccess): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    coolness_period_in_days: {
      value: cdktn.numberToHclTerraform(struct!.coolnessPeriodInDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    retrieval_policy: {
      value: cdktn.stringToHclTerraform(struct!.retrievalPolicy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tiering_policy: {
      value: cdktn.stringToHclTerraform(struct!.tieringPolicy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappVolumeCoolAccessOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappVolumeCoolAccess | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._coolnessPeriodInDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.coolnessPeriodInDays = this._coolnessPeriodInDays;
    }
    if (this._retrievalPolicy !== undefined) {
      hasAnyValues = true;
      internalValueResult.retrievalPolicy = this._retrievalPolicy;
    }
    if (this._tieringPolicy !== undefined) {
      hasAnyValues = true;
      internalValueResult.tieringPolicy = this._tieringPolicy;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeCoolAccess | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._coolnessPeriodInDays = undefined;
      this._retrievalPolicy = undefined;
      this._tieringPolicy = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._coolnessPeriodInDays = value.coolnessPeriodInDays;
      this._retrievalPolicy = value.retrievalPolicy;
      this._tieringPolicy = value.tieringPolicy;
    }
  }

  // coolness_period_in_days - computed: false, optional: false, required: true
  private _coolnessPeriodInDays?: number; 
  public get coolnessPeriodInDays() {
    return this.getNumberAttribute('coolness_period_in_days');
  }
  public set coolnessPeriodInDays(value: number) {
    this._coolnessPeriodInDays = value;
  }
  // Temporarily expose input value. Use with caution.
  public get coolnessPeriodInDaysInput() {
    return this._coolnessPeriodInDays;
  }

  // retrieval_policy - computed: false, optional: false, required: true
  private _retrievalPolicy?: string; 
  public get retrievalPolicy() {
    return this.getStringAttribute('retrieval_policy');
  }
  public set retrievalPolicy(value: string) {
    this._retrievalPolicy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get retrievalPolicyInput() {
    return this._retrievalPolicy;
  }

  // tiering_policy - computed: false, optional: false, required: true
  private _tieringPolicy?: string; 
  public get tieringPolicy() {
    return this.getStringAttribute('tiering_policy');
  }
  public set tieringPolicy(value: string) {
    this._tieringPolicy = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tieringPolicyInput() {
    return this._tieringPolicy;
  }
}
export interface NetappVolumeDataProtectionAdvancedRansomware {
  /**
  * Enable or disable the Advanced Ransomware Protection feature.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#protection_enabled NetappVolume#protection_enabled}
  */
  readonly protectionEnabled: boolean | cdktn.IResolvable;
}

export function netappVolumeDataProtectionAdvancedRansomwareToTerraform(struct?: NetappVolumeDataProtectionAdvancedRansomwareOutputReference | NetappVolumeDataProtectionAdvancedRansomware): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    protection_enabled: cdktn.booleanToTerraform(struct!.protectionEnabled),
  }
}


export function netappVolumeDataProtectionAdvancedRansomwareToHclTerraform(struct?: NetappVolumeDataProtectionAdvancedRansomwareOutputReference | NetappVolumeDataProtectionAdvancedRansomware): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    protection_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.protectionEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappVolumeDataProtectionAdvancedRansomwareOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappVolumeDataProtectionAdvancedRansomware | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._protectionEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.protectionEnabled = this._protectionEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeDataProtectionAdvancedRansomware | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._protectionEnabled = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._protectionEnabled = value.protectionEnabled;
    }
  }

  // protection_enabled - computed: false, optional: false, required: true
  private _protectionEnabled?: boolean | cdktn.IResolvable; 
  public get protectionEnabled() {
    return this.getBooleanAttribute('protection_enabled');
  }
  public set protectionEnabled(value: boolean | cdktn.IResolvable) {
    this._protectionEnabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get protectionEnabledInput() {
    return this._protectionEnabled;
  }
}
export interface NetappVolumeDataProtectionBackupPolicy {
  /**
  * The ID of the backup policy to associate with this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#backup_policy_id NetappVolume#backup_policy_id}
  */
  readonly backupPolicyId: string;
  /**
  * The ID of the Backup Vault to associate with this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#backup_vault_id NetappVolume#backup_vault_id}
  */
  readonly backupVaultId: string;
  /**
  * If set to false, the backup policy will not be enabled on this volume, thus disabling scheduled backups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#policy_enabled NetappVolume#policy_enabled}
  */
  readonly policyEnabled?: boolean | cdktn.IResolvable;
}

export function netappVolumeDataProtectionBackupPolicyToTerraform(struct?: NetappVolumeDataProtectionBackupPolicyOutputReference | NetappVolumeDataProtectionBackupPolicy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    backup_policy_id: cdktn.stringToTerraform(struct!.backupPolicyId),
    backup_vault_id: cdktn.stringToTerraform(struct!.backupVaultId),
    policy_enabled: cdktn.booleanToTerraform(struct!.policyEnabled),
  }
}


export function netappVolumeDataProtectionBackupPolicyToHclTerraform(struct?: NetappVolumeDataProtectionBackupPolicyOutputReference | NetappVolumeDataProtectionBackupPolicy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    backup_policy_id: {
      value: cdktn.stringToHclTerraform(struct!.backupPolicyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    backup_vault_id: {
      value: cdktn.stringToHclTerraform(struct!.backupVaultId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    policy_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.policyEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappVolumeDataProtectionBackupPolicyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappVolumeDataProtectionBackupPolicy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._backupPolicyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.backupPolicyId = this._backupPolicyId;
    }
    if (this._backupVaultId !== undefined) {
      hasAnyValues = true;
      internalValueResult.backupVaultId = this._backupVaultId;
    }
    if (this._policyEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.policyEnabled = this._policyEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeDataProtectionBackupPolicy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._backupPolicyId = undefined;
      this._backupVaultId = undefined;
      this._policyEnabled = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._backupPolicyId = value.backupPolicyId;
      this._backupVaultId = value.backupVaultId;
      this._policyEnabled = value.policyEnabled;
    }
  }

  // backup_policy_id - computed: false, optional: false, required: true
  private _backupPolicyId?: string; 
  public get backupPolicyId() {
    return this.getStringAttribute('backup_policy_id');
  }
  public set backupPolicyId(value: string) {
    this._backupPolicyId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get backupPolicyIdInput() {
    return this._backupPolicyId;
  }

  // backup_vault_id - computed: false, optional: false, required: true
  private _backupVaultId?: string; 
  public get backupVaultId() {
    return this.getStringAttribute('backup_vault_id');
  }
  public set backupVaultId(value: string) {
    this._backupVaultId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get backupVaultIdInput() {
    return this._backupVaultId;
  }

  // policy_enabled - computed: false, optional: true, required: false
  private _policyEnabled?: boolean | cdktn.IResolvable; 
  public get policyEnabled() {
    return this.getBooleanAttribute('policy_enabled');
  }
  public set policyEnabled(value: boolean | cdktn.IResolvable) {
    this._policyEnabled = value;
  }
  public resetPolicyEnabled() {
    this._policyEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get policyEnabledInput() {
    return this._policyEnabled;
  }
}
export interface NetappVolumeDataProtectionReplication {
  /**
  * The endpoint type, default value is `dst` for destination.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#endpoint_type NetappVolume#endpoint_type}
  */
  readonly endpointType?: string;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#remote_volume_location NetappVolume#remote_volume_location}
  */
  readonly remoteVolumeLocation: string;
  /**
  * Resource ID of the primary volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#remote_volume_resource_id NetappVolume#remote_volume_resource_id}
  */
  readonly remoteVolumeResourceId: string;
  /**
  * Replication frequency.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#replication_frequency NetappVolume#replication_frequency}
  */
  readonly replicationFrequency: string;
}

export function netappVolumeDataProtectionReplicationToTerraform(struct?: NetappVolumeDataProtectionReplicationOutputReference | NetappVolumeDataProtectionReplication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    endpoint_type: cdktn.stringToTerraform(struct!.endpointType),
    remote_volume_location: cdktn.stringToTerraform(struct!.remoteVolumeLocation),
    remote_volume_resource_id: cdktn.stringToTerraform(struct!.remoteVolumeResourceId),
    replication_frequency: cdktn.stringToTerraform(struct!.replicationFrequency),
  }
}


export function netappVolumeDataProtectionReplicationToHclTerraform(struct?: NetappVolumeDataProtectionReplicationOutputReference | NetappVolumeDataProtectionReplication): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    endpoint_type: {
      value: cdktn.stringToHclTerraform(struct!.endpointType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    remote_volume_location: {
      value: cdktn.stringToHclTerraform(struct!.remoteVolumeLocation),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    remote_volume_resource_id: {
      value: cdktn.stringToHclTerraform(struct!.remoteVolumeResourceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    replication_frequency: {
      value: cdktn.stringToHclTerraform(struct!.replicationFrequency),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappVolumeDataProtectionReplicationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappVolumeDataProtectionReplication | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._endpointType !== undefined) {
      hasAnyValues = true;
      internalValueResult.endpointType = this._endpointType;
    }
    if (this._remoteVolumeLocation !== undefined) {
      hasAnyValues = true;
      internalValueResult.remoteVolumeLocation = this._remoteVolumeLocation;
    }
    if (this._remoteVolumeResourceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.remoteVolumeResourceId = this._remoteVolumeResourceId;
    }
    if (this._replicationFrequency !== undefined) {
      hasAnyValues = true;
      internalValueResult.replicationFrequency = this._replicationFrequency;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeDataProtectionReplication | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._endpointType = undefined;
      this._remoteVolumeLocation = undefined;
      this._remoteVolumeResourceId = undefined;
      this._replicationFrequency = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._endpointType = value.endpointType;
      this._remoteVolumeLocation = value.remoteVolumeLocation;
      this._remoteVolumeResourceId = value.remoteVolumeResourceId;
      this._replicationFrequency = value.replicationFrequency;
    }
  }

  // endpoint_type - computed: false, optional: true, required: false
  private _endpointType?: string; 
  public get endpointType() {
    return this.getStringAttribute('endpoint_type');
  }
  public set endpointType(value: string) {
    this._endpointType = value;
  }
  public resetEndpointType() {
    this._endpointType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get endpointTypeInput() {
    return this._endpointType;
  }

  // remote_volume_location - computed: false, optional: false, required: true
  private _remoteVolumeLocation?: string; 
  public get remoteVolumeLocation() {
    return this.getStringAttribute('remote_volume_location');
  }
  public set remoteVolumeLocation(value: string) {
    this._remoteVolumeLocation = value;
  }
  // Temporarily expose input value. Use with caution.
  public get remoteVolumeLocationInput() {
    return this._remoteVolumeLocation;
  }

  // remote_volume_resource_id - computed: false, optional: false, required: true
  private _remoteVolumeResourceId?: string; 
  public get remoteVolumeResourceId() {
    return this.getStringAttribute('remote_volume_resource_id');
  }
  public set remoteVolumeResourceId(value: string) {
    this._remoteVolumeResourceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get remoteVolumeResourceIdInput() {
    return this._remoteVolumeResourceId;
  }

  // replication_frequency - computed: false, optional: false, required: true
  private _replicationFrequency?: string; 
  public get replicationFrequency() {
    return this.getStringAttribute('replication_frequency');
  }
  public set replicationFrequency(value: string) {
    this._replicationFrequency = value;
  }
  // Temporarily expose input value. Use with caution.
  public get replicationFrequencyInput() {
    return this._replicationFrequency;
  }
}
export interface NetappVolumeDataProtectionSnapshotPolicy {
  /**
  * Resource ID of the snapshot policy to apply to the volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#snapshot_policy_id NetappVolume#snapshot_policy_id}
  */
  readonly snapshotPolicyId: string;
}

export function netappVolumeDataProtectionSnapshotPolicyToTerraform(struct?: NetappVolumeDataProtectionSnapshotPolicyOutputReference | NetappVolumeDataProtectionSnapshotPolicy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    snapshot_policy_id: cdktn.stringToTerraform(struct!.snapshotPolicyId),
  }
}


export function netappVolumeDataProtectionSnapshotPolicyToHclTerraform(struct?: NetappVolumeDataProtectionSnapshotPolicyOutputReference | NetappVolumeDataProtectionSnapshotPolicy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    snapshot_policy_id: {
      value: cdktn.stringToHclTerraform(struct!.snapshotPolicyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappVolumeDataProtectionSnapshotPolicyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappVolumeDataProtectionSnapshotPolicy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._snapshotPolicyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.snapshotPolicyId = this._snapshotPolicyId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeDataProtectionSnapshotPolicy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._snapshotPolicyId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._snapshotPolicyId = value.snapshotPolicyId;
    }
  }

  // snapshot_policy_id - computed: false, optional: false, required: true
  private _snapshotPolicyId?: string; 
  public get snapshotPolicyId() {
    return this.getStringAttribute('snapshot_policy_id');
  }
  public set snapshotPolicyId(value: string) {
    this._snapshotPolicyId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get snapshotPolicyIdInput() {
    return this._snapshotPolicyId;
  }
}
export interface NetappVolumeExportPolicyRule {
  /**
  * A list of allowed clients IPv4 addresses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#allowed_clients NetappVolume#allowed_clients}
  */
  readonly allowedClients: string[];
  /**
  * Whether Kerberos 5 read-only access is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_5_read_only_enabled NetappVolume#kerberos_5_read_only_enabled}
  */
  readonly kerberos5ReadOnlyEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether Kerberos 5 read/write is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_5_read_write_enabled NetappVolume#kerberos_5_read_write_enabled}
  */
  readonly kerberos5ReadWriteEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether Kerberos 5i read-only is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_5i_read_only_enabled NetappVolume#kerberos_5i_read_only_enabled}
  */
  readonly kerberos5IReadOnlyEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether Kerberos 5i read/write is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_5i_read_write_enabled NetappVolume#kerberos_5i_read_write_enabled}
  */
  readonly kerberos5IReadWriteEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether Kerberos 5p read-only is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_5p_read_only_enabled NetappVolume#kerberos_5p_read_only_enabled}
  */
  readonly kerberos5PReadOnlyEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether Kerberos 5p read/write is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#kerberos_5p_read_write_enabled NetappVolume#kerberos_5p_read_write_enabled}
  */
  readonly kerberos5PReadWriteEnabled?: boolean | cdktn.IResolvable;
  /**
  * A list of allowed protocols. Only a single element is supported at this time.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#protocol NetappVolume#protocol}
  */
  readonly protocol?: string[];
  /**
  * Whether root access is permitted to this volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#root_access_enabled NetappVolume#root_access_enabled}
  */
  readonly rootAccessEnabled?: boolean | cdktn.IResolvable;
  /**
  * The index number of the rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#rule_index NetappVolume#rule_index}
  */
  readonly ruleIndex: number;
  /**
  * Whether the unix filesystem is read-only.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#unix_read_only NetappVolume#unix_read_only}
  */
  readonly unixReadOnly?: boolean | cdktn.IResolvable;
  /**
  * Whether the unix filesystem is read-write.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#unix_read_write NetappVolume#unix_read_write}
  */
  readonly unixReadWrite?: boolean | cdktn.IResolvable;
}

export function netappVolumeExportPolicyRuleToTerraform(struct?: NetappVolumeExportPolicyRule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    allowed_clients: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedClients),
    kerberos_5_read_only_enabled: cdktn.booleanToTerraform(struct!.kerberos5ReadOnlyEnabled),
    kerberos_5_read_write_enabled: cdktn.booleanToTerraform(struct!.kerberos5ReadWriteEnabled),
    kerberos_5i_read_only_enabled: cdktn.booleanToTerraform(struct!.kerberos5IReadOnlyEnabled),
    kerberos_5i_read_write_enabled: cdktn.booleanToTerraform(struct!.kerberos5IReadWriteEnabled),
    kerberos_5p_read_only_enabled: cdktn.booleanToTerraform(struct!.kerberos5PReadOnlyEnabled),
    kerberos_5p_read_write_enabled: cdktn.booleanToTerraform(struct!.kerberos5PReadWriteEnabled),
    protocol: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.protocol),
    root_access_enabled: cdktn.booleanToTerraform(struct!.rootAccessEnabled),
    rule_index: cdktn.numberToTerraform(struct!.ruleIndex),
    unix_read_only: cdktn.booleanToTerraform(struct!.unixReadOnly),
    unix_read_write: cdktn.booleanToTerraform(struct!.unixReadWrite),
  }
}


export function netappVolumeExportPolicyRuleToHclTerraform(struct?: NetappVolumeExportPolicyRule | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    allowed_clients: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedClients),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    kerberos_5_read_only_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.kerberos5ReadOnlyEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    kerberos_5_read_write_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.kerberos5ReadWriteEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    kerberos_5i_read_only_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.kerberos5IReadOnlyEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    kerberos_5i_read_write_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.kerberos5IReadWriteEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    kerberos_5p_read_only_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.kerberos5PReadOnlyEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    kerberos_5p_read_write_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.kerberos5PReadWriteEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    protocol: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.protocol),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    root_access_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.rootAccessEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    rule_index: {
      value: cdktn.numberToHclTerraform(struct!.ruleIndex),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    unix_read_only: {
      value: cdktn.booleanToHclTerraform(struct!.unixReadOnly),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    unix_read_write: {
      value: cdktn.booleanToHclTerraform(struct!.unixReadWrite),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappVolumeExportPolicyRuleOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): NetappVolumeExportPolicyRule | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowedClients !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedClients = this._allowedClients;
    }
    if (this._kerberos5ReadOnlyEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberos5ReadOnlyEnabled = this._kerberos5ReadOnlyEnabled;
    }
    if (this._kerberos5ReadWriteEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberos5ReadWriteEnabled = this._kerberos5ReadWriteEnabled;
    }
    if (this._kerberos5IReadOnlyEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberos5IReadOnlyEnabled = this._kerberos5IReadOnlyEnabled;
    }
    if (this._kerberos5IReadWriteEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberos5IReadWriteEnabled = this._kerberos5IReadWriteEnabled;
    }
    if (this._kerberos5PReadOnlyEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberos5PReadOnlyEnabled = this._kerberos5PReadOnlyEnabled;
    }
    if (this._kerberos5PReadWriteEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberos5PReadWriteEnabled = this._kerberos5PReadWriteEnabled;
    }
    if (this._protocol !== undefined) {
      hasAnyValues = true;
      internalValueResult.protocol = this._protocol;
    }
    if (this._rootAccessEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.rootAccessEnabled = this._rootAccessEnabled;
    }
    if (this._ruleIndex !== undefined) {
      hasAnyValues = true;
      internalValueResult.ruleIndex = this._ruleIndex;
    }
    if (this._unixReadOnly !== undefined) {
      hasAnyValues = true;
      internalValueResult.unixReadOnly = this._unixReadOnly;
    }
    if (this._unixReadWrite !== undefined) {
      hasAnyValues = true;
      internalValueResult.unixReadWrite = this._unixReadWrite;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappVolumeExportPolicyRule | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowedClients = undefined;
      this._kerberos5ReadOnlyEnabled = undefined;
      this._kerberos5ReadWriteEnabled = undefined;
      this._kerberos5IReadOnlyEnabled = undefined;
      this._kerberos5IReadWriteEnabled = undefined;
      this._kerberos5PReadOnlyEnabled = undefined;
      this._kerberos5PReadWriteEnabled = undefined;
      this._protocol = undefined;
      this._rootAccessEnabled = undefined;
      this._ruleIndex = undefined;
      this._unixReadOnly = undefined;
      this._unixReadWrite = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowedClients = value.allowedClients;
      this._kerberos5ReadOnlyEnabled = value.kerberos5ReadOnlyEnabled;
      this._kerberos5ReadWriteEnabled = value.kerberos5ReadWriteEnabled;
      this._kerberos5IReadOnlyEnabled = value.kerberos5IReadOnlyEnabled;
      this._kerberos5IReadWriteEnabled = value.kerberos5IReadWriteEnabled;
      this._kerberos5PReadOnlyEnabled = value.kerberos5PReadOnlyEnabled;
      this._kerberos5PReadWriteEnabled = value.kerberos5PReadWriteEnabled;
      this._protocol = value.protocol;
      this._rootAccessEnabled = value.rootAccessEnabled;
      this._ruleIndex = value.ruleIndex;
      this._unixReadOnly = value.unixReadOnly;
      this._unixReadWrite = value.unixReadWrite;
    }
  }

  // allowed_clients - computed: false, optional: false, required: true
  private _allowedClients?: string[]; 
  public get allowedClients() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_clients'));
  }
  public set allowedClients(value: string[]) {
    this._allowedClients = value;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedClientsInput() {
    return this._allowedClients;
  }

  // kerberos_5_read_only_enabled - computed: false, optional: true, required: false
  private _kerberos5ReadOnlyEnabled?: boolean | cdktn.IResolvable; 
  public get kerberos5ReadOnlyEnabled() {
    return this.getBooleanAttribute('kerberos_5_read_only_enabled');
  }
  public set kerberos5ReadOnlyEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberos5ReadOnlyEnabled = value;
  }
  public resetKerberos5ReadOnlyEnabled() {
    this._kerberos5ReadOnlyEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberos5ReadOnlyEnabledInput() {
    return this._kerberos5ReadOnlyEnabled;
  }

  // kerberos_5_read_write_enabled - computed: false, optional: true, required: false
  private _kerberos5ReadWriteEnabled?: boolean | cdktn.IResolvable; 
  public get kerberos5ReadWriteEnabled() {
    return this.getBooleanAttribute('kerberos_5_read_write_enabled');
  }
  public set kerberos5ReadWriteEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberos5ReadWriteEnabled = value;
  }
  public resetKerberos5ReadWriteEnabled() {
    this._kerberos5ReadWriteEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberos5ReadWriteEnabledInput() {
    return this._kerberos5ReadWriteEnabled;
  }

  // kerberos_5i_read_only_enabled - computed: false, optional: true, required: false
  private _kerberos5IReadOnlyEnabled?: boolean | cdktn.IResolvable; 
  public get kerberos5IReadOnlyEnabled() {
    return this.getBooleanAttribute('kerberos_5i_read_only_enabled');
  }
  public set kerberos5IReadOnlyEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberos5IReadOnlyEnabled = value;
  }
  public resetKerberos5IReadOnlyEnabled() {
    this._kerberos5IReadOnlyEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberos5IReadOnlyEnabledInput() {
    return this._kerberos5IReadOnlyEnabled;
  }

  // kerberos_5i_read_write_enabled - computed: false, optional: true, required: false
  private _kerberos5IReadWriteEnabled?: boolean | cdktn.IResolvable; 
  public get kerberos5IReadWriteEnabled() {
    return this.getBooleanAttribute('kerberos_5i_read_write_enabled');
  }
  public set kerberos5IReadWriteEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberos5IReadWriteEnabled = value;
  }
  public resetKerberos5IReadWriteEnabled() {
    this._kerberos5IReadWriteEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberos5IReadWriteEnabledInput() {
    return this._kerberos5IReadWriteEnabled;
  }

  // kerberos_5p_read_only_enabled - computed: false, optional: true, required: false
  private _kerberos5PReadOnlyEnabled?: boolean | cdktn.IResolvable; 
  public get kerberos5PReadOnlyEnabled() {
    return this.getBooleanAttribute('kerberos_5p_read_only_enabled');
  }
  public set kerberos5PReadOnlyEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberos5PReadOnlyEnabled = value;
  }
  public resetKerberos5PReadOnlyEnabled() {
    this._kerberos5PReadOnlyEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberos5PReadOnlyEnabledInput() {
    return this._kerberos5PReadOnlyEnabled;
  }

  // kerberos_5p_read_write_enabled - computed: false, optional: true, required: false
  private _kerberos5PReadWriteEnabled?: boolean | cdktn.IResolvable; 
  public get kerberos5PReadWriteEnabled() {
    return this.getBooleanAttribute('kerberos_5p_read_write_enabled');
  }
  public set kerberos5PReadWriteEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberos5PReadWriteEnabled = value;
  }
  public resetKerberos5PReadWriteEnabled() {
    this._kerberos5PReadWriteEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberos5PReadWriteEnabledInput() {
    return this._kerberos5PReadWriteEnabled;
  }

  // protocol - computed: false, optional: true, required: false
  private _protocol?: string[]; 
  public get protocol() {
    return this.getListAttribute('protocol');
  }
  public set protocol(value: string[]) {
    this._protocol = value;
  }
  public resetProtocol() {
    this._protocol = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get protocolInput() {
    return this._protocol;
  }

  // root_access_enabled - computed: false, optional: true, required: false
  private _rootAccessEnabled?: boolean | cdktn.IResolvable; 
  public get rootAccessEnabled() {
    return this.getBooleanAttribute('root_access_enabled');
  }
  public set rootAccessEnabled(value: boolean | cdktn.IResolvable) {
    this._rootAccessEnabled = value;
  }
  public resetRootAccessEnabled() {
    this._rootAccessEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rootAccessEnabledInput() {
    return this._rootAccessEnabled;
  }

  // rule_index - computed: false, optional: false, required: true
  private _ruleIndex?: number; 
  public get ruleIndex() {
    return this.getNumberAttribute('rule_index');
  }
  public set ruleIndex(value: number) {
    this._ruleIndex = value;
  }
  // Temporarily expose input value. Use with caution.
  public get ruleIndexInput() {
    return this._ruleIndex;
  }

  // unix_read_only - computed: false, optional: true, required: false
  private _unixReadOnly?: boolean | cdktn.IResolvable; 
  public get unixReadOnly() {
    return this.getBooleanAttribute('unix_read_only');
  }
  public set unixReadOnly(value: boolean | cdktn.IResolvable) {
    this._unixReadOnly = value;
  }
  public resetUnixReadOnly() {
    this._unixReadOnly = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get unixReadOnlyInput() {
    return this._unixReadOnly;
  }

  // unix_read_write - computed: false, optional: true, required: false
  private _unixReadWrite?: boolean | cdktn.IResolvable; 
  public get unixReadWrite() {
    return this.getBooleanAttribute('unix_read_write');
  }
  public set unixReadWrite(value: boolean | cdktn.IResolvable) {
    this._unixReadWrite = value;
  }
  public resetUnixReadWrite() {
    this._unixReadWrite = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get unixReadWriteInput() {
    return this._unixReadWrite;
  }
}

export class NetappVolumeExportPolicyRuleList extends cdktn.ComplexList {
  public internalValue? : NetappVolumeExportPolicyRule[] | cdktn.IResolvable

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
  public get(index: number): NetappVolumeExportPolicyRuleOutputReference {
    return new NetappVolumeExportPolicyRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface NetappVolumeTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#create NetappVolume#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#delete NetappVolume#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#read NetappVolume#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#update NetappVolume#update}
  */
  readonly update?: string;
}

export function netappVolumeTimeoutsToTerraform(struct?: NetappVolumeTimeouts | cdktn.IResolvable): any {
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


export function netappVolumeTimeoutsToHclTerraform(struct?: NetappVolumeTimeouts | cdktn.IResolvable): any {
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

export class NetappVolumeTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): NetappVolumeTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: NetappVolumeTimeouts | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume azurerm_netapp_volume}
*/
export class NetappVolume extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_netapp_volume";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a NetappVolume resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the NetappVolume to import
  * @param importFromId The id of the existing NetappVolume that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the NetappVolume to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_netapp_volume", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_volume azurerm_netapp_volume} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options NetappVolumeConfig
  */
  public constructor(scope: Construct, id: string, config: NetappVolumeConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_netapp_volume',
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
    this._acceptGrowCapacityPoolForShortTermCloneSplit = config.acceptGrowCapacityPoolForShortTermCloneSplit;
    this._accountName = config.accountName;
    this._azureVmwareDataStoreEnabled = config.azureVmwareDataStoreEnabled;
    this._breakthroughModeEnabled = config.breakthroughModeEnabled;
    this._createFromSnapshotResourceId = config.createFromSnapshotResourceId;
    this._encryptionKeySource = config.encryptionKeySource;
    this._id = config.id;
    this._kerberosEnabled = config.kerberosEnabled;
    this._keyVaultPrivateEndpointId = config.keyVaultPrivateEndpointId;
    this._largeVolumeEnabled = config.largeVolumeEnabled;
    this._location = config.location;
    this._name = config.name;
    this._networkFeatures = config.networkFeatures;
    this._poolName = config.poolName;
    this._protocols = config.protocols;
    this._resourceGroupName = config.resourceGroupName;
    this._securityStyle = config.securityStyle;
    this._serviceLevel = config.serviceLevel;
    this._smb3ProtocolEncryptionEnabled = config.smb3ProtocolEncryptionEnabled;
    this._smbAccessBasedEnumerationEnabled = config.smbAccessBasedEnumerationEnabled;
    this._smbContinuousAvailabilityEnabled = config.smbContinuousAvailabilityEnabled;
    this._smbNonBrowsableEnabled = config.smbNonBrowsableEnabled;
    this._snapshotDirectoryVisible = config.snapshotDirectoryVisible;
    this._storageQuotaInGb = config.storageQuotaInGb;
    this._subnetId = config.subnetId;
    this._tags = config.tags;
    this._throughputInMibps = config.throughputInMibps;
    this._unixPermissions = config.unixPermissions;
    this._volumePath = config.volumePath;
    this._zone = config.zone;
    this._coolAccess.internalValue = config.coolAccess;
    this._dataProtectionAdvancedRansomware.internalValue = config.dataProtectionAdvancedRansomware;
    this._dataProtectionBackupPolicy.internalValue = config.dataProtectionBackupPolicy;
    this._dataProtectionReplication.internalValue = config.dataProtectionReplication;
    this._dataProtectionSnapshotPolicy.internalValue = config.dataProtectionSnapshotPolicy;
    this._exportPolicyRule.internalValue = config.exportPolicyRule;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // accept_grow_capacity_pool_for_short_term_clone_split - computed: false, optional: true, required: false
  private _acceptGrowCapacityPoolForShortTermCloneSplit?: string; 
  public get acceptGrowCapacityPoolForShortTermCloneSplit() {
    return this.getStringAttribute('accept_grow_capacity_pool_for_short_term_clone_split');
  }
  public set acceptGrowCapacityPoolForShortTermCloneSplit(value: string) {
    this._acceptGrowCapacityPoolForShortTermCloneSplit = value;
  }
  public resetAcceptGrowCapacityPoolForShortTermCloneSplit() {
    this._acceptGrowCapacityPoolForShortTermCloneSplit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get acceptGrowCapacityPoolForShortTermCloneSplitInput() {
    return this._acceptGrowCapacityPoolForShortTermCloneSplit;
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

  // azure_vmware_data_store_enabled - computed: false, optional: true, required: false
  private _azureVmwareDataStoreEnabled?: boolean | cdktn.IResolvable; 
  public get azureVmwareDataStoreEnabled() {
    return this.getBooleanAttribute('azure_vmware_data_store_enabled');
  }
  public set azureVmwareDataStoreEnabled(value: boolean | cdktn.IResolvable) {
    this._azureVmwareDataStoreEnabled = value;
  }
  public resetAzureVmwareDataStoreEnabled() {
    this._azureVmwareDataStoreEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureVmwareDataStoreEnabledInput() {
    return this._azureVmwareDataStoreEnabled;
  }

  // breakthrough_mode_enabled - computed: false, optional: true, required: false
  private _breakthroughModeEnabled?: boolean | cdktn.IResolvable; 
  public get breakthroughModeEnabled() {
    return this.getBooleanAttribute('breakthrough_mode_enabled');
  }
  public set breakthroughModeEnabled(value: boolean | cdktn.IResolvable) {
    this._breakthroughModeEnabled = value;
  }
  public resetBreakthroughModeEnabled() {
    this._breakthroughModeEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get breakthroughModeEnabledInput() {
    return this._breakthroughModeEnabled;
  }

  // create_from_snapshot_resource_id - computed: false, optional: true, required: false
  private _createFromSnapshotResourceId?: string; 
  public get createFromSnapshotResourceId() {
    return this.getStringAttribute('create_from_snapshot_resource_id');
  }
  public set createFromSnapshotResourceId(value: string) {
    this._createFromSnapshotResourceId = value;
  }
  public resetCreateFromSnapshotResourceId() {
    this._createFromSnapshotResourceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get createFromSnapshotResourceIdInput() {
    return this._createFromSnapshotResourceId;
  }

  // encryption_key_source - computed: true, optional: true, required: false
  private _encryptionKeySource?: string; 
  public get encryptionKeySource() {
    return this.getStringAttribute('encryption_key_source');
  }
  public set encryptionKeySource(value: string) {
    this._encryptionKeySource = value;
  }
  public resetEncryptionKeySource() {
    this._encryptionKeySource = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encryptionKeySourceInput() {
    return this._encryptionKeySource;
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

  // kerberos_enabled - computed: false, optional: true, required: false
  private _kerberosEnabled?: boolean | cdktn.IResolvable; 
  public get kerberosEnabled() {
    return this.getBooleanAttribute('kerberos_enabled');
  }
  public set kerberosEnabled(value: boolean | cdktn.IResolvable) {
    this._kerberosEnabled = value;
  }
  public resetKerberosEnabled() {
    this._kerberosEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberosEnabledInput() {
    return this._kerberosEnabled;
  }

  // key_vault_private_endpoint_id - computed: true, optional: true, required: false
  private _keyVaultPrivateEndpointId?: string; 
  public get keyVaultPrivateEndpointId() {
    return this.getStringAttribute('key_vault_private_endpoint_id');
  }
  public set keyVaultPrivateEndpointId(value: string) {
    this._keyVaultPrivateEndpointId = value;
  }
  public resetKeyVaultPrivateEndpointId() {
    this._keyVaultPrivateEndpointId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyVaultPrivateEndpointIdInput() {
    return this._keyVaultPrivateEndpointId;
  }

  // large_volume_enabled - computed: false, optional: true, required: false
  private _largeVolumeEnabled?: boolean | cdktn.IResolvable; 
  public get largeVolumeEnabled() {
    return this.getBooleanAttribute('large_volume_enabled');
  }
  public set largeVolumeEnabled(value: boolean | cdktn.IResolvable) {
    this._largeVolumeEnabled = value;
  }
  public resetLargeVolumeEnabled() {
    this._largeVolumeEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get largeVolumeEnabledInput() {
    return this._largeVolumeEnabled;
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

  // mount_target - computed: true, optional: false, required: false
  private _mountTarget = new NetappVolumeMountTargetList(this, "mount_target", false);
  public get mountTarget() {
    return this._mountTarget;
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

  // network_features - computed: true, optional: true, required: false
  private _networkFeatures?: string; 
  public get networkFeatures() {
    return this.getStringAttribute('network_features');
  }
  public set networkFeatures(value: string) {
    this._networkFeatures = value;
  }
  public resetNetworkFeatures() {
    this._networkFeatures = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get networkFeaturesInput() {
    return this._networkFeatures;
  }

  // pool_name - computed: false, optional: false, required: true
  private _poolName?: string; 
  public get poolName() {
    return this.getStringAttribute('pool_name');
  }
  public set poolName(value: string) {
    this._poolName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get poolNameInput() {
    return this._poolName;
  }

  // protocols - computed: true, optional: true, required: false
  private _protocols?: string[]; 
  public get protocols() {
    return cdktn.Fn.tolist(this.getListAttribute('protocols'));
  }
  public set protocols(value: string[]) {
    this._protocols = value;
  }
  public resetProtocols() {
    this._protocols = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get protocolsInput() {
    return this._protocols;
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

  // security_style - computed: true, optional: true, required: false
  private _securityStyle?: string; 
  public get securityStyle() {
    return this.getStringAttribute('security_style');
  }
  public set securityStyle(value: string) {
    this._securityStyle = value;
  }
  public resetSecurityStyle() {
    this._securityStyle = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityStyleInput() {
    return this._securityStyle;
  }

  // service_level - computed: false, optional: false, required: true
  private _serviceLevel?: string; 
  public get serviceLevel() {
    return this.getStringAttribute('service_level');
  }
  public set serviceLevel(value: string) {
    this._serviceLevel = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceLevelInput() {
    return this._serviceLevel;
  }

  // smb3_protocol_encryption_enabled - computed: false, optional: true, required: false
  private _smb3ProtocolEncryptionEnabled?: boolean | cdktn.IResolvable; 
  public get smb3ProtocolEncryptionEnabled() {
    return this.getBooleanAttribute('smb3_protocol_encryption_enabled');
  }
  public set smb3ProtocolEncryptionEnabled(value: boolean | cdktn.IResolvable) {
    this._smb3ProtocolEncryptionEnabled = value;
  }
  public resetSmb3ProtocolEncryptionEnabled() {
    this._smb3ProtocolEncryptionEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get smb3ProtocolEncryptionEnabledInput() {
    return this._smb3ProtocolEncryptionEnabled;
  }

  // smb_access_based_enumeration_enabled - computed: false, optional: true, required: false
  private _smbAccessBasedEnumerationEnabled?: boolean | cdktn.IResolvable; 
  public get smbAccessBasedEnumerationEnabled() {
    return this.getBooleanAttribute('smb_access_based_enumeration_enabled');
  }
  public set smbAccessBasedEnumerationEnabled(value: boolean | cdktn.IResolvable) {
    this._smbAccessBasedEnumerationEnabled = value;
  }
  public resetSmbAccessBasedEnumerationEnabled() {
    this._smbAccessBasedEnumerationEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get smbAccessBasedEnumerationEnabledInput() {
    return this._smbAccessBasedEnumerationEnabled;
  }

  // smb_continuous_availability_enabled - computed: false, optional: true, required: false
  private _smbContinuousAvailabilityEnabled?: boolean | cdktn.IResolvable; 
  public get smbContinuousAvailabilityEnabled() {
    return this.getBooleanAttribute('smb_continuous_availability_enabled');
  }
  public set smbContinuousAvailabilityEnabled(value: boolean | cdktn.IResolvable) {
    this._smbContinuousAvailabilityEnabled = value;
  }
  public resetSmbContinuousAvailabilityEnabled() {
    this._smbContinuousAvailabilityEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get smbContinuousAvailabilityEnabledInput() {
    return this._smbContinuousAvailabilityEnabled;
  }

  // smb_non_browsable_enabled - computed: false, optional: true, required: false
  private _smbNonBrowsableEnabled?: boolean | cdktn.IResolvable; 
  public get smbNonBrowsableEnabled() {
    return this.getBooleanAttribute('smb_non_browsable_enabled');
  }
  public set smbNonBrowsableEnabled(value: boolean | cdktn.IResolvable) {
    this._smbNonBrowsableEnabled = value;
  }
  public resetSmbNonBrowsableEnabled() {
    this._smbNonBrowsableEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get smbNonBrowsableEnabledInput() {
    return this._smbNonBrowsableEnabled;
  }

  // snapshot_directory_visible - computed: false, optional: true, required: false
  private _snapshotDirectoryVisible?: boolean | cdktn.IResolvable; 
  public get snapshotDirectoryVisible() {
    return this.getBooleanAttribute('snapshot_directory_visible');
  }
  public set snapshotDirectoryVisible(value: boolean | cdktn.IResolvable) {
    this._snapshotDirectoryVisible = value;
  }
  public resetSnapshotDirectoryVisible() {
    this._snapshotDirectoryVisible = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get snapshotDirectoryVisibleInput() {
    return this._snapshotDirectoryVisible;
  }

  // storage_quota_in_gb - computed: false, optional: false, required: true
  private _storageQuotaInGb?: number; 
  public get storageQuotaInGb() {
    return this.getNumberAttribute('storage_quota_in_gb');
  }
  public set storageQuotaInGb(value: number) {
    this._storageQuotaInGb = value;
  }
  // Temporarily expose input value. Use with caution.
  public get storageQuotaInGbInput() {
    return this._storageQuotaInGb;
  }

  // subnet_id - computed: false, optional: false, required: true
  private _subnetId?: string; 
  public get subnetId() {
    return this.getStringAttribute('subnet_id');
  }
  public set subnetId(value: string) {
    this._subnetId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get subnetIdInput() {
    return this._subnetId;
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

  // throughput_in_mibps - computed: true, optional: true, required: false
  private _throughputInMibps?: number; 
  public get throughputInMibps() {
    return this.getNumberAttribute('throughput_in_mibps');
  }
  public set throughputInMibps(value: number) {
    this._throughputInMibps = value;
  }
  public resetThroughputInMibps() {
    this._throughputInMibps = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get throughputInMibpsInput() {
    return this._throughputInMibps;
  }

  // unix_permissions - computed: true, optional: true, required: false
  private _unixPermissions?: string; 
  public get unixPermissions() {
    return this.getStringAttribute('unix_permissions');
  }
  public set unixPermissions(value: string) {
    this._unixPermissions = value;
  }
  public resetUnixPermissions() {
    this._unixPermissions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get unixPermissionsInput() {
    return this._unixPermissions;
  }

  // volume_path - computed: false, optional: false, required: true
  private _volumePath?: string; 
  public get volumePath() {
    return this.getStringAttribute('volume_path');
  }
  public set volumePath(value: string) {
    this._volumePath = value;
  }
  // Temporarily expose input value. Use with caution.
  public get volumePathInput() {
    return this._volumePath;
  }

  // zone - computed: false, optional: true, required: false
  private _zone?: string; 
  public get zone() {
    return this.getStringAttribute('zone');
  }
  public set zone(value: string) {
    this._zone = value;
  }
  public resetZone() {
    this._zone = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get zoneInput() {
    return this._zone;
  }

  // cool_access - computed: false, optional: true, required: false
  private _coolAccess = new NetappVolumeCoolAccessOutputReference(this, "cool_access");
  public get coolAccess() {
    return this._coolAccess;
  }
  public putCoolAccess(value: NetappVolumeCoolAccess) {
    this._coolAccess.internalValue = value;
  }
  public resetCoolAccess() {
    this._coolAccess.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get coolAccessInput() {
    return this._coolAccess.internalValue;
  }

  // data_protection_advanced_ransomware - computed: false, optional: true, required: false
  private _dataProtectionAdvancedRansomware = new NetappVolumeDataProtectionAdvancedRansomwareOutputReference(this, "data_protection_advanced_ransomware");
  public get dataProtectionAdvancedRansomware() {
    return this._dataProtectionAdvancedRansomware;
  }
  public putDataProtectionAdvancedRansomware(value: NetappVolumeDataProtectionAdvancedRansomware) {
    this._dataProtectionAdvancedRansomware.internalValue = value;
  }
  public resetDataProtectionAdvancedRansomware() {
    this._dataProtectionAdvancedRansomware.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataProtectionAdvancedRansomwareInput() {
    return this._dataProtectionAdvancedRansomware.internalValue;
  }

  // data_protection_backup_policy - computed: false, optional: true, required: false
  private _dataProtectionBackupPolicy = new NetappVolumeDataProtectionBackupPolicyOutputReference(this, "data_protection_backup_policy");
  public get dataProtectionBackupPolicy() {
    return this._dataProtectionBackupPolicy;
  }
  public putDataProtectionBackupPolicy(value: NetappVolumeDataProtectionBackupPolicy) {
    this._dataProtectionBackupPolicy.internalValue = value;
  }
  public resetDataProtectionBackupPolicy() {
    this._dataProtectionBackupPolicy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataProtectionBackupPolicyInput() {
    return this._dataProtectionBackupPolicy.internalValue;
  }

  // data_protection_replication - computed: false, optional: true, required: false
  private _dataProtectionReplication = new NetappVolumeDataProtectionReplicationOutputReference(this, "data_protection_replication");
  public get dataProtectionReplication() {
    return this._dataProtectionReplication;
  }
  public putDataProtectionReplication(value: NetappVolumeDataProtectionReplication) {
    this._dataProtectionReplication.internalValue = value;
  }
  public resetDataProtectionReplication() {
    this._dataProtectionReplication.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataProtectionReplicationInput() {
    return this._dataProtectionReplication.internalValue;
  }

  // data_protection_snapshot_policy - computed: false, optional: true, required: false
  private _dataProtectionSnapshotPolicy = new NetappVolumeDataProtectionSnapshotPolicyOutputReference(this, "data_protection_snapshot_policy");
  public get dataProtectionSnapshotPolicy() {
    return this._dataProtectionSnapshotPolicy;
  }
  public putDataProtectionSnapshotPolicy(value: NetappVolumeDataProtectionSnapshotPolicy) {
    this._dataProtectionSnapshotPolicy.internalValue = value;
  }
  public resetDataProtectionSnapshotPolicy() {
    this._dataProtectionSnapshotPolicy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataProtectionSnapshotPolicyInput() {
    return this._dataProtectionSnapshotPolicy.internalValue;
  }

  // export_policy_rule - computed: false, optional: true, required: false
  private _exportPolicyRule = new NetappVolumeExportPolicyRuleList(this, "export_policy_rule", false);
  public get exportPolicyRule() {
    return this._exportPolicyRule;
  }
  public putExportPolicyRule(value: NetappVolumeExportPolicyRule[] | cdktn.IResolvable) {
    this._exportPolicyRule.internalValue = value;
  }
  public resetExportPolicyRule() {
    this._exportPolicyRule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get exportPolicyRuleInput() {
    return this._exportPolicyRule.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new NetappVolumeTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: NetappVolumeTimeouts) {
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
      accept_grow_capacity_pool_for_short_term_clone_split: cdktn.stringToTerraform(this._acceptGrowCapacityPoolForShortTermCloneSplit),
      account_name: cdktn.stringToTerraform(this._accountName),
      azure_vmware_data_store_enabled: cdktn.booleanToTerraform(this._azureVmwareDataStoreEnabled),
      breakthrough_mode_enabled: cdktn.booleanToTerraform(this._breakthroughModeEnabled),
      create_from_snapshot_resource_id: cdktn.stringToTerraform(this._createFromSnapshotResourceId),
      encryption_key_source: cdktn.stringToTerraform(this._encryptionKeySource),
      id: cdktn.stringToTerraform(this._id),
      kerberos_enabled: cdktn.booleanToTerraform(this._kerberosEnabled),
      key_vault_private_endpoint_id: cdktn.stringToTerraform(this._keyVaultPrivateEndpointId),
      large_volume_enabled: cdktn.booleanToTerraform(this._largeVolumeEnabled),
      location: cdktn.stringToTerraform(this._location),
      name: cdktn.stringToTerraform(this._name),
      network_features: cdktn.stringToTerraform(this._networkFeatures),
      pool_name: cdktn.stringToTerraform(this._poolName),
      protocols: cdktn.listMapper(cdktn.stringToTerraform, false)(this._protocols),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      security_style: cdktn.stringToTerraform(this._securityStyle),
      service_level: cdktn.stringToTerraform(this._serviceLevel),
      smb3_protocol_encryption_enabled: cdktn.booleanToTerraform(this._smb3ProtocolEncryptionEnabled),
      smb_access_based_enumeration_enabled: cdktn.booleanToTerraform(this._smbAccessBasedEnumerationEnabled),
      smb_continuous_availability_enabled: cdktn.booleanToTerraform(this._smbContinuousAvailabilityEnabled),
      smb_non_browsable_enabled: cdktn.booleanToTerraform(this._smbNonBrowsableEnabled),
      snapshot_directory_visible: cdktn.booleanToTerraform(this._snapshotDirectoryVisible),
      storage_quota_in_gb: cdktn.numberToTerraform(this._storageQuotaInGb),
      subnet_id: cdktn.stringToTerraform(this._subnetId),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      throughput_in_mibps: cdktn.numberToTerraform(this._throughputInMibps),
      unix_permissions: cdktn.stringToTerraform(this._unixPermissions),
      volume_path: cdktn.stringToTerraform(this._volumePath),
      zone: cdktn.stringToTerraform(this._zone),
      cool_access: netappVolumeCoolAccessToTerraform(this._coolAccess.internalValue),
      data_protection_advanced_ransomware: netappVolumeDataProtectionAdvancedRansomwareToTerraform(this._dataProtectionAdvancedRansomware.internalValue),
      data_protection_backup_policy: netappVolumeDataProtectionBackupPolicyToTerraform(this._dataProtectionBackupPolicy.internalValue),
      data_protection_replication: netappVolumeDataProtectionReplicationToTerraform(this._dataProtectionReplication.internalValue),
      data_protection_snapshot_policy: netappVolumeDataProtectionSnapshotPolicyToTerraform(this._dataProtectionSnapshotPolicy.internalValue),
      export_policy_rule: cdktn.listMapper(netappVolumeExportPolicyRuleToTerraform, true)(this._exportPolicyRule.internalValue),
      timeouts: netappVolumeTimeoutsToTerraform(this._timeouts.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      accept_grow_capacity_pool_for_short_term_clone_split: {
        value: cdktn.stringToHclTerraform(this._acceptGrowCapacityPoolForShortTermCloneSplit),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      account_name: {
        value: cdktn.stringToHclTerraform(this._accountName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      azure_vmware_data_store_enabled: {
        value: cdktn.booleanToHclTerraform(this._azureVmwareDataStoreEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      breakthrough_mode_enabled: {
        value: cdktn.booleanToHclTerraform(this._breakthroughModeEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      create_from_snapshot_resource_id: {
        value: cdktn.stringToHclTerraform(this._createFromSnapshotResourceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      encryption_key_source: {
        value: cdktn.stringToHclTerraform(this._encryptionKeySource),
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
      kerberos_enabled: {
        value: cdktn.booleanToHclTerraform(this._kerberosEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      key_vault_private_endpoint_id: {
        value: cdktn.stringToHclTerraform(this._keyVaultPrivateEndpointId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      large_volume_enabled: {
        value: cdktn.booleanToHclTerraform(this._largeVolumeEnabled),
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
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      network_features: {
        value: cdktn.stringToHclTerraform(this._networkFeatures),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      pool_name: {
        value: cdktn.stringToHclTerraform(this._poolName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      protocols: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._protocols),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      resource_group_name: {
        value: cdktn.stringToHclTerraform(this._resourceGroupName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      security_style: {
        value: cdktn.stringToHclTerraform(this._securityStyle),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service_level: {
        value: cdktn.stringToHclTerraform(this._serviceLevel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      smb3_protocol_encryption_enabled: {
        value: cdktn.booleanToHclTerraform(this._smb3ProtocolEncryptionEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      smb_access_based_enumeration_enabled: {
        value: cdktn.booleanToHclTerraform(this._smbAccessBasedEnumerationEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      smb_continuous_availability_enabled: {
        value: cdktn.booleanToHclTerraform(this._smbContinuousAvailabilityEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      smb_non_browsable_enabled: {
        value: cdktn.booleanToHclTerraform(this._smbNonBrowsableEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      snapshot_directory_visible: {
        value: cdktn.booleanToHclTerraform(this._snapshotDirectoryVisible),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      storage_quota_in_gb: {
        value: cdktn.numberToHclTerraform(this._storageQuotaInGb),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      subnet_id: {
        value: cdktn.stringToHclTerraform(this._subnetId),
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
      throughput_in_mibps: {
        value: cdktn.numberToHclTerraform(this._throughputInMibps),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      unix_permissions: {
        value: cdktn.stringToHclTerraform(this._unixPermissions),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      volume_path: {
        value: cdktn.stringToHclTerraform(this._volumePath),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      zone: {
        value: cdktn.stringToHclTerraform(this._zone),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      cool_access: {
        value: netappVolumeCoolAccessToHclTerraform(this._coolAccess.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappVolumeCoolAccessList",
      },
      data_protection_advanced_ransomware: {
        value: netappVolumeDataProtectionAdvancedRansomwareToHclTerraform(this._dataProtectionAdvancedRansomware.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappVolumeDataProtectionAdvancedRansomwareList",
      },
      data_protection_backup_policy: {
        value: netappVolumeDataProtectionBackupPolicyToHclTerraform(this._dataProtectionBackupPolicy.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappVolumeDataProtectionBackupPolicyList",
      },
      data_protection_replication: {
        value: netappVolumeDataProtectionReplicationToHclTerraform(this._dataProtectionReplication.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappVolumeDataProtectionReplicationList",
      },
      data_protection_snapshot_policy: {
        value: netappVolumeDataProtectionSnapshotPolicyToHclTerraform(this._dataProtectionSnapshotPolicy.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappVolumeDataProtectionSnapshotPolicyList",
      },
      export_policy_rule: {
        value: cdktn.listMapperHcl(netappVolumeExportPolicyRuleToHclTerraform, true)(this._exportPolicyRule.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappVolumeExportPolicyRuleList",
      },
      timeouts: {
        value: netappVolumeTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "NetappVolumeTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
