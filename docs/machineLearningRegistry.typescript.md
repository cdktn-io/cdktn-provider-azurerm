# `machineLearningRegistry` Submodule <a name="`machineLearningRegistry` Submodule" id="@cdktn/provider-azurerm.machineLearningRegistry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### MachineLearningRegistry <a name="MachineLearningRegistry" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry | azurerm_machine_learning_registry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

new machineLearningRegistry.MachineLearningRegistry(scope: Construct, id: string, config: MachineLearningRegistryConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig">MachineLearningRegistryConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig">MachineLearningRegistryConfig</a>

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

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putIdentity` <a name="putIdentity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putIdentity"></a>

```typescript
public putIdentity(value: MachineLearningRegistryIdentity): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putIdentity.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

---

##### `putReplicationRegion` <a name="putReplicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putReplicationRegion"></a>

```typescript
public putReplicationRegion(value: IResolvable | MachineLearningRegistryReplicationRegion[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putReplicationRegion.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]

---

##### `putTimeouts` <a name="putTimeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putTimeouts"></a>

```typescript
public putTimeouts(value: MachineLearningRegistryTimeouts): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.putTimeouts.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

---

##### `resetId` <a name="resetId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetId"></a>

```typescript
public resetId(): void
```

##### `resetPublicNetworkAccess` <a name="resetPublicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetPublicNetworkAccess"></a>

```typescript
public resetPublicNetworkAccess(): void
```

##### `resetReplicationRegion` <a name="resetReplicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetReplicationRegion"></a>

```typescript
public resetReplicationRegion(): void
```

##### `resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled` <a name="resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```typescript
public resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled(): void
```

##### `resetSystemCreatedStorageAccountType` <a name="resetSystemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetSystemCreatedStorageAccountType"></a>

```typescript
public resetSystemCreatedStorageAccountType(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetTags"></a>

```typescript
public resetTags(): void
```

##### `resetTimeouts` <a name="resetTimeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.resetTimeouts"></a>

```typescript
public resetTimeouts(): void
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

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

machineLearningRegistry.MachineLearningRegistry.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformElement"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

machineLearningRegistry.MachineLearningRegistry.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformResource"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

machineLearningRegistry.MachineLearningRegistry.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

machineLearningRegistry.MachineLearningRegistry.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a MachineLearningRegistry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the MachineLearningRegistry to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing MachineLearningRegistry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the MachineLearningRegistry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.discoveryUrl">discoveryUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identity">identity</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference">MachineLearningRegistryIdentityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.intellectualPropertyPublisher">intellectualPropertyPublisher</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.machineLearningFlowRegistryUri">machineLearningFlowRegistryUri</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.managedResourceGroupId">managedResourceGroupId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegion">replicationRegion</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList">MachineLearningRegistryReplicationRegionList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryId">systemCreatedContainerRegistryId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryName">systemCreatedContainerRegistryName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountId">systemCreatedStorageAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountName">systemCreatedStorageAccountName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference">MachineLearningRegistryTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identityInput">identityInput</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.locationInput">locationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccessInput">publicNetworkAccessInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegionInput">replicationRegionInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupNameInput">resourceGroupNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput">systemCreatedStorageAccountHierarchicalNamespaceEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountTypeInput">systemCreatedStorageAccountTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tagsInput">tagsInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeoutsInput">timeoutsInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.location">location</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccess">publicNetworkAccess</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupName">resourceGroupName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `discoveryUrl`<sup>Required</sup> <a name="discoveryUrl" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.discoveryUrl"></a>

```typescript
public readonly discoveryUrl: string;
```

- *Type:* string

---

##### `identity`<sup>Required</sup> <a name="identity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identity"></a>

```typescript
public readonly identity: MachineLearningRegistryIdentityOutputReference;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference">MachineLearningRegistryIdentityOutputReference</a>

---

##### `intellectualPropertyPublisher`<sup>Required</sup> <a name="intellectualPropertyPublisher" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.intellectualPropertyPublisher"></a>

```typescript
public readonly intellectualPropertyPublisher: string;
```

- *Type:* string

---

##### `machineLearningFlowRegistryUri`<sup>Required</sup> <a name="machineLearningFlowRegistryUri" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.machineLearningFlowRegistryUri"></a>

```typescript
public readonly machineLearningFlowRegistryUri: string;
```

- *Type:* string

---

##### `managedResourceGroupId`<sup>Required</sup> <a name="managedResourceGroupId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.managedResourceGroupId"></a>

```typescript
public readonly managedResourceGroupId: string;
```

- *Type:* string

---

##### `replicationRegion`<sup>Required</sup> <a name="replicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegion"></a>

```typescript
public readonly replicationRegion: MachineLearningRegistryReplicationRegionList;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList">MachineLearningRegistryReplicationRegionList</a>

---

##### `systemCreatedContainerRegistryId`<sup>Required</sup> <a name="systemCreatedContainerRegistryId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryId"></a>

```typescript
public readonly systemCreatedContainerRegistryId: string;
```

- *Type:* string

---

##### `systemCreatedContainerRegistryName`<sup>Required</sup> <a name="systemCreatedContainerRegistryName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedContainerRegistryName"></a>

```typescript
public readonly systemCreatedContainerRegistryName: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountId`<sup>Required</sup> <a name="systemCreatedStorageAccountId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountId"></a>

```typescript
public readonly systemCreatedStorageAccountId: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountName`<sup>Required</sup> <a name="systemCreatedStorageAccountName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountName"></a>

```typescript
public readonly systemCreatedStorageAccountName: string;
```

- *Type:* string

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeouts"></a>

```typescript
public readonly timeouts: MachineLearningRegistryTimeoutsOutputReference;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference">MachineLearningRegistryTimeoutsOutputReference</a>

---

##### `identityInput`<sup>Optional</sup> <a name="identityInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.identityInput"></a>

```typescript
public readonly identityInput: MachineLearningRegistryIdentity;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `locationInput`<sup>Optional</sup> <a name="locationInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.locationInput"></a>

```typescript
public readonly locationInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `publicNetworkAccessInput`<sup>Optional</sup> <a name="publicNetworkAccessInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccessInput"></a>

```typescript
public readonly publicNetworkAccessInput: string;
```

- *Type:* string

---

##### `replicationRegionInput`<sup>Optional</sup> <a name="replicationRegionInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.replicationRegionInput"></a>

```typescript
public readonly replicationRegionInput: IResolvable | MachineLearningRegistryReplicationRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]

---

##### `resourceGroupNameInput`<sup>Optional</sup> <a name="resourceGroupNameInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupNameInput"></a>

```typescript
public readonly resourceGroupNameInput: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabledInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabledInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput"></a>

```typescript
public readonly systemCreatedStorageAccountHierarchicalNamespaceEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `systemCreatedStorageAccountTypeInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountTypeInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountTypeInput"></a>

```typescript
public readonly systemCreatedStorageAccountTypeInput: string;
```

- *Type:* string

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tagsInput"></a>

```typescript
public readonly tagsInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `timeoutsInput`<sup>Optional</sup> <a name="timeoutsInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.timeoutsInput"></a>

```typescript
public readonly timeoutsInput: IResolvable | MachineLearningRegistryTimeouts;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.location"></a>

```typescript
public readonly location: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `publicNetworkAccess`<sup>Required</sup> <a name="publicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.publicNetworkAccess"></a>

```typescript
public readonly publicNetworkAccess: string;
```

- *Type:* string

---

##### `resourceGroupName`<sup>Required</sup> <a name="resourceGroupName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.resourceGroupName"></a>

```typescript
public readonly resourceGroupName: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Required</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```typescript
public readonly systemCreatedStorageAccountHierarchicalNamespaceEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `systemCreatedStorageAccountType`<sup>Required</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.systemCreatedStorageAccountType"></a>

```typescript
public readonly systemCreatedStorageAccountType: string;
```

- *Type:* string

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistry.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### MachineLearningRegistryConfig <a name="MachineLearningRegistryConfig" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

const machineLearningRegistryConfig: machineLearningRegistry.MachineLearningRegistryConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.identity">identity</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | identity block. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.location">location</a></code> | <code>string</code> | The Azure Region in which to provision the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name \| MachineLearningRegistry#name}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.resourceGroupName">resourceGroupName</a></code> | <code>string</code> | The name of the resource group in which to create the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.id">id</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id \| MachineLearningRegistry#id}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.publicNetworkAccess">publicNetworkAccess</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access \| MachineLearningRegistry#public_network_access}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.replicationRegion">replicationRegion</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]</code> | replication_region block. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled \| MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type \| MachineLearningRegistry#system_created_storage_account_type}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | A mapping of tags which should be assigned to the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | timeouts block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `identity`<sup>Required</sup> <a name="identity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.identity"></a>

```typescript
public readonly identity: MachineLearningRegistryIdentity;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity | MachineLearningRegistry#identity}

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.location"></a>

```typescript
public readonly location: string;
```

- *Type:* string

The Azure Region in which to provision the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location | MachineLearningRegistry#location}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#name | MachineLearningRegistry#name}.

---

##### `resourceGroupName`<sup>Required</sup> <a name="resourceGroupName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.resourceGroupName"></a>

```typescript
public readonly resourceGroupName: string;
```

- *Type:* string

The name of the resource group in which to create the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#resource_group_name | MachineLearningRegistry#resource_group_name}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#id | MachineLearningRegistry#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `publicNetworkAccess`<sup>Optional</sup> <a name="publicNetworkAccess" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.publicNetworkAccess"></a>

```typescript
public readonly publicNetworkAccess: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#public_network_access | MachineLearningRegistry#public_network_access}.

---

##### `replicationRegion`<sup>Optional</sup> <a name="replicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.replicationRegion"></a>

```typescript
public readonly replicationRegion: IResolvable | MachineLearningRegistryReplicationRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]

replication_region block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#replication_region | MachineLearningRegistry#replication_region}

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```typescript
public readonly systemCreatedStorageAccountHierarchicalNamespaceEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled | MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}.

---

##### `systemCreatedStorageAccountType`<sup>Optional</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.systemCreatedStorageAccountType"></a>

```typescript
public readonly systemCreatedStorageAccountType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type | MachineLearningRegistry#system_created_storage_account_type}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

A mapping of tags which should be assigned to the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#tags | MachineLearningRegistry#tags}

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryConfig.property.timeouts"></a>

```typescript
public readonly timeouts: MachineLearningRegistryTimeouts;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#timeouts | MachineLearningRegistry#timeouts}

---

### MachineLearningRegistryIdentity <a name="MachineLearningRegistryIdentity" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

const machineLearningRegistryIdentity: machineLearningRegistry.MachineLearningRegistryIdentity = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.type">type</a></code> | <code>string</code> | The type of Managed Service Identity to configure on this resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.identityIds">identityIds</a></code> | <code>string[]</code> | A set of User Assigned Managed Identity IDs to assign to this resource. |

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

The type of Managed Service Identity to configure on this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#type | MachineLearningRegistry#type}

---

##### `identityIds`<sup>Optional</sup> <a name="identityIds" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity.property.identityIds"></a>

```typescript
public readonly identityIds: string[];
```

- *Type:* string[]

A set of User Assigned Managed Identity IDs to assign to this resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#identity_ids | MachineLearningRegistry#identity_ids}

---

### MachineLearningRegistryReplicationRegion <a name="MachineLearningRegistryReplicationRegion" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

const machineLearningRegistryReplicationRegion: machineLearningRegistry.MachineLearningRegistryReplicationRegion = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.location">location</a></code> | <code>string</code> | The Azure Region in which to provision the resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled \| MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type \| MachineLearningRegistry#system_created_storage_account_type}. |

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.location"></a>

```typescript
public readonly location: string;
```

- *Type:* string

The Azure Region in which to provision the resource.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#location | MachineLearningRegistry#location}

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```typescript
public readonly systemCreatedStorageAccountHierarchicalNamespaceEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_hierarchical_namespace_enabled | MachineLearningRegistry#system_created_storage_account_hierarchical_namespace_enabled}.

---

##### `systemCreatedStorageAccountType`<sup>Optional</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion.property.systemCreatedStorageAccountType"></a>

```typescript
public readonly systemCreatedStorageAccountType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#system_created_storage_account_type | MachineLearningRegistry#system_created_storage_account_type}.

---

### MachineLearningRegistryTimeouts <a name="MachineLearningRegistryTimeouts" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

const machineLearningRegistryTimeouts: machineLearningRegistry.MachineLearningRegistryTimeouts = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.create">create</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#create \| MachineLearningRegistry#create}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.delete">delete</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#delete \| MachineLearningRegistry#delete}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.read">read</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#read \| MachineLearningRegistry#read}. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.update">update</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#update \| MachineLearningRegistry#update}. |

---

##### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.create"></a>

```typescript
public readonly create: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#create | MachineLearningRegistry#create}.

---

##### `delete`<sup>Optional</sup> <a name="delete" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.delete"></a>

```typescript
public readonly delete: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#delete | MachineLearningRegistry#delete}.

---

##### `read`<sup>Optional</sup> <a name="read" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.read"></a>

```typescript
public readonly read: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#read | MachineLearningRegistry#read}.

---

##### `update`<sup>Optional</sup> <a name="update" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts.property.update"></a>

```typescript
public readonly update: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/machine_learning_registry#update | MachineLearningRegistry#update}.

---

## Classes <a name="Classes" id="Classes"></a>

### MachineLearningRegistryIdentityOutputReference <a name="MachineLearningRegistryIdentityOutputReference" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

new machineLearningRegistry.MachineLearningRegistryIdentityOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIdentityIds` <a name="resetIdentityIds" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.resetIdentityIds"></a>

```typescript
public resetIdentityIds(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.principalId">principalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.tenantId">tenantId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIdsInput">identityIdsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.typeInput">typeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIds">identityIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `principalId`<sup>Required</sup> <a name="principalId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.principalId"></a>

```typescript
public readonly principalId: string;
```

- *Type:* string

---

##### `tenantId`<sup>Required</sup> <a name="tenantId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.tenantId"></a>

```typescript
public readonly tenantId: string;
```

- *Type:* string

---

##### `identityIdsInput`<sup>Optional</sup> <a name="identityIdsInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIdsInput"></a>

```typescript
public readonly identityIdsInput: string[];
```

- *Type:* string[]

---

##### `typeInput`<sup>Optional</sup> <a name="typeInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.typeInput"></a>

```typescript
public readonly typeInput: string;
```

- *Type:* string

---

##### `identityIds`<sup>Required</sup> <a name="identityIds" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.identityIds"></a>

```typescript
public readonly identityIds: string[];
```

- *Type:* string[]

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentityOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: MachineLearningRegistryIdentity;
```

- *Type:* <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryIdentity">MachineLearningRegistryIdentity</a>

---


### MachineLearningRegistryReplicationRegionList <a name="MachineLearningRegistryReplicationRegionList" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

new machineLearningRegistry.MachineLearningRegistryReplicationRegionList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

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

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.get"></a>

```typescript
public get(index: number): MachineLearningRegistryReplicationRegionOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | MachineLearningRegistryReplicationRegion[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>[]

---


### MachineLearningRegistryReplicationRegionOutputReference <a name="MachineLearningRegistryReplicationRegionOutputReference" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

new machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled` <a name="resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```typescript
public resetSystemCreatedStorageAccountHierarchicalNamespaceEnabled(): void
```

##### `resetSystemCreatedStorageAccountType` <a name="resetSystemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.resetSystemCreatedStorageAccountType"></a>

```typescript
public resetSystemCreatedStorageAccountType(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryId">systemCreatedContainerRegistryId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryName">systemCreatedContainerRegistryName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountId">systemCreatedStorageAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountName">systemCreatedStorageAccountName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.locationInput">locationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput">systemCreatedStorageAccountHierarchicalNamespaceEnabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountTypeInput">systemCreatedStorageAccountTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.location">location</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">systemCreatedStorageAccountHierarchicalNamespaceEnabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountType">systemCreatedStorageAccountType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `systemCreatedContainerRegistryId`<sup>Required</sup> <a name="systemCreatedContainerRegistryId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryId"></a>

```typescript
public readonly systemCreatedContainerRegistryId: string;
```

- *Type:* string

---

##### `systemCreatedContainerRegistryName`<sup>Required</sup> <a name="systemCreatedContainerRegistryName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedContainerRegistryName"></a>

```typescript
public readonly systemCreatedContainerRegistryName: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountId`<sup>Required</sup> <a name="systemCreatedStorageAccountId" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountId"></a>

```typescript
public readonly systemCreatedStorageAccountId: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountName`<sup>Required</sup> <a name="systemCreatedStorageAccountName" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountName"></a>

```typescript
public readonly systemCreatedStorageAccountName: string;
```

- *Type:* string

---

##### `locationInput`<sup>Optional</sup> <a name="locationInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.locationInput"></a>

```typescript
public readonly locationInput: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabledInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabledInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabledInput"></a>

```typescript
public readonly systemCreatedStorageAccountHierarchicalNamespaceEnabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `systemCreatedStorageAccountTypeInput`<sup>Optional</sup> <a name="systemCreatedStorageAccountTypeInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountTypeInput"></a>

```typescript
public readonly systemCreatedStorageAccountTypeInput: string;
```

- *Type:* string

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.location"></a>

```typescript
public readonly location: string;
```

- *Type:* string

---

##### `systemCreatedStorageAccountHierarchicalNamespaceEnabled`<sup>Required</sup> <a name="systemCreatedStorageAccountHierarchicalNamespaceEnabled" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```typescript
public readonly systemCreatedStorageAccountHierarchicalNamespaceEnabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `systemCreatedStorageAccountType`<sup>Required</sup> <a name="systemCreatedStorageAccountType" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.systemCreatedStorageAccountType"></a>

```typescript
public readonly systemCreatedStorageAccountType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegionOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | MachineLearningRegistryReplicationRegion;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryReplicationRegion">MachineLearningRegistryReplicationRegion</a>

---


### MachineLearningRegistryTimeoutsOutputReference <a name="MachineLearningRegistryTimeoutsOutputReference" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer"></a>

```typescript
import { machineLearningRegistry } from '@cdktn/provider-azurerm'

new machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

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

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCreate` <a name="resetCreate" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetCreate"></a>

```typescript
public resetCreate(): void
```

##### `resetDelete` <a name="resetDelete" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetDelete"></a>

```typescript
public resetDelete(): void
```

##### `resetRead` <a name="resetRead" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetRead"></a>

```typescript
public resetRead(): void
```

##### `resetUpdate` <a name="resetUpdate" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.resetUpdate"></a>

```typescript
public resetUpdate(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.createInput">createInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.deleteInput">deleteInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.readInput">readInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.updateInput">updateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.create">create</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.delete">delete</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.read">read</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.update">update</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `createInput`<sup>Optional</sup> <a name="createInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.createInput"></a>

```typescript
public readonly createInput: string;
```

- *Type:* string

---

##### `deleteInput`<sup>Optional</sup> <a name="deleteInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.deleteInput"></a>

```typescript
public readonly deleteInput: string;
```

- *Type:* string

---

##### `readInput`<sup>Optional</sup> <a name="readInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.readInput"></a>

```typescript
public readonly readInput: string;
```

- *Type:* string

---

##### `updateInput`<sup>Optional</sup> <a name="updateInput" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.updateInput"></a>

```typescript
public readonly updateInput: string;
```

- *Type:* string

---

##### `create`<sup>Required</sup> <a name="create" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.create"></a>

```typescript
public readonly create: string;
```

- *Type:* string

---

##### `delete`<sup>Required</sup> <a name="delete" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.delete"></a>

```typescript
public readonly delete: string;
```

- *Type:* string

---

##### `read`<sup>Required</sup> <a name="read" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.read"></a>

```typescript
public readonly read: string;
```

- *Type:* string

---

##### `update`<sup>Required</sup> <a name="update" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.update"></a>

```typescript
public readonly update: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeoutsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | MachineLearningRegistryTimeouts;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.machineLearningRegistry.MachineLearningRegistryTimeouts">MachineLearningRegistryTimeouts</a>

---



