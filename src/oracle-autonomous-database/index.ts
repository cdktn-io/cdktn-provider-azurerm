/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface OracleAutonomousDatabaseConfig extends cdktn.TerraformMetaArguments {
  /**
  * The password must be between `12` and `30` characters long, and must contain at least 1 uppercase, 1 lowercase, and 1 numeric character. It cannot contain the double quote symbol (`"`) or the username `admin`, regardless of casing.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#admin_password OracleAutonomousDatabase#admin_password}
  */
  readonly adminPassword: string;
  /**
  * The network access type for the Autonomous Database. If the property is explicitly set to an empty list, it allows secure public access to the database from any IP address. If specific ACL (Access Control List) values are provided, access will be restricted to only the specified IP addresses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#allowed_ips OracleAutonomousDatabase#allowed_ips}
  */
  readonly allowedIps?: string[];
  /**
  * Whether auto scaling is enabled for the Autonomous Database CPU core count.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#auto_scaling_enabled OracleAutonomousDatabase#auto_scaling_enabled}
  */
  readonly autoScalingEnabled: boolean | cdktn.IResolvable;
  /**
  * Whether auto scaling is enabled for the Autonomous Database storage.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#auto_scaling_for_storage_enabled OracleAutonomousDatabase#auto_scaling_for_storage_enabled}
  */
  readonly autoScalingForStorageEnabled: boolean | cdktn.IResolvable;
  /**
  * Retention period, in days, for backups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#backup_retention_period_in_days OracleAutonomousDatabase#backup_retention_period_in_days}
  */
  readonly backupRetentionPeriodInDays: number;
  /**
  * The character set for the autonomous database.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#character_set OracleAutonomousDatabase#character_set}
  */
  readonly characterSet: string;
  /**
  * The compute amount (CPUs) available to the database. Minimum and maximum values depend on the compute model and whether the database is an Autonomous Database Serverless instance or an Autonomous Database on Dedicated Exadata Infrastructure. For an Autonomous Database Serverless instance, the `ECPU` compute model requires a minimum value of one, for databases in the elastic resource pool and minimum value of two, otherwise. When using `cpuCoreCount` parameter, it is an error to specify computeCount to a non-null value. Providing `computeModel` and `computeCount` is the preferred method for both OCPU and ECPU.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#compute_count OracleAutonomousDatabase#compute_count}
  */
  readonly computeCount: number;
  /**
  * The compute model of the Autonomous Database. If using `cpuCoreCount` then it is an error to specify `computeModel` to a non-null value. ECPU compute model is the recommended model and OCPU compute model is legacy.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#compute_model OracleAutonomousDatabase#compute_model}
  */
  readonly computeModel: string;
  /**
  * A list of customer contacts as email addresses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#customer_contacts OracleAutonomousDatabase#customer_contacts}
  */
  readonly customerContacts?: string[];
  /**
  * The maximum storage that can be allocated for the database, in terabytes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#data_storage_size_in_tbs OracleAutonomousDatabase#data_storage_size_in_tbs}
  */
  readonly dataStorageSizeInTbs: number;
  /**
  * A valid Oracle Database version for Autonomous Database.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#db_version OracleAutonomousDatabase#db_version}
  */
  readonly dbVersion: string;
  /**
  * The Autonomous Database workload type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#db_workload OracleAutonomousDatabase#db_workload}
  */
  readonly dbWorkload: string;
  /**
  * The user-friendly name for the Autonomous Database. The name does not have to be unique.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#display_name OracleAutonomousDatabase#display_name}
  */
  readonly displayName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#id OracleAutonomousDatabase#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The Oracle license model that applies to the Oracle Autonomous Database. Bring your own license (BYOL) allows you to apply your current on-premises Oracle software licenses to equivalent, highly automated Oracle services in the cloud. License Included allows you to subscribe to new Oracle Database software licenses and the Oracle Database service. When provisioning an [Autonomous Database on dedicated Exadata infrastructure](https://docs.oracle.com/en/cloud/paas/autonomous-database/index.html), this attribute must be null. It is already set at the Autonomous Exadata Infrastructure level. When provisioning an [Autonomous Database Serverless](https://docs.oracle.com/en/cloud/paas/autonomous-database/index.html) database, if a value is not specified, the system defaults the value to `BRING_YOUR_OWN_LICENSE`. Bring your own license (BYOL) also allows you to select the DB edition using the optional parameter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#license_model OracleAutonomousDatabase#license_model}
  */
  readonly licenseModel: string;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#location OracleAutonomousDatabase#location}
  */
  readonly location: string;
  /**
  * The maintenance patch level for the Autonomous Database.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#maintenance_patch_level OracleAutonomousDatabase#maintenance_patch_level}
  */
  readonly maintenancePatchLevel?: string;
  /**
  * Whether the Autonomous Database requires mTLS connections.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#mtls_connection_required OracleAutonomousDatabase#mtls_connection_required}
  */
  readonly mtlsConnectionRequired: boolean | cdktn.IResolvable;
  /**
  * The name which should be used for this Autonomous Database.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#name OracleAutonomousDatabase#name}
  */
  readonly name: string;
  /**
  * The national character set for the autonomous database.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#national_character_set OracleAutonomousDatabase#national_character_set}
  */
  readonly nationalCharacterSet: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#resource_group_name OracleAutonomousDatabase#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * The [OCID](https://docs.cloud.oracle.com/iaas/Content/General/Concepts/identifiers.htm) of the subnet the resource is associated with.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#subnet_id OracleAutonomousDatabase#subnet_id}
  */
  readonly subnetId?: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#tags OracleAutonomousDatabase#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * The ID of the VNet associated with the cloud VM cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#virtual_network_id OracleAutonomousDatabase#virtual_network_id}
  */
  readonly virtualNetworkId?: string;
  /**
  * long_term_backup_schedule block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#long_term_backup_schedule OracleAutonomousDatabase#long_term_backup_schedule}
  */
  readonly longTermBackupSchedule?: OracleAutonomousDatabaseLongTermBackupSchedule;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#timeouts OracleAutonomousDatabase#timeouts}
  */
  readonly timeouts?: OracleAutonomousDatabaseTimeouts;
}
export interface OracleAutonomousDatabaseLongTermBackupSchedule {
  /**
  * A boolean value that indicates whether the long term backup schedule is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#enabled OracleAutonomousDatabase#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
  /**
  * The schedule for automated long-term backups. For example, if the Backup date and Time is `Jan 24, 2025 00:09:00 UTC` and this is a Tuesday, and Weekly is selected, the long-term backup will happen every Tuesday.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#repeat_cadence OracleAutonomousDatabase#repeat_cadence}
  */
  readonly repeatCadence: string;
  /**
  * The retention period in days for the Autonomous Database Backup.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#retention_period_in_days OracleAutonomousDatabase#retention_period_in_days}
  */
  readonly retentionPeriodInDays: number;
  /**
  * The date and time in which the backup should be taken in ISO8601 Date Time format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#time_of_backup OracleAutonomousDatabase#time_of_backup}
  */
  readonly timeOfBackup: string;
}

export function oracleAutonomousDatabaseLongTermBackupScheduleToTerraform(struct?: OracleAutonomousDatabaseLongTermBackupScheduleOutputReference | OracleAutonomousDatabaseLongTermBackupSchedule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    repeat_cadence: cdktn.stringToTerraform(struct!.repeatCadence),
    retention_period_in_days: cdktn.numberToTerraform(struct!.retentionPeriodInDays),
    time_of_backup: cdktn.stringToTerraform(struct!.timeOfBackup),
  }
}


export function oracleAutonomousDatabaseLongTermBackupScheduleToHclTerraform(struct?: OracleAutonomousDatabaseLongTermBackupScheduleOutputReference | OracleAutonomousDatabaseLongTermBackupSchedule): any {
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
    repeat_cadence: {
      value: cdktn.stringToHclTerraform(struct!.repeatCadence),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    retention_period_in_days: {
      value: cdktn.numberToHclTerraform(struct!.retentionPeriodInDays),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    time_of_backup: {
      value: cdktn.stringToHclTerraform(struct!.timeOfBackup),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class OracleAutonomousDatabaseLongTermBackupScheduleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): OracleAutonomousDatabaseLongTermBackupSchedule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._repeatCadence !== undefined) {
      hasAnyValues = true;
      internalValueResult.repeatCadence = this._repeatCadence;
    }
    if (this._retentionPeriodInDays !== undefined) {
      hasAnyValues = true;
      internalValueResult.retentionPeriodInDays = this._retentionPeriodInDays;
    }
    if (this._timeOfBackup !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeOfBackup = this._timeOfBackup;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: OracleAutonomousDatabaseLongTermBackupSchedule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._enabled = undefined;
      this._repeatCadence = undefined;
      this._retentionPeriodInDays = undefined;
      this._timeOfBackup = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._enabled = value.enabled;
      this._repeatCadence = value.repeatCadence;
      this._retentionPeriodInDays = value.retentionPeriodInDays;
      this._timeOfBackup = value.timeOfBackup;
    }
  }

  // enabled - computed: false, optional: false, required: true
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // repeat_cadence - computed: false, optional: false, required: true
  private _repeatCadence?: string; 
  public get repeatCadence() {
    return this.getStringAttribute('repeat_cadence');
  }
  public set repeatCadence(value: string) {
    this._repeatCadence = value;
  }
  // Temporarily expose input value. Use with caution.
  public get repeatCadenceInput() {
    return this._repeatCadence;
  }

  // retention_period_in_days - computed: false, optional: false, required: true
  private _retentionPeriodInDays?: number; 
  public get retentionPeriodInDays() {
    return this.getNumberAttribute('retention_period_in_days');
  }
  public set retentionPeriodInDays(value: number) {
    this._retentionPeriodInDays = value;
  }
  // Temporarily expose input value. Use with caution.
  public get retentionPeriodInDaysInput() {
    return this._retentionPeriodInDays;
  }

  // time_of_backup - computed: false, optional: false, required: true
  private _timeOfBackup?: string; 
  public get timeOfBackup() {
    return this.getStringAttribute('time_of_backup');
  }
  public set timeOfBackup(value: string) {
    this._timeOfBackup = value;
  }
  // Temporarily expose input value. Use with caution.
  public get timeOfBackupInput() {
    return this._timeOfBackup;
  }
}
export interface OracleAutonomousDatabaseTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#create OracleAutonomousDatabase#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#delete OracleAutonomousDatabase#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#read OracleAutonomousDatabase#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#update OracleAutonomousDatabase#update}
  */
  readonly update?: string;
}

export function oracleAutonomousDatabaseTimeoutsToTerraform(struct?: OracleAutonomousDatabaseTimeouts | cdktn.IResolvable): any {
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


export function oracleAutonomousDatabaseTimeoutsToHclTerraform(struct?: OracleAutonomousDatabaseTimeouts | cdktn.IResolvable): any {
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

export class OracleAutonomousDatabaseTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): OracleAutonomousDatabaseTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: OracleAutonomousDatabaseTimeouts | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database azurerm_oracle_autonomous_database}
*/
export class OracleAutonomousDatabase extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_oracle_autonomous_database";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a OracleAutonomousDatabase resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the OracleAutonomousDatabase to import
  * @param importFromId The id of the existing OracleAutonomousDatabase that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the OracleAutonomousDatabase to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_oracle_autonomous_database", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/oracle_autonomous_database azurerm_oracle_autonomous_database} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options OracleAutonomousDatabaseConfig
  */
  public constructor(scope: Construct, id: string, config: OracleAutonomousDatabaseConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_oracle_autonomous_database',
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
    this._adminPassword = config.adminPassword;
    this._allowedIps = config.allowedIps;
    this._autoScalingEnabled = config.autoScalingEnabled;
    this._autoScalingForStorageEnabled = config.autoScalingForStorageEnabled;
    this._backupRetentionPeriodInDays = config.backupRetentionPeriodInDays;
    this._characterSet = config.characterSet;
    this._computeCount = config.computeCount;
    this._computeModel = config.computeModel;
    this._customerContacts = config.customerContacts;
    this._dataStorageSizeInTbs = config.dataStorageSizeInTbs;
    this._dbVersion = config.dbVersion;
    this._dbWorkload = config.dbWorkload;
    this._displayName = config.displayName;
    this._id = config.id;
    this._licenseModel = config.licenseModel;
    this._location = config.location;
    this._maintenancePatchLevel = config.maintenancePatchLevel;
    this._mtlsConnectionRequired = config.mtlsConnectionRequired;
    this._name = config.name;
    this._nationalCharacterSet = config.nationalCharacterSet;
    this._resourceGroupName = config.resourceGroupName;
    this._subnetId = config.subnetId;
    this._tags = config.tags;
    this._virtualNetworkId = config.virtualNetworkId;
    this._longTermBackupSchedule.internalValue = config.longTermBackupSchedule;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // admin_password - computed: false, optional: false, required: true
  private _adminPassword?: string; 
  public get adminPassword() {
    return this.getStringAttribute('admin_password');
  }
  public set adminPassword(value: string) {
    this._adminPassword = value;
  }
  // Temporarily expose input value. Use with caution.
  public get adminPasswordInput() {
    return this._adminPassword;
  }

  // allowed_ips - computed: false, optional: true, required: false
  private _allowedIps?: string[]; 
  public get allowedIps() {
    return cdktn.Fn.tolist(this.getListAttribute('allowed_ips'));
  }
  public set allowedIps(value: string[]) {
    this._allowedIps = value;
  }
  public resetAllowedIps() {
    this._allowedIps = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedIpsInput() {
    return this._allowedIps;
  }

  // auto_scaling_enabled - computed: false, optional: false, required: true
  private _autoScalingEnabled?: boolean | cdktn.IResolvable; 
  public get autoScalingEnabled() {
    return this.getBooleanAttribute('auto_scaling_enabled');
  }
  public set autoScalingEnabled(value: boolean | cdktn.IResolvable) {
    this._autoScalingEnabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get autoScalingEnabledInput() {
    return this._autoScalingEnabled;
  }

  // auto_scaling_for_storage_enabled - computed: false, optional: false, required: true
  private _autoScalingForStorageEnabled?: boolean | cdktn.IResolvable; 
  public get autoScalingForStorageEnabled() {
    return this.getBooleanAttribute('auto_scaling_for_storage_enabled');
  }
  public set autoScalingForStorageEnabled(value: boolean | cdktn.IResolvable) {
    this._autoScalingForStorageEnabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get autoScalingForStorageEnabledInput() {
    return this._autoScalingForStorageEnabled;
  }

  // backup_retention_period_in_days - computed: false, optional: false, required: true
  private _backupRetentionPeriodInDays?: number; 
  public get backupRetentionPeriodInDays() {
    return this.getNumberAttribute('backup_retention_period_in_days');
  }
  public set backupRetentionPeriodInDays(value: number) {
    this._backupRetentionPeriodInDays = value;
  }
  // Temporarily expose input value. Use with caution.
  public get backupRetentionPeriodInDaysInput() {
    return this._backupRetentionPeriodInDays;
  }

  // character_set - computed: false, optional: false, required: true
  private _characterSet?: string; 
  public get characterSet() {
    return this.getStringAttribute('character_set');
  }
  public set characterSet(value: string) {
    this._characterSet = value;
  }
  // Temporarily expose input value. Use with caution.
  public get characterSetInput() {
    return this._characterSet;
  }

  // compute_count - computed: false, optional: false, required: true
  private _computeCount?: number; 
  public get computeCount() {
    return this.getNumberAttribute('compute_count');
  }
  public set computeCount(value: number) {
    this._computeCount = value;
  }
  // Temporarily expose input value. Use with caution.
  public get computeCountInput() {
    return this._computeCount;
  }

  // compute_model - computed: false, optional: false, required: true
  private _computeModel?: string; 
  public get computeModel() {
    return this.getStringAttribute('compute_model');
  }
  public set computeModel(value: string) {
    this._computeModel = value;
  }
  // Temporarily expose input value. Use with caution.
  public get computeModelInput() {
    return this._computeModel;
  }

  // customer_contacts - computed: true, optional: true, required: false
  private _customerContacts?: string[]; 
  public get customerContacts() {
    return this.getListAttribute('customer_contacts');
  }
  public set customerContacts(value: string[]) {
    this._customerContacts = value;
  }
  public resetCustomerContacts() {
    this._customerContacts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customerContactsInput() {
    return this._customerContacts;
  }

  // data_storage_size_in_tbs - computed: false, optional: false, required: true
  private _dataStorageSizeInTbs?: number; 
  public get dataStorageSizeInTbs() {
    return this.getNumberAttribute('data_storage_size_in_tbs');
  }
  public set dataStorageSizeInTbs(value: number) {
    this._dataStorageSizeInTbs = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataStorageSizeInTbsInput() {
    return this._dataStorageSizeInTbs;
  }

  // db_version - computed: false, optional: false, required: true
  private _dbVersion?: string; 
  public get dbVersion() {
    return this.getStringAttribute('db_version');
  }
  public set dbVersion(value: string) {
    this._dbVersion = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dbVersionInput() {
    return this._dbVersion;
  }

  // db_workload - computed: false, optional: false, required: true
  private _dbWorkload?: string; 
  public get dbWorkload() {
    return this.getStringAttribute('db_workload');
  }
  public set dbWorkload(value: string) {
    this._dbWorkload = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dbWorkloadInput() {
    return this._dbWorkload;
  }

  // display_name - computed: false, optional: false, required: true
  private _displayName?: string; 
  public get displayName() {
    return this.getStringAttribute('display_name');
  }
  public set displayName(value: string) {
    this._displayName = value;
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

  // license_model - computed: false, optional: false, required: true
  private _licenseModel?: string; 
  public get licenseModel() {
    return this.getStringAttribute('license_model');
  }
  public set licenseModel(value: string) {
    this._licenseModel = value;
  }
  // Temporarily expose input value. Use with caution.
  public get licenseModelInput() {
    return this._licenseModel;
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

  // maintenance_patch_level - computed: false, optional: true, required: false
  private _maintenancePatchLevel?: string; 
  public get maintenancePatchLevel() {
    return this.getStringAttribute('maintenance_patch_level');
  }
  public set maintenancePatchLevel(value: string) {
    this._maintenancePatchLevel = value;
  }
  public resetMaintenancePatchLevel() {
    this._maintenancePatchLevel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maintenancePatchLevelInput() {
    return this._maintenancePatchLevel;
  }

  // mtls_connection_required - computed: false, optional: false, required: true
  private _mtlsConnectionRequired?: boolean | cdktn.IResolvable; 
  public get mtlsConnectionRequired() {
    return this.getBooleanAttribute('mtls_connection_required');
  }
  public set mtlsConnectionRequired(value: boolean | cdktn.IResolvable) {
    this._mtlsConnectionRequired = value;
  }
  // Temporarily expose input value. Use with caution.
  public get mtlsConnectionRequiredInput() {
    return this._mtlsConnectionRequired;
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

  // national_character_set - computed: false, optional: false, required: true
  private _nationalCharacterSet?: string; 
  public get nationalCharacterSet() {
    return this.getStringAttribute('national_character_set');
  }
  public set nationalCharacterSet(value: string) {
    this._nationalCharacterSet = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nationalCharacterSetInput() {
    return this._nationalCharacterSet;
  }

  // ocid - computed: true, optional: false, required: false
  public get ocid() {
    return this.getStringAttribute('ocid');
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

  // virtual_network_id - computed: false, optional: true, required: false
  private _virtualNetworkId?: string; 
  public get virtualNetworkId() {
    return this.getStringAttribute('virtual_network_id');
  }
  public set virtualNetworkId(value: string) {
    this._virtualNetworkId = value;
  }
  public resetVirtualNetworkId() {
    this._virtualNetworkId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get virtualNetworkIdInput() {
    return this._virtualNetworkId;
  }

  // long_term_backup_schedule - computed: false, optional: true, required: false
  private _longTermBackupSchedule = new OracleAutonomousDatabaseLongTermBackupScheduleOutputReference(this, "long_term_backup_schedule");
  public get longTermBackupSchedule() {
    return this._longTermBackupSchedule;
  }
  public putLongTermBackupSchedule(value: OracleAutonomousDatabaseLongTermBackupSchedule) {
    this._longTermBackupSchedule.internalValue = value;
  }
  public resetLongTermBackupSchedule() {
    this._longTermBackupSchedule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get longTermBackupScheduleInput() {
    return this._longTermBackupSchedule.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new OracleAutonomousDatabaseTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: OracleAutonomousDatabaseTimeouts) {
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
      admin_password: cdktn.stringToTerraform(this._adminPassword),
      allowed_ips: cdktn.listMapper(cdktn.stringToTerraform, false)(this._allowedIps),
      auto_scaling_enabled: cdktn.booleanToTerraform(this._autoScalingEnabled),
      auto_scaling_for_storage_enabled: cdktn.booleanToTerraform(this._autoScalingForStorageEnabled),
      backup_retention_period_in_days: cdktn.numberToTerraform(this._backupRetentionPeriodInDays),
      character_set: cdktn.stringToTerraform(this._characterSet),
      compute_count: cdktn.numberToTerraform(this._computeCount),
      compute_model: cdktn.stringToTerraform(this._computeModel),
      customer_contacts: cdktn.listMapper(cdktn.stringToTerraform, false)(this._customerContacts),
      data_storage_size_in_tbs: cdktn.numberToTerraform(this._dataStorageSizeInTbs),
      db_version: cdktn.stringToTerraform(this._dbVersion),
      db_workload: cdktn.stringToTerraform(this._dbWorkload),
      display_name: cdktn.stringToTerraform(this._displayName),
      id: cdktn.stringToTerraform(this._id),
      license_model: cdktn.stringToTerraform(this._licenseModel),
      location: cdktn.stringToTerraform(this._location),
      maintenance_patch_level: cdktn.stringToTerraform(this._maintenancePatchLevel),
      mtls_connection_required: cdktn.booleanToTerraform(this._mtlsConnectionRequired),
      name: cdktn.stringToTerraform(this._name),
      national_character_set: cdktn.stringToTerraform(this._nationalCharacterSet),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      subnet_id: cdktn.stringToTerraform(this._subnetId),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      virtual_network_id: cdktn.stringToTerraform(this._virtualNetworkId),
      long_term_backup_schedule: oracleAutonomousDatabaseLongTermBackupScheduleToTerraform(this._longTermBackupSchedule.internalValue),
      timeouts: oracleAutonomousDatabaseTimeoutsToTerraform(this._timeouts.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      admin_password: {
        value: cdktn.stringToHclTerraform(this._adminPassword),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      allowed_ips: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._allowedIps),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      auto_scaling_enabled: {
        value: cdktn.booleanToHclTerraform(this._autoScalingEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      auto_scaling_for_storage_enabled: {
        value: cdktn.booleanToHclTerraform(this._autoScalingForStorageEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      backup_retention_period_in_days: {
        value: cdktn.numberToHclTerraform(this._backupRetentionPeriodInDays),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      character_set: {
        value: cdktn.stringToHclTerraform(this._characterSet),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      compute_count: {
        value: cdktn.numberToHclTerraform(this._computeCount),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      compute_model: {
        value: cdktn.stringToHclTerraform(this._computeModel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      customer_contacts: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._customerContacts),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      data_storage_size_in_tbs: {
        value: cdktn.numberToHclTerraform(this._dataStorageSizeInTbs),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      db_version: {
        value: cdktn.stringToHclTerraform(this._dbVersion),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      db_workload: {
        value: cdktn.stringToHclTerraform(this._dbWorkload),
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
      license_model: {
        value: cdktn.stringToHclTerraform(this._licenseModel),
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
      maintenance_patch_level: {
        value: cdktn.stringToHclTerraform(this._maintenancePatchLevel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      mtls_connection_required: {
        value: cdktn.booleanToHclTerraform(this._mtlsConnectionRequired),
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
      national_character_set: {
        value: cdktn.stringToHclTerraform(this._nationalCharacterSet),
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
      virtual_network_id: {
        value: cdktn.stringToHclTerraform(this._virtualNetworkId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      long_term_backup_schedule: {
        value: oracleAutonomousDatabaseLongTermBackupScheduleToHclTerraform(this._longTermBackupSchedule.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "OracleAutonomousDatabaseLongTermBackupScheduleList",
      },
      timeouts: {
        value: oracleAutonomousDatabaseTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "OracleAutonomousDatabaseTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
