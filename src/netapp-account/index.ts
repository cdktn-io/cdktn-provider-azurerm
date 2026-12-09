/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface NetappAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#id NetappAccount#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The Azure Region in which to provision the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#location NetappAccount#location}
  */
  readonly location: string;
  /**
  * The name of the NetApp Account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#name NetappAccount#name}
  */
  readonly name: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#resource_group_name NetappAccount#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * A mapping of tags which should be assigned to the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#tags NetappAccount#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * active_directory block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#active_directory NetappAccount#active_directory}
  */
  readonly activeDirectory?: NetappAccountActiveDirectory;
  /**
  * identity block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#identity NetappAccount#identity}
  */
  readonly identity?: NetappAccountIdentity;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#timeouts NetappAccount#timeouts}
  */
  readonly timeouts?: NetappAccountTimeouts;
}
export interface NetappAccountActiveDirectoryLdapSearchScope {
  /**
  * The group DN, which overrides the base DN for group lookups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#group_dn NetappAccount#group_dn}
  */
  readonly groupDn?: string;
  /**
  * The custom LDAP search filter to be used when looking up group membership from LDAP server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#group_membership_filter NetappAccount#group_membership_filter}
  */
  readonly groupMembershipFilter?: string;
  /**
  * The user DN, which overrides the base DN for user lookups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#user_dn NetappAccount#user_dn}
  */
  readonly userDn?: string;
}

export function netappAccountActiveDirectoryLdapSearchScopeToTerraform(struct?: NetappAccountActiveDirectoryLdapSearchScopeOutputReference | NetappAccountActiveDirectoryLdapSearchScope): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    group_dn: cdktn.stringToTerraform(struct!.groupDn),
    group_membership_filter: cdktn.stringToTerraform(struct!.groupMembershipFilter),
    user_dn: cdktn.stringToTerraform(struct!.userDn),
  }
}


export function netappAccountActiveDirectoryLdapSearchScopeToHclTerraform(struct?: NetappAccountActiveDirectoryLdapSearchScopeOutputReference | NetappAccountActiveDirectoryLdapSearchScope): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    group_dn: {
      value: cdktn.stringToHclTerraform(struct!.groupDn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    group_membership_filter: {
      value: cdktn.stringToHclTerraform(struct!.groupMembershipFilter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    user_dn: {
      value: cdktn.stringToHclTerraform(struct!.userDn),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappAccountActiveDirectoryLdapSearchScopeOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappAccountActiveDirectoryLdapSearchScope | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._groupDn !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupDn = this._groupDn;
    }
    if (this._groupMembershipFilter !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupMembershipFilter = this._groupMembershipFilter;
    }
    if (this._userDn !== undefined) {
      hasAnyValues = true;
      internalValueResult.userDn = this._userDn;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappAccountActiveDirectoryLdapSearchScope | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._groupDn = undefined;
      this._groupMembershipFilter = undefined;
      this._userDn = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._groupDn = value.groupDn;
      this._groupMembershipFilter = value.groupMembershipFilter;
      this._userDn = value.userDn;
    }
  }

  // group_dn - computed: false, optional: true, required: false
  private _groupDn?: string; 
  public get groupDn() {
    return this.getStringAttribute('group_dn');
  }
  public set groupDn(value: string) {
    this._groupDn = value;
  }
  public resetGroupDn() {
    this._groupDn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupDnInput() {
    return this._groupDn;
  }

  // group_membership_filter - computed: false, optional: true, required: false
  private _groupMembershipFilter?: string; 
  public get groupMembershipFilter() {
    return this.getStringAttribute('group_membership_filter');
  }
  public set groupMembershipFilter(value: string) {
    this._groupMembershipFilter = value;
  }
  public resetGroupMembershipFilter() {
    this._groupMembershipFilter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupMembershipFilterInput() {
    return this._groupMembershipFilter;
  }

  // user_dn - computed: false, optional: true, required: false
  private _userDn?: string; 
  public get userDn() {
    return this.getStringAttribute('user_dn');
  }
  public set userDn(value: string) {
    this._userDn = value;
  }
  public resetUserDn() {
    this._userDn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userDnInput() {
    return this._userDn;
  }
}
export interface NetappAccountActiveDirectory {
  /**
  * Domain users to be added to the built-in Administrators Active Directory group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#administrator_users NetappAccount#administrator_users}
  */
  readonly administratorUsers?: string[];
  /**
  * If enabled, AES encryption will be enabled for SMB communication.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#aes_encryption_enabled NetappAccount#aes_encryption_enabled}
  */
  readonly aesEncryptionEnabled?: boolean | cdktn.IResolvable;
  /**
  * Domain users to be added to the built-in Backup Operators Active Directory group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#backup_users NetappAccount#backup_users}
  */
  readonly backupUsers?: string[];
  /**
  * A list of DNS server IP addresses for the Active Directory domain. Only allows `IPv4` addresses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#dns_servers NetappAccount#dns_servers}
  */
  readonly dnsServers: string[];
  /**
  * The name of the Active Directory domain.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#domain NetappAccount#domain}
  */
  readonly domain: string;
  /**
  * Whether traffic between the Domain Controller and SMB server is encrypted.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#domain_controller_connection_encryption_enabled NetappAccount#domain_controller_connection_encryption_enabled}
  */
  readonly domainControllerConnectionEncryptionEnabled?: boolean | cdktn.IResolvable;
  /**
  * Name of the Active Directory machine. This optional parameter is used only while creating kerberos volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#kerberos_ad_name NetappAccount#kerberos_ad_name}
  */
  readonly kerberosAdName?: string;
  /**
  * IP address of the KDC server (usually same the DC). This optional parameter is used only while creating kerberos volume.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#kerberos_kdc_ip NetappAccount#kerberos_kdc_ip}
  */
  readonly kerberosKdcIp?: string;
  /**
  * The preferred LDAP server IPs for the LDAP client.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#ldap_client_preferred_servers NetappAccount#ldap_client_preferred_servers}
  */
  readonly ldapClientPreferredServers?: string[];
  /**
  * Whether the LDAP traffic needs to be secured via TLS.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#ldap_over_tls_enabled NetappAccount#ldap_over_tls_enabled}
  */
  readonly ldapOverTlsEnabled?: boolean | cdktn.IResolvable;
  /**
  * Whether the LDAP traffic needs to be signed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#ldap_signing_enabled NetappAccount#ldap_signing_enabled}
  */
  readonly ldapSigningEnabled?: boolean | cdktn.IResolvable;
  /**
  * If enabled, NFS client local users can also (in addition to LDAP users) access the NFS volumes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#local_nfs_users_with_ldap_allowed NetappAccount#local_nfs_users_with_ldap_allowed}
  */
  readonly localNfsUsersWithLdapAllowed?: boolean | cdktn.IResolvable;
  /**
  * The Organizational Unit (OU) within the Windows Active Directory where machines will be created.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#organizational_unit NetappAccount#organizational_unit}
  */
  readonly organizationalUnit?: string;
  /**
  * The password associated with the `username`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#password NetappAccount#password}
  */
  readonly password: string;
  /**
  * Domain users to be given SeSecurityPrivilege privilege.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#security_users NetappAccount#security_users}
  */
  readonly securityUsers?: string[];
  /**
  * When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded Active Directory Certificate Service's self-signed root CA certificate, this optional parameter is used only for dual protocol with LDAP user-mapping volumes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#server_root_ca_certificate NetappAccount#server_root_ca_certificate}
  */
  readonly serverRootCaCertificate?: string;
  /**
  * The Active Directory site the service will limit Domain Controller discovery to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#site_name NetappAccount#site_name}
  */
  readonly siteName?: string;
  /**
  * The NetBIOS name which should be used for the NetApp SMB Server, which will be registered as a computer account in the AD and used to mount volumes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#smb_server_name NetappAccount#smb_server_name}
  */
  readonly smbServerName: string;
  /**
  * The Username of Active Directory Domain Administrator.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#username NetappAccount#username}
  */
  readonly username: string;
  /**
  * ldap_search_scope block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#ldap_search_scope NetappAccount#ldap_search_scope}
  */
  readonly ldapSearchScope?: NetappAccountActiveDirectoryLdapSearchScope;
}

export function netappAccountActiveDirectoryToTerraform(struct?: NetappAccountActiveDirectoryOutputReference | NetappAccountActiveDirectory): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    administrator_users: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.administratorUsers),
    aes_encryption_enabled: cdktn.booleanToTerraform(struct!.aesEncryptionEnabled),
    backup_users: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.backupUsers),
    dns_servers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.dnsServers),
    domain: cdktn.stringToTerraform(struct!.domain),
    domain_controller_connection_encryption_enabled: cdktn.booleanToTerraform(struct!.domainControllerConnectionEncryptionEnabled),
    kerberos_ad_name: cdktn.stringToTerraform(struct!.kerberosAdName),
    kerberos_kdc_ip: cdktn.stringToTerraform(struct!.kerberosKdcIp),
    ldap_client_preferred_servers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.ldapClientPreferredServers),
    ldap_over_tls_enabled: cdktn.booleanToTerraform(struct!.ldapOverTlsEnabled),
    ldap_signing_enabled: cdktn.booleanToTerraform(struct!.ldapSigningEnabled),
    local_nfs_users_with_ldap_allowed: cdktn.booleanToTerraform(struct!.localNfsUsersWithLdapAllowed),
    organizational_unit: cdktn.stringToTerraform(struct!.organizationalUnit),
    password: cdktn.stringToTerraform(struct!.password),
    security_users: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.securityUsers),
    server_root_ca_certificate: cdktn.stringToTerraform(struct!.serverRootCaCertificate),
    site_name: cdktn.stringToTerraform(struct!.siteName),
    smb_server_name: cdktn.stringToTerraform(struct!.smbServerName),
    username: cdktn.stringToTerraform(struct!.username),
    ldap_search_scope: netappAccountActiveDirectoryLdapSearchScopeToTerraform(struct!.ldapSearchScope),
  }
}


export function netappAccountActiveDirectoryToHclTerraform(struct?: NetappAccountActiveDirectoryOutputReference | NetappAccountActiveDirectory): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    administrator_users: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.administratorUsers),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    aes_encryption_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.aesEncryptionEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    backup_users: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.backupUsers),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    dns_servers: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.dnsServers),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    domain: {
      value: cdktn.stringToHclTerraform(struct!.domain),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    domain_controller_connection_encryption_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.domainControllerConnectionEncryptionEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    kerberos_ad_name: {
      value: cdktn.stringToHclTerraform(struct!.kerberosAdName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    kerberos_kdc_ip: {
      value: cdktn.stringToHclTerraform(struct!.kerberosKdcIp),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    ldap_client_preferred_servers: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.ldapClientPreferredServers),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    ldap_over_tls_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.ldapOverTlsEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    ldap_signing_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.ldapSigningEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    local_nfs_users_with_ldap_allowed: {
      value: cdktn.booleanToHclTerraform(struct!.localNfsUsersWithLdapAllowed),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    organizational_unit: {
      value: cdktn.stringToHclTerraform(struct!.organizationalUnit),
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
    security_users: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.securityUsers),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    server_root_ca_certificate: {
      value: cdktn.stringToHclTerraform(struct!.serverRootCaCertificate),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    site_name: {
      value: cdktn.stringToHclTerraform(struct!.siteName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    smb_server_name: {
      value: cdktn.stringToHclTerraform(struct!.smbServerName),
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
    ldap_search_scope: {
      value: netappAccountActiveDirectoryLdapSearchScopeToHclTerraform(struct!.ldapSearchScope),
      isBlock: true,
      type: "list",
      storageClassType: "NetappAccountActiveDirectoryLdapSearchScopeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NetappAccountActiveDirectoryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappAccountActiveDirectory | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._administratorUsers !== undefined) {
      hasAnyValues = true;
      internalValueResult.administratorUsers = this._administratorUsers;
    }
    if (this._aesEncryptionEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.aesEncryptionEnabled = this._aesEncryptionEnabled;
    }
    if (this._backupUsers !== undefined) {
      hasAnyValues = true;
      internalValueResult.backupUsers = this._backupUsers;
    }
    if (this._dnsServers !== undefined) {
      hasAnyValues = true;
      internalValueResult.dnsServers = this._dnsServers;
    }
    if (this._domain !== undefined) {
      hasAnyValues = true;
      internalValueResult.domain = this._domain;
    }
    if (this._domainControllerConnectionEncryptionEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.domainControllerConnectionEncryptionEnabled = this._domainControllerConnectionEncryptionEnabled;
    }
    if (this._kerberosAdName !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberosAdName = this._kerberosAdName;
    }
    if (this._kerberosKdcIp !== undefined) {
      hasAnyValues = true;
      internalValueResult.kerberosKdcIp = this._kerberosKdcIp;
    }
    if (this._ldapClientPreferredServers !== undefined) {
      hasAnyValues = true;
      internalValueResult.ldapClientPreferredServers = this._ldapClientPreferredServers;
    }
    if (this._ldapOverTlsEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.ldapOverTlsEnabled = this._ldapOverTlsEnabled;
    }
    if (this._ldapSigningEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.ldapSigningEnabled = this._ldapSigningEnabled;
    }
    if (this._localNfsUsersWithLdapAllowed !== undefined) {
      hasAnyValues = true;
      internalValueResult.localNfsUsersWithLdapAllowed = this._localNfsUsersWithLdapAllowed;
    }
    if (this._organizationalUnit !== undefined) {
      hasAnyValues = true;
      internalValueResult.organizationalUnit = this._organizationalUnit;
    }
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._securityUsers !== undefined) {
      hasAnyValues = true;
      internalValueResult.securityUsers = this._securityUsers;
    }
    if (this._serverRootCaCertificate !== undefined) {
      hasAnyValues = true;
      internalValueResult.serverRootCaCertificate = this._serverRootCaCertificate;
    }
    if (this._siteName !== undefined) {
      hasAnyValues = true;
      internalValueResult.siteName = this._siteName;
    }
    if (this._smbServerName !== undefined) {
      hasAnyValues = true;
      internalValueResult.smbServerName = this._smbServerName;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    if (this._ldapSearchScope?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.ldapSearchScope = this._ldapSearchScope?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NetappAccountActiveDirectory | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._administratorUsers = undefined;
      this._aesEncryptionEnabled = undefined;
      this._backupUsers = undefined;
      this._dnsServers = undefined;
      this._domain = undefined;
      this._domainControllerConnectionEncryptionEnabled = undefined;
      this._kerberosAdName = undefined;
      this._kerberosKdcIp = undefined;
      this._ldapClientPreferredServers = undefined;
      this._ldapOverTlsEnabled = undefined;
      this._ldapSigningEnabled = undefined;
      this._localNfsUsersWithLdapAllowed = undefined;
      this._organizationalUnit = undefined;
      this._password = undefined;
      this._securityUsers = undefined;
      this._serverRootCaCertificate = undefined;
      this._siteName = undefined;
      this._smbServerName = undefined;
      this._username = undefined;
      this._ldapSearchScope.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._administratorUsers = value.administratorUsers;
      this._aesEncryptionEnabled = value.aesEncryptionEnabled;
      this._backupUsers = value.backupUsers;
      this._dnsServers = value.dnsServers;
      this._domain = value.domain;
      this._domainControllerConnectionEncryptionEnabled = value.domainControllerConnectionEncryptionEnabled;
      this._kerberosAdName = value.kerberosAdName;
      this._kerberosKdcIp = value.kerberosKdcIp;
      this._ldapClientPreferredServers = value.ldapClientPreferredServers;
      this._ldapOverTlsEnabled = value.ldapOverTlsEnabled;
      this._ldapSigningEnabled = value.ldapSigningEnabled;
      this._localNfsUsersWithLdapAllowed = value.localNfsUsersWithLdapAllowed;
      this._organizationalUnit = value.organizationalUnit;
      this._password = value.password;
      this._securityUsers = value.securityUsers;
      this._serverRootCaCertificate = value.serverRootCaCertificate;
      this._siteName = value.siteName;
      this._smbServerName = value.smbServerName;
      this._username = value.username;
      this._ldapSearchScope.internalValue = value.ldapSearchScope;
    }
  }

  // administrator_users - computed: false, optional: true, required: false
  private _administratorUsers?: string[]; 
  public get administratorUsers() {
    return cdktn.Fn.tolist(this.getListAttribute('administrator_users'));
  }
  public set administratorUsers(value: string[]) {
    this._administratorUsers = value;
  }
  public resetAdministratorUsers() {
    this._administratorUsers = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get administratorUsersInput() {
    return this._administratorUsers;
  }

  // aes_encryption_enabled - computed: false, optional: true, required: false
  private _aesEncryptionEnabled?: boolean | cdktn.IResolvable; 
  public get aesEncryptionEnabled() {
    return this.getBooleanAttribute('aes_encryption_enabled');
  }
  public set aesEncryptionEnabled(value: boolean | cdktn.IResolvable) {
    this._aesEncryptionEnabled = value;
  }
  public resetAesEncryptionEnabled() {
    this._aesEncryptionEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aesEncryptionEnabledInput() {
    return this._aesEncryptionEnabled;
  }

  // backup_users - computed: false, optional: true, required: false
  private _backupUsers?: string[]; 
  public get backupUsers() {
    return cdktn.Fn.tolist(this.getListAttribute('backup_users'));
  }
  public set backupUsers(value: string[]) {
    this._backupUsers = value;
  }
  public resetBackupUsers() {
    this._backupUsers = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get backupUsersInput() {
    return this._backupUsers;
  }

  // dns_servers - computed: false, optional: false, required: true
  private _dnsServers?: string[]; 
  public get dnsServers() {
    return this.getListAttribute('dns_servers');
  }
  public set dnsServers(value: string[]) {
    this._dnsServers = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dnsServersInput() {
    return this._dnsServers;
  }

  // domain - computed: false, optional: false, required: true
  private _domain?: string; 
  public get domain() {
    return this.getStringAttribute('domain');
  }
  public set domain(value: string) {
    this._domain = value;
  }
  // Temporarily expose input value. Use with caution.
  public get domainInput() {
    return this._domain;
  }

  // domain_controller_connection_encryption_enabled - computed: false, optional: true, required: false
  private _domainControllerConnectionEncryptionEnabled?: boolean | cdktn.IResolvable; 
  public get domainControllerConnectionEncryptionEnabled() {
    return this.getBooleanAttribute('domain_controller_connection_encryption_enabled');
  }
  public set domainControllerConnectionEncryptionEnabled(value: boolean | cdktn.IResolvable) {
    this._domainControllerConnectionEncryptionEnabled = value;
  }
  public resetDomainControllerConnectionEncryptionEnabled() {
    this._domainControllerConnectionEncryptionEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get domainControllerConnectionEncryptionEnabledInput() {
    return this._domainControllerConnectionEncryptionEnabled;
  }

  // kerberos_ad_name - computed: false, optional: true, required: false
  private _kerberosAdName?: string; 
  public get kerberosAdName() {
    return this.getStringAttribute('kerberos_ad_name');
  }
  public set kerberosAdName(value: string) {
    this._kerberosAdName = value;
  }
  public resetKerberosAdName() {
    this._kerberosAdName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberosAdNameInput() {
    return this._kerberosAdName;
  }

  // kerberos_kdc_ip - computed: false, optional: true, required: false
  private _kerberosKdcIp?: string; 
  public get kerberosKdcIp() {
    return this.getStringAttribute('kerberos_kdc_ip');
  }
  public set kerberosKdcIp(value: string) {
    this._kerberosKdcIp = value;
  }
  public resetKerberosKdcIp() {
    this._kerberosKdcIp = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get kerberosKdcIpInput() {
    return this._kerberosKdcIp;
  }

  // ldap_client_preferred_servers - computed: false, optional: true, required: false
  private _ldapClientPreferredServers?: string[]; 
  public get ldapClientPreferredServers() {
    return this.getListAttribute('ldap_client_preferred_servers');
  }
  public set ldapClientPreferredServers(value: string[]) {
    this._ldapClientPreferredServers = value;
  }
  public resetLdapClientPreferredServers() {
    this._ldapClientPreferredServers = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ldapClientPreferredServersInput() {
    return this._ldapClientPreferredServers;
  }

  // ldap_over_tls_enabled - computed: false, optional: true, required: false
  private _ldapOverTlsEnabled?: boolean | cdktn.IResolvable; 
  public get ldapOverTlsEnabled() {
    return this.getBooleanAttribute('ldap_over_tls_enabled');
  }
  public set ldapOverTlsEnabled(value: boolean | cdktn.IResolvable) {
    this._ldapOverTlsEnabled = value;
  }
  public resetLdapOverTlsEnabled() {
    this._ldapOverTlsEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ldapOverTlsEnabledInput() {
    return this._ldapOverTlsEnabled;
  }

  // ldap_signing_enabled - computed: false, optional: true, required: false
  private _ldapSigningEnabled?: boolean | cdktn.IResolvable; 
  public get ldapSigningEnabled() {
    return this.getBooleanAttribute('ldap_signing_enabled');
  }
  public set ldapSigningEnabled(value: boolean | cdktn.IResolvable) {
    this._ldapSigningEnabled = value;
  }
  public resetLdapSigningEnabled() {
    this._ldapSigningEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ldapSigningEnabledInput() {
    return this._ldapSigningEnabled;
  }

  // local_nfs_users_with_ldap_allowed - computed: false, optional: true, required: false
  private _localNfsUsersWithLdapAllowed?: boolean | cdktn.IResolvable; 
  public get localNfsUsersWithLdapAllowed() {
    return this.getBooleanAttribute('local_nfs_users_with_ldap_allowed');
  }
  public set localNfsUsersWithLdapAllowed(value: boolean | cdktn.IResolvable) {
    this._localNfsUsersWithLdapAllowed = value;
  }
  public resetLocalNfsUsersWithLdapAllowed() {
    this._localNfsUsersWithLdapAllowed = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get localNfsUsersWithLdapAllowedInput() {
    return this._localNfsUsersWithLdapAllowed;
  }

  // organizational_unit - computed: false, optional: true, required: false
  private _organizationalUnit?: string; 
  public get organizationalUnit() {
    return this.getStringAttribute('organizational_unit');
  }
  public set organizationalUnit(value: string) {
    this._organizationalUnit = value;
  }
  public resetOrganizationalUnit() {
    this._organizationalUnit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get organizationalUnitInput() {
    return this._organizationalUnit;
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

  // security_users - computed: false, optional: true, required: false
  private _securityUsers?: string[]; 
  public get securityUsers() {
    return cdktn.Fn.tolist(this.getListAttribute('security_users'));
  }
  public set securityUsers(value: string[]) {
    this._securityUsers = value;
  }
  public resetSecurityUsers() {
    this._securityUsers = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get securityUsersInput() {
    return this._securityUsers;
  }

  // server_root_ca_certificate - computed: false, optional: true, required: false
  private _serverRootCaCertificate?: string; 
  public get serverRootCaCertificate() {
    return this.getStringAttribute('server_root_ca_certificate');
  }
  public set serverRootCaCertificate(value: string) {
    this._serverRootCaCertificate = value;
  }
  public resetServerRootCaCertificate() {
    this._serverRootCaCertificate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serverRootCaCertificateInput() {
    return this._serverRootCaCertificate;
  }

  // site_name - computed: false, optional: true, required: false
  private _siteName?: string; 
  public get siteName() {
    return this.getStringAttribute('site_name');
  }
  public set siteName(value: string) {
    this._siteName = value;
  }
  public resetSiteName() {
    this._siteName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get siteNameInput() {
    return this._siteName;
  }

  // smb_server_name - computed: false, optional: false, required: true
  private _smbServerName?: string; 
  public get smbServerName() {
    return this.getStringAttribute('smb_server_name');
  }
  public set smbServerName(value: string) {
    this._smbServerName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get smbServerNameInput() {
    return this._smbServerName;
  }

  // username - computed: false, optional: false, required: true
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }

  // ldap_search_scope - computed: false, optional: true, required: false
  private _ldapSearchScope = new NetappAccountActiveDirectoryLdapSearchScopeOutputReference(this, "ldap_search_scope");
  public get ldapSearchScope() {
    return this._ldapSearchScope;
  }
  public putLdapSearchScope(value: NetappAccountActiveDirectoryLdapSearchScope) {
    this._ldapSearchScope.internalValue = value;
  }
  public resetLdapSearchScope() {
    this._ldapSearchScope.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ldapSearchScopeInput() {
    return this._ldapSearchScope.internalValue;
  }
}
export interface NetappAccountIdentity {
  /**
  * A set of User Assigned Managed Identity IDs to assign to this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#identity_ids NetappAccount#identity_ids}
  */
  readonly identityIds?: string[];
  /**
  * The type of Managed Service Identity to configure on this resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#type NetappAccount#type}
  */
  readonly type: string;
}

export function netappAccountIdentityToTerraform(struct?: NetappAccountIdentityOutputReference | NetappAccountIdentity): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    identity_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.identityIds),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function netappAccountIdentityToHclTerraform(struct?: NetappAccountIdentityOutputReference | NetappAccountIdentity): any {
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

export class NetappAccountIdentityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): NetappAccountIdentity | undefined {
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

  public set internalValue(value: NetappAccountIdentity | undefined) {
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
export interface NetappAccountTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#create NetappAccount#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#delete NetappAccount#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#read NetappAccount#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#update NetappAccount#update}
  */
  readonly update?: string;
}

export function netappAccountTimeoutsToTerraform(struct?: NetappAccountTimeouts | cdktn.IResolvable): any {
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


export function netappAccountTimeoutsToHclTerraform(struct?: NetappAccountTimeouts | cdktn.IResolvable): any {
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

export class NetappAccountTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): NetappAccountTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: NetappAccountTimeouts | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account azurerm_netapp_account}
*/
export class NetappAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_netapp_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a NetappAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the NetappAccount to import
  * @param importFromId The id of the existing NetappAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the NetappAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_netapp_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/netapp_account azurerm_netapp_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options NetappAccountConfig
  */
  public constructor(scope: Construct, id: string, config: NetappAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_netapp_account',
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
    this._resourceGroupName = config.resourceGroupName;
    this._tags = config.tags;
    this._activeDirectory.internalValue = config.activeDirectory;
    this._identity.internalValue = config.identity;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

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

  // active_directory - computed: false, optional: true, required: false
  private _activeDirectory = new NetappAccountActiveDirectoryOutputReference(this, "active_directory");
  public get activeDirectory() {
    return this._activeDirectory;
  }
  public putActiveDirectory(value: NetappAccountActiveDirectory) {
    this._activeDirectory.internalValue = value;
  }
  public resetActiveDirectory() {
    this._activeDirectory.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get activeDirectoryInput() {
    return this._activeDirectory.internalValue;
  }

  // identity - computed: false, optional: true, required: false
  private _identity = new NetappAccountIdentityOutputReference(this, "identity");
  public get identity() {
    return this._identity;
  }
  public putIdentity(value: NetappAccountIdentity) {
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
  private _timeouts = new NetappAccountTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: NetappAccountTimeouts) {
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
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      active_directory: netappAccountActiveDirectoryToTerraform(this._activeDirectory.internalValue),
      identity: netappAccountIdentityToTerraform(this._identity.internalValue),
      timeouts: netappAccountTimeoutsToTerraform(this._timeouts.internalValue),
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
      active_directory: {
        value: netappAccountActiveDirectoryToHclTerraform(this._activeDirectory.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappAccountActiveDirectoryList",
      },
      identity: {
        value: netappAccountIdentityToHclTerraform(this._identity.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "NetappAccountIdentityList",
      },
      timeouts: {
        value: netappAccountTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "NetappAccountTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
