/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface RecoveryServicesVaultConfig extends cdktn.TerraformMetaArguments {
  /**
  * Whether to enable the Classic experience for VMware replication. If set to `false` VMware machines will be protected using the new stateless ASR replication appliance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#classic_vmware_replication_enabled RecoveryServicesVault#classic_vmware_replication_enabled}
  */
  readonly classicVmwareReplicationEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether cross region restore is enabled for this Vault. Can only be `true`, when `storage_mode_type` is `GeoRedundant`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#cross_region_restore_enabled RecoveryServicesVault#cross_region_restore_enabled}
  */
  readonly crossRegionRestoreEnabled?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#id RecoveryServicesVault#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Immutability Settings of vault.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#immutability RecoveryServicesVault#immutability}
  */
  readonly immutability?: string;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#location RecoveryServicesVault#location}
  */
  readonly location: string;
  /**
  * The name of the Recovery Services Vault. Recovery Service Vault name must be 2 - 50 characters long, start with a letter, contain only letters, numbers and hyphens.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#name RecoveryServicesVault#name}
  */
  readonly name: string;
  /**
  * Whether it is enabled to access the vault from public networks.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#public_network_access_enabled RecoveryServicesVault#public_network_access_enabled}
  */
  readonly publicNetworkAccessEnabled?: boolean | cdktn.IResolvable;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#resource_group_name RecoveryServicesVault#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * Sets the vault's SKU.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#sku RecoveryServicesVault#sku}
  */
  readonly sku: string;
  /**
  * The storage type of the Recovery Services Vault.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#storage_mode_type RecoveryServicesVault#storage_mode_type}
  */
  readonly storageModeType?: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#tags RecoveryServicesVault#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * encryption block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#encryption RecoveryServicesVault#encryption}
  */
  readonly encryption?: RecoveryServicesVaultEncryption;
  /**
  * identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#identity RecoveryServicesVault#identity}
  */
  readonly identity?: RecoveryServicesVaultIdentity;
  /**
  * monitoring block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#monitoring RecoveryServicesVault#monitoring}
  */
  readonly monitoring?: RecoveryServicesVaultMonitoring;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#timeouts RecoveryServicesVault#timeouts}
  */
  readonly timeouts?: RecoveryServicesVaultTimeouts;
}
export interface RecoveryServicesVaultEncryption {
  /**
  * Enabling/Disabling the Double Encryption state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#infrastructure_encryption_enabled RecoveryServicesVault#infrastructure_encryption_enabled}
  */
  readonly infrastructureEncryptionEnabled: boolean | cdktn.IResolvable;
  /**
  * The Key Vault Key ID used to encrypt this vault. Key managed by Vault Managed Hardware Security Module is also supported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#key_id RecoveryServicesVault#key_id}
  */
  readonly keyId: string;
  /**
  * Indicate that System Assigned Identity should be used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#use_system_assigned_identity RecoveryServicesVault#use_system_assigned_identity}
  */
  readonly useSystemAssignedIdentity?: boolean | cdktn.IResolvable;
  /**
  * The User Assigned Identity ID to be used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#user_assigned_identity_id RecoveryServicesVault#user_assigned_identity_id}
  */
  readonly userAssignedIdentityId?: string;
}

export function recoveryServicesVaultEncryptionToTerraform(struct?: RecoveryServicesVaultEncryptionOutputReference | RecoveryServicesVaultEncryption): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    infrastructure_encryption_enabled: cdktn.booleanToTerraform(struct!.infrastructureEncryptionEnabled),
    key_id: cdktn.stringToTerraform(struct!.keyId),
    use_system_assigned_identity: cdktn.booleanToTerraform(struct!.useSystemAssignedIdentity),
    user_assigned_identity_id: cdktn.stringToTerraform(struct!.userAssignedIdentityId),
  }
}


export function recoveryServicesVaultEncryptionToHclTerraform(struct?: RecoveryServicesVaultEncryptionOutputReference | RecoveryServicesVaultEncryption): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    infrastructure_encryption_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.infrastructureEncryptionEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    key_id: {
      value: cdktn.stringToHclTerraform(struct!.keyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    use_system_assigned_identity: {
      value: cdktn.booleanToHclTerraform(struct!.useSystemAssignedIdentity),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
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

export class RecoveryServicesVaultEncryptionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): RecoveryServicesVaultEncryption | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._infrastructureEncryptionEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.infrastructureEncryptionEnabled = this._infrastructureEncryptionEnabled;
    }
    if (this._keyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyId = this._keyId;
    }
    if (this._useSystemAssignedIdentity !== undefined) {
      hasAnyValues = true;
      internalValueResult.useSystemAssignedIdentity = this._useSystemAssignedIdentity;
    }
    if (this._userAssignedIdentityId !== undefined) {
      hasAnyValues = true;
      internalValueResult.userAssignedIdentityId = this._userAssignedIdentityId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RecoveryServicesVaultEncryption | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._infrastructureEncryptionEnabled = undefined;
      this._keyId = undefined;
      this._useSystemAssignedIdentity = undefined;
      this._userAssignedIdentityId = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._infrastructureEncryptionEnabled = value.infrastructureEncryptionEnabled;
      this._keyId = value.keyId;
      this._useSystemAssignedIdentity = value.useSystemAssignedIdentity;
      this._userAssignedIdentityId = value.userAssignedIdentityId;
    }
  }

  // infrastructure_encryption_enabled - computed: false, optional: false, required: true
  private _infrastructureEncryptionEnabled?: boolean | cdktn.IResolvable; 
  public get infrastructureEncryptionEnabled() {
    return this.getBooleanAttribute('infrastructure_encryption_enabled');
  }
  public set infrastructureEncryptionEnabled(value: boolean | cdktn.IResolvable) {
    this._infrastructureEncryptionEnabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get infrastructureEncryptionEnabledInput() {
    return this._infrastructureEncryptionEnabled;
  }

  // key_id - computed: false, optional: false, required: true
  private _keyId?: string; 
  public get keyId() {
    return this.getStringAttribute('key_id');
  }
  public set keyId(value: string) {
    this._keyId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyIdInput() {
    return this._keyId;
  }

  // use_system_assigned_identity - computed: false, optional: true, required: false
  private _useSystemAssignedIdentity?: boolean | cdktn.IResolvable; 
  public get useSystemAssignedIdentity() {
    return this.getBooleanAttribute('use_system_assigned_identity');
  }
  public set useSystemAssignedIdentity(value: boolean | cdktn.IResolvable) {
    this._useSystemAssignedIdentity = value;
  }
  public resetUseSystemAssignedIdentity() {
    this._useSystemAssignedIdentity = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get useSystemAssignedIdentityInput() {
    return this._useSystemAssignedIdentity;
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
export interface RecoveryServicesVaultIdentity {
  /**
  * A set of User Assigned Managed Identity IDs to assign to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#identity_ids RecoveryServicesVault#identity_ids}
  */
  readonly identityIds?: string[];
  /**
  * The type of Managed Service Identity to configure on this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#type RecoveryServicesVault#type}
  */
  readonly type: string;
}

export function recoveryServicesVaultIdentityToTerraform(struct?: RecoveryServicesVaultIdentityOutputReference | RecoveryServicesVaultIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.identityIds),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function recoveryServicesVaultIdentityToHclTerraform(struct?: RecoveryServicesVaultIdentityOutputReference | RecoveryServicesVaultIdentity): any {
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

export class RecoveryServicesVaultIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): RecoveryServicesVaultIdentity | undefined {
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

  public set internalValue(value: RecoveryServicesVaultIdentity | undefined) {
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
export interface RecoveryServicesVaultMonitoring {
  /**
  * Enabling/Disabling built-in Azure Monitor alerts for all failover issues.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#alerts_for_all_failover_issues_enabled RecoveryServicesVault#alerts_for_all_failover_issues_enabled}
  */
  readonly alertsForAllFailoverIssuesEnabled?: boolean | cdktn.IResolvable;
  /**
  * Enabling/Disabling built-in Azure Monitor alerts for security scenarios and job failure scenarios.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#alerts_for_all_job_failures_enabled RecoveryServicesVault#alerts_for_all_job_failures_enabled}
  */
  readonly alertsForAllJobFailuresEnabled?: boolean | cdktn.IResolvable;
  /**
  * Enabling/Disabling built-in Azure Monitor alerts for all replication issues.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#alerts_for_all_replication_issues_enabled RecoveryServicesVault#alerts_for_all_replication_issues_enabled}
  */
  readonly alertsForAllReplicationIssuesEnabled?: boolean | cdktn.IResolvable;
  /**
  * Enabling/Disabling alerts from the older (classic alerts) solution. More details could be found [here](https://learn.microsoft.com/azure/backup/monitoring-and-alerts-overview).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#alerts_for_critical_operation_failures_enabled RecoveryServicesVault#alerts_for_critical_operation_failures_enabled}
  */
  readonly alertsForCriticalOperationFailuresEnabled?: boolean | cdktn.IResolvable;
  /**
  * Enabling/Disabling email notifications for Site Recovery (classic alerts) solution.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#email_notifications_for_site_recovery_enabled RecoveryServicesVault#email_notifications_for_site_recovery_enabled}
  */
  readonly emailNotificationsForSiteRecoveryEnabled?: boolean | cdktn.IResolvable;
}

export function recoveryServicesVaultMonitoringToTerraform(struct?: RecoveryServicesVaultMonitoringOutputReference | RecoveryServicesVaultMonitoring): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alerts_for_all_failover_issues_enabled: cdktn.booleanToTerraform(struct!.alertsForAllFailoverIssuesEnabled),
    alerts_for_all_job_failures_enabled: cdktn.booleanToTerraform(struct!.alertsForAllJobFailuresEnabled),
    alerts_for_all_replication_issues_enabled: cdktn.booleanToTerraform(struct!.alertsForAllReplicationIssuesEnabled),
    alerts_for_critical_operation_failures_enabled: cdktn.booleanToTerraform(struct!.alertsForCriticalOperationFailuresEnabled),
    email_notifications_for_site_recovery_enabled: cdktn.booleanToTerraform(struct!.emailNotificationsForSiteRecoveryEnabled),
  }
}


export function recoveryServicesVaultMonitoringToHclTerraform(struct?: RecoveryServicesVaultMonitoringOutputReference | RecoveryServicesVaultMonitoring): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alerts_for_all_failover_issues_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.alertsForAllFailoverIssuesEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    alerts_for_all_job_failures_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.alertsForAllJobFailuresEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    alerts_for_all_replication_issues_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.alertsForAllReplicationIssuesEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    alerts_for_critical_operation_failures_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.alertsForCriticalOperationFailuresEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    email_notifications_for_site_recovery_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.emailNotificationsForSiteRecoveryEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class RecoveryServicesVaultMonitoringOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): RecoveryServicesVaultMonitoring | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alertsForAllFailoverIssuesEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertsForAllFailoverIssuesEnabled = this._alertsForAllFailoverIssuesEnabled;
    }
    if (this._alertsForAllJobFailuresEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertsForAllJobFailuresEnabled = this._alertsForAllJobFailuresEnabled;
    }
    if (this._alertsForAllReplicationIssuesEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertsForAllReplicationIssuesEnabled = this._alertsForAllReplicationIssuesEnabled;
    }
    if (this._alertsForCriticalOperationFailuresEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertsForCriticalOperationFailuresEnabled = this._alertsForCriticalOperationFailuresEnabled;
    }
    if (this._emailNotificationsForSiteRecoveryEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.emailNotificationsForSiteRecoveryEnabled = this._emailNotificationsForSiteRecoveryEnabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: RecoveryServicesVaultMonitoring | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._alertsForAllFailoverIssuesEnabled = undefined;
      this._alertsForAllJobFailuresEnabled = undefined;
      this._alertsForAllReplicationIssuesEnabled = undefined;
      this._alertsForCriticalOperationFailuresEnabled = undefined;
      this._emailNotificationsForSiteRecoveryEnabled = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._alertsForAllFailoverIssuesEnabled = value.alertsForAllFailoverIssuesEnabled;
      this._alertsForAllJobFailuresEnabled = value.alertsForAllJobFailuresEnabled;
      this._alertsForAllReplicationIssuesEnabled = value.alertsForAllReplicationIssuesEnabled;
      this._alertsForCriticalOperationFailuresEnabled = value.alertsForCriticalOperationFailuresEnabled;
      this._emailNotificationsForSiteRecoveryEnabled = value.emailNotificationsForSiteRecoveryEnabled;
    }
  }

  // alerts_for_all_failover_issues_enabled - computed: false, optional: true, required: false
  private _alertsForAllFailoverIssuesEnabled?: boolean | cdktn.IResolvable; 
  public get alertsForAllFailoverIssuesEnabled() {
    return this.getBooleanAttribute('alerts_for_all_failover_issues_enabled');
  }
  public set alertsForAllFailoverIssuesEnabled(value: boolean | cdktn.IResolvable) {
    this._alertsForAllFailoverIssuesEnabled = value;
  }
  public resetAlertsForAllFailoverIssuesEnabled() {
    this._alertsForAllFailoverIssuesEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertsForAllFailoverIssuesEnabledInput() {
    return this._alertsForAllFailoverIssuesEnabled;
  }

  // alerts_for_all_job_failures_enabled - computed: false, optional: true, required: false
  private _alertsForAllJobFailuresEnabled?: boolean | cdktn.IResolvable; 
  public get alertsForAllJobFailuresEnabled() {
    return this.getBooleanAttribute('alerts_for_all_job_failures_enabled');
  }
  public set alertsForAllJobFailuresEnabled(value: boolean | cdktn.IResolvable) {
    this._alertsForAllJobFailuresEnabled = value;
  }
  public resetAlertsForAllJobFailuresEnabled() {
    this._alertsForAllJobFailuresEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertsForAllJobFailuresEnabledInput() {
    return this._alertsForAllJobFailuresEnabled;
  }

  // alerts_for_all_replication_issues_enabled - computed: false, optional: true, required: false
  private _alertsForAllReplicationIssuesEnabled?: boolean | cdktn.IResolvable; 
  public get alertsForAllReplicationIssuesEnabled() {
    return this.getBooleanAttribute('alerts_for_all_replication_issues_enabled');
  }
  public set alertsForAllReplicationIssuesEnabled(value: boolean | cdktn.IResolvable) {
    this._alertsForAllReplicationIssuesEnabled = value;
  }
  public resetAlertsForAllReplicationIssuesEnabled() {
    this._alertsForAllReplicationIssuesEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertsForAllReplicationIssuesEnabledInput() {
    return this._alertsForAllReplicationIssuesEnabled;
  }

  // alerts_for_critical_operation_failures_enabled - computed: false, optional: true, required: false
  private _alertsForCriticalOperationFailuresEnabled?: boolean | cdktn.IResolvable; 
  public get alertsForCriticalOperationFailuresEnabled() {
    return this.getBooleanAttribute('alerts_for_critical_operation_failures_enabled');
  }
  public set alertsForCriticalOperationFailuresEnabled(value: boolean | cdktn.IResolvable) {
    this._alertsForCriticalOperationFailuresEnabled = value;
  }
  public resetAlertsForCriticalOperationFailuresEnabled() {
    this._alertsForCriticalOperationFailuresEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertsForCriticalOperationFailuresEnabledInput() {
    return this._alertsForCriticalOperationFailuresEnabled;
  }

  // email_notifications_for_site_recovery_enabled - computed: false, optional: true, required: false
  private _emailNotificationsForSiteRecoveryEnabled?: boolean | cdktn.IResolvable; 
  public get emailNotificationsForSiteRecoveryEnabled() {
    return this.getBooleanAttribute('email_notifications_for_site_recovery_enabled');
  }
  public set emailNotificationsForSiteRecoveryEnabled(value: boolean | cdktn.IResolvable) {
    this._emailNotificationsForSiteRecoveryEnabled = value;
  }
  public resetEmailNotificationsForSiteRecoveryEnabled() {
    this._emailNotificationsForSiteRecoveryEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get emailNotificationsForSiteRecoveryEnabledInput() {
    return this._emailNotificationsForSiteRecoveryEnabled;
  }
}
export interface RecoveryServicesVaultTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#create RecoveryServicesVault#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#delete RecoveryServicesVault#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#read RecoveryServicesVault#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#update RecoveryServicesVault#update}
  */
  readonly update?: string;
}

export function recoveryServicesVaultTimeoutsToTerraform(struct?: RecoveryServicesVaultTimeouts | cdktn.IResolvable): any {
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


export function recoveryServicesVaultTimeoutsToHclTerraform(struct?: RecoveryServicesVaultTimeouts | cdktn.IResolvable): any {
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

export class RecoveryServicesVaultTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): RecoveryServicesVaultTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: RecoveryServicesVaultTimeouts | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault azurerm_recovery_services_vault}
*/
export class RecoveryServicesVault extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_recovery_services_vault";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a RecoveryServicesVault resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the RecoveryServicesVault to import
  * @param importFromId The id of the existing RecoveryServicesVault that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the RecoveryServicesVault to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_recovery_services_vault", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/recovery_services_vault azurerm_recovery_services_vault} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options RecoveryServicesVaultConfig
  */
  public constructor(scope: Construct, id: string, config: RecoveryServicesVaultConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_recovery_services_vault',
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
    this._classicVmwareReplicationEnabled = config.classicVmwareReplicationEnabled;
    this._crossRegionRestoreEnabled = config.crossRegionRestoreEnabled;
    this._id = config.id;
    this._immutability = config.immutability;
    this._location = config.location;
    this._name = config.name;
    this._publicNetworkAccessEnabled = config.publicNetworkAccessEnabled;
    this._resourceGroupName = config.resourceGroupName;
    this._sku = config.sku;
    this._storageModeType = config.storageModeType;
    this._tags = config.tags;
    this._encryption.internalValue = config.encryption;
    this._identity.internalValue = config.identity;
    this._monitoring.internalValue = config.monitoring;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // classic_vmware_replication_enabled - computed: false, optional: true, required: false
  private _classicVmwareReplicationEnabled?: boolean | cdktn.IResolvable; 
  public get classicVmwareReplicationEnabled() {
    return this.getBooleanAttribute('classic_vmware_replication_enabled');
  }
  public set classicVmwareReplicationEnabled(value: boolean | cdktn.IResolvable) {
    this._classicVmwareReplicationEnabled = value;
  }
  public resetClassicVmwareReplicationEnabled() {
    this._classicVmwareReplicationEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get classicVmwareReplicationEnabledInput() {
    return this._classicVmwareReplicationEnabled;
  }

  // cross_region_restore_enabled - computed: false, optional: true, required: false
  private _crossRegionRestoreEnabled?: boolean | cdktn.IResolvable; 
  public get crossRegionRestoreEnabled() {
    return this.getBooleanAttribute('cross_region_restore_enabled');
  }
  public set crossRegionRestoreEnabled(value: boolean | cdktn.IResolvable) {
    this._crossRegionRestoreEnabled = value;
  }
  public resetCrossRegionRestoreEnabled() {
    this._crossRegionRestoreEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get crossRegionRestoreEnabledInput() {
    return this._crossRegionRestoreEnabled;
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

  // immutability - computed: true, optional: true, required: false
  private _immutability?: string; 
  public get immutability() {
    return this.getStringAttribute('immutability');
  }
  public set immutability(value: string) {
    this._immutability = value;
  }
  public resetImmutability() {
    this._immutability = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get immutabilityInput() {
    return this._immutability;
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

  // public_network_access_enabled - computed: false, optional: true, required: false
  private _publicNetworkAccessEnabled?: boolean | cdktn.IResolvable; 
  public get publicNetworkAccessEnabled() {
    return this.getBooleanAttribute('public_network_access_enabled');
  }
  public set publicNetworkAccessEnabled(value: boolean | cdktn.IResolvable) {
    this._publicNetworkAccessEnabled = value;
  }
  public resetPublicNetworkAccessEnabled() {
    this._publicNetworkAccessEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get publicNetworkAccessEnabledInput() {
    return this._publicNetworkAccessEnabled;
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

  // sku - computed: false, optional: false, required: true
  private _sku?: string; 
  public get sku() {
    return this.getStringAttribute('sku');
  }
  public set sku(value: string) {
    this._sku = value;
  }
  // Temporarily expose input value. Use with caution.
  public get skuInput() {
    return this._sku;
  }

  // storage_mode_type - computed: false, optional: true, required: false
  private _storageModeType?: string; 
  public get storageModeType() {
    return this.getStringAttribute('storage_mode_type');
  }
  public set storageModeType(value: string) {
    this._storageModeType = value;
  }
  public resetStorageModeType() {
    this._storageModeType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get storageModeTypeInput() {
    return this._storageModeType;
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

  // encryption - computed: false, optional: true, required: false
  private _encryption = new RecoveryServicesVaultEncryptionOutputReference(this, "encryption");
  public get encryption() {
    return this._encryption;
  }
  public putEncryption(value: RecoveryServicesVaultEncryption) {
    this._encryption.internalValue = value;
  }
  public resetEncryption() {
    this._encryption.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encryptionInput() {
    return this._encryption.internalValue;
  }

  // identity - computed: false, optional: true, required: false
  private _identity = new RecoveryServicesVaultIdentityOutputReference(this, "identity");
  public get identity() {
    return this._identity;
  }
  public putIdentity(value: RecoveryServicesVaultIdentity) {
    this._identity.internalValue = value;
  }
  public resetIdentity() {
    this._identity.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get identityInput() {
    return this._identity.internalValue;
  }

  // monitoring - computed: false, optional: true, required: false
  private _monitoring = new RecoveryServicesVaultMonitoringOutputReference(this, "monitoring");
  public get monitoring() {
    return this._monitoring;
  }
  public putMonitoring(value: RecoveryServicesVaultMonitoring) {
    this._monitoring.internalValue = value;
  }
  public resetMonitoring() {
    this._monitoring.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get monitoringInput() {
    return this._monitoring.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new RecoveryServicesVaultTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: RecoveryServicesVaultTimeouts) {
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
      classic_vmware_replication_enabled: cdktn.booleanToTerraform(this._classicVmwareReplicationEnabled),
      cross_region_restore_enabled: cdktn.booleanToTerraform(this._crossRegionRestoreEnabled),
      id: cdktn.stringToTerraform(this._id),
      immutability: cdktn.stringToTerraform(this._immutability),
      location: cdktn.stringToTerraform(this._location),
      name: cdktn.stringToTerraform(this._name),
      public_network_access_enabled: cdktn.booleanToTerraform(this._publicNetworkAccessEnabled),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      sku: cdktn.stringToTerraform(this._sku),
      storage_mode_type: cdktn.stringToTerraform(this._storageModeType),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      encryption: recoveryServicesVaultEncryptionToTerraform(this._encryption.internalValue),
      identity: recoveryServicesVaultIdentityToTerraform(this._identity.internalValue),
      monitoring: recoveryServicesVaultMonitoringToTerraform(this._monitoring.internalValue),
      timeouts: recoveryServicesVaultTimeoutsToTerraform(this._timeouts.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      classic_vmware_replication_enabled: {
        value: cdktn.booleanToHclTerraform(this._classicVmwareReplicationEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      cross_region_restore_enabled: {
        value: cdktn.booleanToHclTerraform(this._crossRegionRestoreEnabled),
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
      immutability: {
        value: cdktn.stringToHclTerraform(this._immutability),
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
      public_network_access_enabled: {
        value: cdktn.booleanToHclTerraform(this._publicNetworkAccessEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      resource_group_name: {
        value: cdktn.stringToHclTerraform(this._resourceGroupName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      sku: {
        value: cdktn.stringToHclTerraform(this._sku),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      storage_mode_type: {
        value: cdktn.stringToHclTerraform(this._storageModeType),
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
      encryption: {
        value: recoveryServicesVaultEncryptionToHclTerraform(this._encryption.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "RecoveryServicesVaultEncryptionList",
      },
      identity: {
        value: recoveryServicesVaultIdentityToHclTerraform(this._identity.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "RecoveryServicesVaultIdentityList",
      },
      monitoring: {
        value: recoveryServicesVaultMonitoringToHclTerraform(this._monitoring.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "RecoveryServicesVaultMonitoringList",
      },
      timeouts: {
        value: recoveryServicesVaultTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "RecoveryServicesVaultTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
