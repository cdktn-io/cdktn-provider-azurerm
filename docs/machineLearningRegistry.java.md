# `machineLearningRegistry` Submodule <a name="`machineLearningRegistry` Submodule" id="@cdktn/provider-azurerm.machineLearningRegistry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### MachineLearningRegistry <a name="MachineLearningRegistry" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry | azurerm_machine_learning_registry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistry;

MachineLearningRegistry.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .identity(MachineLearningRegistryIdentity)
    .location(java.lang.String)
    .name(java.lang.String)
    .resourceGroupName(java.lang.String)
//  .id(java.lang.String)
//  .publicNetworkAccess(java.lang.String)
//  .replicationRegion(IResolvable|java.util.List<MachineLearningRegistryReplicationRegion>)
//  .systemCreatedStorageAccountHierarchicalNamespaceEnabled(java.lang.Boolean|IResolvable)
//  .systemCreatedStorageAccountType(java.lang.String)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .timeouts(MachineLearningRegistryTimeouts)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.identity">identity</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | identity block. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.location">location</a></code> | <code>java.lang.String</code> | The Azure Region in which to provision the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name \| MachineLearningRegistry#name}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.resourceGroupName">resourceGroupName</a></code> | <code>java.lang.String</code> | The name of the resource group in which to create the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id \| MachineLearningRegistry#id}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.publicNetworkAccess">publicNetworkAccess</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access \| MachineLearningRegistry#public_network_access}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.replicationRegion">replicationRegion</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>></code> | replication_region block. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled \| MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type \| MachineLearningRegistry#system_created_storage_account_type}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | A mapping of tags which should be assigned to the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | timeouts block. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `identity`<sup>Required</sup> <a name="identity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.identity"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity | MachineLearningRegistry#identity}

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.location"></a>

- *Type:* java.lang.String

The Azure Region in which to provision the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location | MachineLearningRegistry#location}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name | MachineLearningRegistry#name}.

---

##### `resourceGroupName`<sup>Required</sup> <a name="resourceGroupName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.resourceGroupName"></a>

- *Type:* java.lang.String

The name of the resource group in which to create the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#resource_group_name | MachineLearningRegistry#resource_group_name}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id | MachineLearningRegistry#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `publicNetworkAccess`<sup>Optional</sup> <a name="publicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.publicNetworkAccess"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access | MachineLearningRegistry#public_network_access}.

---

##### `replicationRegion`<sup>Optional</sup> <a name="replicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.replicationRegion"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>>

replication_region block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#replication_region | MachineLearningRegistry#replication_region}

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled | MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}.

---

##### `systemCreatedStorageAccountType`<sup>Optional</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.systemCreatedStorageAccountType"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type | MachineLearningRegistry#system_created_storage_account_type}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.tags"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

A mapping of tags which should be assigned to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#tags | MachineLearningRegistry#tags}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.timeouts"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#timeouts | MachineLearningRegistry#timeouts}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putIdentity">putIdentity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putReplicationRegion">putReplicationRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putTimeouts">putTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetPublicNetworkAccess">resetPublicNetworkAccess</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetReplicationRegion">resetReplicationRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled">resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetSystemCreatedStorageAccountType">resetSystemCreatedStorageAccountType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetTimeouts">resetTimeouts</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putIdentity` <a name="putIdentity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putIdentity"></a>

```java
public void putIdentity(MachineLearningRegistryIdentity value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putIdentity.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

---

##### `putReplicationRegion` <a name="putReplicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putReplicationRegion"></a>

```java
public void putReplicationRegion(IResolvable|java.util.List<MachineLearningRegistryReplicationRegion> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putReplicationRegion.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>>

---

##### `putTimeouts` <a name="putTimeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putTimeouts"></a>

```java
public void putTimeouts(MachineLearningRegistryTimeouts value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putTimeouts.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

---

##### `resetId` <a name="resetId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetId"></a>

```java
public void resetId()
```

##### `resetPublicNetworkAccess` <a name="resetPublicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetPublicNetworkAccess"></a>

```java
public void resetPublicNetworkAccess()
```

##### `resetReplicationRegion` <a name="resetReplicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetReplicationRegion"></a>

```java
public void resetReplicationRegion()
```

##### `resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled` <a name="resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```java
public void resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled()
```

##### `resetSystemCreatedStorageAccountType` <a name="resetSystemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetSystemCreatedStorageAccountType"></a>

```java
public void resetSystemCreatedStorageAccountType()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetTags"></a>

```java
public void resetTags()
```

##### `resetTimeouts` <a name="resetTimeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetTimeouts"></a>

```java
public void resetTimeouts()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a MachineLearningRegistry resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isConstruct"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistry;

MachineLearningRegistry.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformElement"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistry;

MachineLearningRegistry.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformResource"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistry;

MachineLearningRegistry.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistry;

MachineLearningRegistry.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),MachineLearningRegistry.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a MachineLearningRegistry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the MachineLearningRegistry to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing MachineLearningRegistry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the MachineLearningRegistry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.discoveryUrl">discoveryUrl</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identity">identity</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference">MachineLearningRegistryIdentityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.intellectualPropertyPublisher">intellectualPropertyPublisher</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.machineLearningFlowRegistryUri">machineLearningFlowRegistryUri</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.managedResourceGroupId">managedResourceGroupId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegion">replicationRegion</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList">MachineLearningRegistryReplicationRegionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryId">systemCreatedContainerRegistryId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryName">systemCreatedContainerRegistryName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountId">systemCreatedStorageAccountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountName">systemCreatedStorageAccountName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference">MachineLearningRegistryTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identityInput">identityInput</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.locationInput">locationInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccessInput">publicNetworkAccessInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegionInput">replicationRegionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupNameInput">resourceGroupNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput">systemCreatedStorageAccountHierarchicalNamespaceEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountTypeInput">systemCreatedStorageAccountTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tagsInput">tagsInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeoutsInput">timeoutsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.location">location</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccess">publicNetworkAccess</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupName">resourceGroupName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `discoveryUrl`<sup>Required</sup> <a name="discoveryUrl" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.discoveryUrl"></a>

```java
public java.lang.String getDiscoveryUrl();
```

- *Type:* java.lang.String

---

##### `identity`<sup>Required</sup> <a name="identity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identity"></a>

```java
public MachineLearningRegistryIdentityOutputReference getIdentity();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference">MachineLearningRegistryIdentityOutputReference</a>

---

##### `intellectualPropertyPublisher`<sup>Required</sup> <a name="intellectualPropertyPublisher" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.intellectualPropertyPublisher"></a>

```java
public java.lang.String getIntellectualPropertyPublisher();
```

- *Type:* java.lang.String

---

##### `machineLearningFlowRegistryUri`<sup>Required</sup> <a name="machineLearningFlowRegistryUri" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.machineLearningFlowRegistryUri"></a>

```java
public java.lang.String getMachineLearningFlowRegistryUri();
```

- *Type:* java.lang.String

---

##### `managedResourceGroupId`<sup>Required</sup> <a name="managedResourceGroupId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.managedResourceGroupId"></a>

```java
public java.lang.String getManagedResourceGroupId();
```

- *Type:* java.lang.String

---

##### `replicationRegion`<sup>Required</sup> <a name="replicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegion"></a>

```java
public MachineLearningRegistryReplicationRegionList getReplicationRegion();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList">MachineLearningRegistryReplicationRegionList</a>

---

##### `systemCreatedContainerRegistryId`<sup>Required</sup> <a name="systemCreatedContainerRegistryId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryId"></a>

```java
public java.lang.String getSystemCreatedContainerRegistryId();
```

- *Type:* java.lang.String

---

##### `systemCreatedContainerRegistryName`<sup>Required</sup> <a name="systemCreatedContainerRegistryName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryName"></a>

```java
public java.lang.String getSystemCreatedContainerRegistryName();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountId`<sup>Required</sup> <a name="systemCreatedStorageAccountId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountId"></a>

```java
public java.lang.String getSystemCreatedStorageAccountId();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountName`<sup>Required</sup> <a name="systemCreatedStorageAccountName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountName"></a>

```java
public java.lang.String getSystemCreatedStorageAccountName();
```

- *Type:* java.lang.String

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeouts"></a>

```java
public MachineLearningRegistryTimeoutsOutputReference getTimeouts();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference">MachineLearningRegistryTimeoutsOutputReference</a>

---

##### `identityInput`<sup>Optional</sup> <a name="identityInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identityInput"></a>

```java
public MachineLearningRegistryIdentity getIdentityInput();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `locationInput`<sup>Optional</sup> <a name="locationInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.locationInput"></a>

```java
public java.lang.String getLocationInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `publicNetworkAccessInput`<sup>Optional</sup> <a name="publicNetworkAccessInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccessInput"></a>

```java
public java.lang.String getPublicNetworkAccessInput();
```

- *Type:* java.lang.String

---

##### `replicationRegionInput`<sup>Optional</sup> <a name="replicationRegionInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegionInput"></a>

```java
public IResolvable|java.util.List<MachineLearningRegistryReplicationRegion> getReplicationRegionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>>

---

##### `resourceGroupNameInput`<sup>Optional</sup> <a name="resourceGroupNameInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupNameInput"></a>

```java
public java.lang.String getResourceGroupNameInput();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabledInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabledInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getSystemCreatedStorageAccountHierarchicalNamespaceEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `systemCreatedStorageAccountTypeInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountTypeInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountTypeInput"></a>

```java
public java.lang.String getSystemCreatedStorageAccountTypeInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tagsInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `timeoutsInput`<sup>Optional</sup> <a name="timeoutsInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeoutsInput"></a>

```java
public IResolvable|MachineLearningRegistryTimeouts getTimeoutsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `publicNetworkAccess`<sup>Required</sup> <a name="publicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccess"></a>

```java
public java.lang.String getPublicNetworkAccess();
```

- *Type:* java.lang.String

---

##### `resourceGroupName`<sup>Required</sup> <a name="resourceGroupName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupName"></a>

```java
public java.lang.String getResourceGroupName();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Required</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```java
public java.lang.Boolean|IResolvable getSystemCreatedStorageAccountHierarchicalNamespaceEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `systemCreatedStorageAccountType`<sup>Required</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountType"></a>

```java
public java.lang.String getSystemCreatedStorageAccountType();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### MachineLearningRegistryConfig <a name="MachineLearningRegistryConfig" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryConfig;

MachineLearningRegistryConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .identity(MachineLearningRegistryIdentity)
    .location(java.lang.String)
    .name(java.lang.String)
    .resourceGroupName(java.lang.String)
//  .id(java.lang.String)
//  .publicNetworkAccess(java.lang.String)
//  .replicationRegion(IResolvable|java.util.List<MachineLearningRegistryReplicationRegion>)
//  .systemCreatedStorageAccountHierarchicalNamespaceEnabled(java.lang.Boolean|IResolvable)
//  .systemCreatedStorageAccountType(java.lang.String)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .timeouts(MachineLearningRegistryTimeouts)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.identity">identity</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | identity block. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.location">location</a></code> | <code>java.lang.String</code> | The Azure Region in which to provision the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name \| MachineLearningRegistry#name}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.resourceGroupName">resourceGroupName</a></code> | <code>java.lang.String</code> | The name of the resource group in which to create the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id \| MachineLearningRegistry#id}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.publicNetworkAccess">publicNetworkAccess</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access \| MachineLearningRegistry#public_network_access}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.replicationRegion">replicationRegion</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>></code> | replication_region block. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled \| MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type \| MachineLearningRegistry#system_created_storage_account_type}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | A mapping of tags which should be assigned to the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | timeouts block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `identity`<sup>Required</sup> <a name="identity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.identity"></a>

```java
public MachineLearningRegistryIdentity getIdentity();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity | MachineLearningRegistry#identity}

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

The Azure Region in which to provision the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location | MachineLearningRegistry#location}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name | MachineLearningRegistry#name}.

---

##### `resourceGroupName`<sup>Required</sup> <a name="resourceGroupName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.resourceGroupName"></a>

```java
public java.lang.String getResourceGroupName();
```

- *Type:* java.lang.String

The name of the resource group in which to create the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#resource_group_name | MachineLearningRegistry#resource_group_name}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id | MachineLearningRegistry#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `publicNetworkAccess`<sup>Optional</sup> <a name="publicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.publicNetworkAccess"></a>

```java
public java.lang.String getPublicNetworkAccess();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access | MachineLearningRegistry#public_network_access}.

---

##### `replicationRegion`<sup>Optional</sup> <a name="replicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.replicationRegion"></a>

```java
public IResolvable|java.util.List<MachineLearningRegistryReplicationRegion> getReplicationRegion();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>>

replication_region block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#replication_region | MachineLearningRegistry#replication_region}

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```java
public java.lang.Boolean|IResolvable getSystemCreatedStorageAccountHierarchicalNamespaceEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled | MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}.

---

##### `systemCreatedStorageAccountType`<sup>Optional</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountType"></a>

```java
public java.lang.String getSystemCreatedStorageAccountType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type | MachineLearningRegistry#system_created_storage_account_type}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

A mapping of tags which should be assigned to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#tags | MachineLearningRegistry#tags}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.timeouts"></a>

```java
public MachineLearningRegistryTimeouts getTimeouts();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#timeouts | MachineLearningRegistry#timeouts}

---

### MachineLearningRegistryIdentity <a name="MachineLearningRegistryIdentity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryIdentity;

MachineLearningRegistryIdentity.builder()
    .type(java.lang.String)
//  .identityIds(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.type">type</a></code> | <code>java.lang.String</code> | The type of Managed Service Identity to configure on this resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.identityIds">identityIds</a></code> | <code>java.util.List<java.lang.String></code> | A set of User Assigned Managed Identity IDs to assign to this resource. |

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

The type of Managed Service Identity to configure on this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#type | MachineLearningRegistry#type}

---

##### `identityIds`<sup>Optional</sup> <a name="identityIds" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.identityIds"></a>

```java
public java.util.List<java.lang.String> getIdentityIds();
```

- *Type:* java.util.List<java.lang.String>

A set of User Assigned Managed Identity IDs to assign to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity_ids | MachineLearningRegistry#identity_ids}

---

### MachineLearningRegistryReplicationRegion <a name="MachineLearningRegistryReplicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryReplicationRegion;

MachineLearningRegistryReplicationRegion.builder()
    .location(java.lang.String)
//  .systemCreatedStorageAccountHierarchicalNamespaceEnabled(java.lang.Boolean|IResolvable)
//  .systemCreatedStorageAccountType(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.location">location</a></code> | <code>java.lang.String</code> | The Azure Region in which to provision the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled \| MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type \| MachineLearningRegistry#system_created_storage_account_type}. |

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

The Azure Region in which to provision the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location | MachineLearningRegistry#location}

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```java
public java.lang.Boolean|IResolvable getSystemCreatedStorageAccountHierarchicalNamespaceEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled | MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}.

---

##### `systemCreatedStorageAccountType`<sup>Optional</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountType"></a>

```java
public java.lang.String getSystemCreatedStorageAccountType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type | MachineLearningRegistry#system_created_storage_account_type}.

---

### MachineLearningRegistryTimeouts <a name="MachineLearningRegistryTimeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryTimeouts;

MachineLearningRegistryTimeouts.builder()
//  .create(java.lang.String)
//  .delete(java.lang.String)
//  .read(java.lang.String)
//  .update(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.create">create</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#create \| MachineLearningRegistry#create}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.delete">delete</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#delete \| MachineLearningRegistry#delete}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.read">read</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#read \| MachineLearningRegistry#read}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.update">update</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#update \| MachineLearningRegistry#update}. |

---

##### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.create"></a>

```java
public java.lang.String getCreate();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#create | MachineLearningRegistry#create}.

---

##### `delete`<sup>Optional</sup> <a name="delete" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.delete"></a>

```java
public java.lang.String getDelete();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#delete | MachineLearningRegistry#delete}.

---

##### `read`<sup>Optional</sup> <a name="read" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.read"></a>

```java
public java.lang.String getRead();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#read | MachineLearningRegistry#read}.

---

##### `update`<sup>Optional</sup> <a name="update" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.update"></a>

```java
public java.lang.String getUpdate();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#update | MachineLearningRegistry#update}.

---

## Classes <a name="Classes" id="Classes"></a>

### MachineLearningRegistryIdentityOutputReference <a name="MachineLearningRegistryIdentityOutputReference" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryIdentityOutputReference;

new MachineLearningRegistryIdentityOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resetIdentityIds">resetIdentityIds</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIdentityIds` <a name="resetIdentityIds" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resetIdentityIds"></a>

```java
public void resetIdentityIds()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.principalId">principalId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.tenantId">tenantId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIdsInput">identityIdsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.typeInput">typeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIds">identityIds</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `principalId`<sup>Required</sup> <a name="principalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.principalId"></a>

```java
public java.lang.String getPrincipalId();
```

- *Type:* java.lang.String

---

##### `tenantId`<sup>Required</sup> <a name="tenantId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.tenantId"></a>

```java
public java.lang.String getTenantId();
```

- *Type:* java.lang.String

---

##### `identityIdsInput`<sup>Optional</sup> <a name="identityIdsInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIdsInput"></a>

```java
public java.util.List<java.lang.String> getIdentityIdsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.typeInput"></a>

```java
public java.lang.String getTypeInput();
```

- *Type:* java.lang.String

---

##### `identityIds`<sup>Required</sup> <a name="identityIds" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIds"></a>

```java
public java.util.List<java.lang.String> getIdentityIds();
```

- *Type:* java.util.List<java.lang.String>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.internalValue"></a>

```java
public MachineLearningRegistryIdentity getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

---


### MachineLearningRegistryReplicationRegionList <a name="MachineLearningRegistryReplicationRegionList" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryReplicationRegionList;

new MachineLearningRegistryReplicationRegionList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.get"></a>

```java
public MachineLearningRegistryReplicationRegionOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.internalValue"></a>

```java
public IResolvable|java.util.List<MachineLearningRegistryReplicationRegion> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>>

---


### MachineLearningRegistryReplicationRegionOutputReference <a name="MachineLearningRegistryReplicationRegionOutputReference" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryReplicationRegionOutputReference;

new MachineLearningRegistryReplicationRegionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled">resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resetSystemCreatedStorageAccountType">resetSystemCreatedStorageAccountType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled` <a name="resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```java
public void resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled()
```

##### `resetSystemCreatedStorageAccountType` <a name="resetSystemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resetSystemCreatedStorageAccountType"></a>

```java
public void resetSystemCreatedStorageAccountType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryId">systemCreatedContainerRegistryId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryName">systemCreatedContainerRegistryName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountId">systemCreatedStorageAccountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountName">systemCreatedStorageAccountName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.locationInput">locationInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput">systemCreatedStorageAccountHierarchicalNamespaceEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountTypeInput">systemCreatedStorageAccountTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.location">location</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `systemCreatedContainerRegistryId`<sup>Required</sup> <a name="systemCreatedContainerRegistryId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryId"></a>

```java
public java.lang.String getSystemCreatedContainerRegistryId();
```

- *Type:* java.lang.String

---

##### `systemCreatedContainerRegistryName`<sup>Required</sup> <a name="systemCreatedContainerRegistryName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryName"></a>

```java
public java.lang.String getSystemCreatedContainerRegistryName();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountId`<sup>Required</sup> <a name="systemCreatedStorageAccountId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountId"></a>

```java
public java.lang.String getSystemCreatedStorageAccountId();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountName`<sup>Required</sup> <a name="systemCreatedStorageAccountName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountName"></a>

```java
public java.lang.String getSystemCreatedStorageAccountName();
```

- *Type:* java.lang.String

---

##### `locationInput`<sup>Optional</sup> <a name="locationInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.locationInput"></a>

```java
public java.lang.String getLocationInput();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabledInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabledInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getSystemCreatedStorageAccountHierarchicalNamespaceEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `systemCreatedStorageAccountTypeInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountTypeInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountTypeInput"></a>

```java
public java.lang.String getSystemCreatedStorageAccountTypeInput();
```

- *Type:* java.lang.String

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Required</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```java
public java.lang.Boolean|IResolvable getSystemCreatedStorageAccountHierarchicalNamespaceEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `systemCreatedStorageAccountType`<sup>Required</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountType"></a>

```java
public java.lang.String getSystemCreatedStorageAccountType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.internalValue"></a>

```java
public IResolvable|MachineLearningRegistryReplicationRegion getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>

---


### MachineLearningRegistryTimeoutsOutputReference <a name="MachineLearningRegistryTimeoutsOutputReference" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.azurerm.machine_learning_registry.MachineLearningRegistryTimeoutsOutputReference;

new MachineLearningRegistryTimeoutsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetCreate">resetCreate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetDelete">resetDelete</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetRead">resetRead</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetUpdate">resetUpdate</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCreate` <a name="resetCreate" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetCreate"></a>

```java
public void resetCreate()
```

##### `resetDelete` <a name="resetDelete" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetDelete"></a>

```java
public void resetDelete()
```

##### `resetRead` <a name="resetRead" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetRead"></a>

```java
public void resetRead()
```

##### `resetUpdate` <a name="resetUpdate" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetUpdate"></a>

```java
public void resetUpdate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.createInput">createInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.deleteInput">deleteInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.readInput">readInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.updateInput">updateInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.create">create</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.delete">delete</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.read">read</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.update">update</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `createInput`<sup>Optional</sup> <a name="createInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.createInput"></a>

```java
public java.lang.String getCreateInput();
```

- *Type:* java.lang.String

---

##### `deleteInput`<sup>Optional</sup> <a name="deleteInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.deleteInput"></a>

```java
public java.lang.String getDeleteInput();
```

- *Type:* java.lang.String

---

##### `readInput`<sup>Optional</sup> <a name="readInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.readInput"></a>

```java
public java.lang.String getReadInput();
```

- *Type:* java.lang.String

---

##### `updateInput`<sup>Optional</sup> <a name="updateInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.updateInput"></a>

```java
public java.lang.String getUpdateInput();
```

- *Type:* java.lang.String

---

##### `create`<sup>Required</sup> <a name="create" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.create"></a>

```java
public java.lang.String getCreate();
```

- *Type:* java.lang.String

---

##### `delete`<sup>Required</sup> <a name="delete" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.delete"></a>

```java
public java.lang.String getDelete();
```

- *Type:* java.lang.String

---

##### `read`<sup>Required</sup> <a name="read" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.read"></a>

```java
public java.lang.String getRead();
```

- *Type:* java.lang.String

---

##### `update`<sup>Required</sup> <a name="update" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.update"></a>

```java
public java.lang.String getUpdate();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.internalValue"></a>

```java
public IResolvable|MachineLearningRegistryTimeouts getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

---



