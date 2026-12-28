# `dataAzurermMachineLearningRegistry` Submodule <a name="`dataAzurermMachineLearningRegistry` Submodule" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataAzurermMachineLearningRegistry <a name="DataAzurermMachineLearningRegistry" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry | azurerm_machine_learning_registry}.

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  resource_group_name: str,
  id: str = None,
  timeouts: DataAzurermMachineLearningRegistryTimeouts = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#name \| DataAzurermMachineLearningRegistry#name}. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.resourceGroupName">resource_group_name</a></code> | <code>str</code> | The name of the resource group in which the resource is located. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#id \| DataAzurermMachineLearningRegistry#id}. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a></code> | timeouts block. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.name"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#name | DataAzurermMachineLearningRegistry#name}.

---

##### `resource_group_name`<sup>Required</sup> <a name="resource_group_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.resourceGroupName"></a>

- *Type:* str

The name of the resource group in which the resource is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#resource_group_name | DataAzurermMachineLearningRegistry#resource_group_name}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.id"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#id | DataAzurermMachineLearningRegistry#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.Initializer.parameter.timeouts"></a>

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#timeouts | DataAzurermMachineLearningRegistry#timeouts}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.putTimeouts">put_timeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.resetTimeouts">reset_timeouts</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `put_timeouts` <a name="put_timeouts" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.putTimeouts"></a>

```python
def put_timeouts(
  read: str = None
) -> None
```

###### `read`<sup>Optional</sup> <a name="read" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.putTimeouts.parameter.read"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#read | DataAzurermMachineLearningRegistry#read}.

---

##### `reset_id` <a name="reset_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_timeouts` <a name="reset_timeouts" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.resetTimeouts"></a>

```python
def reset_timeouts() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataAzurermMachineLearningRegistry resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isConstruct"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.is_construct(
  x: typing.Any
)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isTerraformElement"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isTerraformDataSource"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generateConfigForImport"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataAzurermMachineLearningRegistry resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataAzurermMachineLearningRegistry to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataAzurermMachineLearningRegistry that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataAzurermMachineLearningRegistry to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.discoveryUrl">discovery_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.identity">identity</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList">DataAzurermMachineLearningRegistryIdentityList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.intellectualPropertyPublisher">intellectual_property_publisher</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.location">location</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.machineLearningFlowRegistryUri">machine_learning_flow_registry_uri</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.managedResourceGroupId">managed_resource_group_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.publicNetworkAccess">public_network_access</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.replicationRegions">replication_regions</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList">DataAzurermMachineLearningRegistryReplicationRegionsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedContainerRegistryId">system_created_container_registry_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedContainerRegistryName">system_created_container_registry_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">system_created_storage_account_hierarchical_namespace_enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountId">system_created_storage_account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountName">system_created_storage_account_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountType">system_created_storage_account_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.tags">tags</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference">DataAzurermMachineLearningRegistryTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.resourceGroupNameInput">resource_group_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.timeoutsInput">timeouts_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.resourceGroupName">resource_group_name</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `discovery_url`<sup>Required</sup> <a name="discovery_url" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.discoveryUrl"></a>

```python
discovery_url: str
```

- *Type:* str

---

##### `identity`<sup>Required</sup> <a name="identity" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.identity"></a>

```python
identity: DataAzurermMachineLearningRegistryIdentityList
```

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList">DataAzurermMachineLearningRegistryIdentityList</a>

---

##### `intellectual_property_publisher`<sup>Required</sup> <a name="intellectual_property_publisher" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.intellectualPropertyPublisher"></a>

```python
intellectual_property_publisher: str
```

- *Type:* str

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.location"></a>

```python
location: str
```

- *Type:* str

---

##### `machine_learning_flow_registry_uri`<sup>Required</sup> <a name="machine_learning_flow_registry_uri" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.machineLearningFlowRegistryUri"></a>

```python
machine_learning_flow_registry_uri: str
```

- *Type:* str

---

##### `managed_resource_group_id`<sup>Required</sup> <a name="managed_resource_group_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.managedResourceGroupId"></a>

```python
managed_resource_group_id: str
```

- *Type:* str

---

##### `public_network_access`<sup>Required</sup> <a name="public_network_access" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.publicNetworkAccess"></a>

```python
public_network_access: str
```

- *Type:* str

---

##### `replication_regions`<sup>Required</sup> <a name="replication_regions" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.replicationRegions"></a>

```python
replication_regions: DataAzurermMachineLearningRegistryReplicationRegionsList
```

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList">DataAzurermMachineLearningRegistryReplicationRegionsList</a>

---

##### `system_created_container_registry_id`<sup>Required</sup> <a name="system_created_container_registry_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedContainerRegistryId"></a>

```python
system_created_container_registry_id: str
```

- *Type:* str

---

##### `system_created_container_registry_name`<sup>Required</sup> <a name="system_created_container_registry_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedContainerRegistryName"></a>

```python
system_created_container_registry_name: str
```

- *Type:* str

---

##### `system_created_storage_account_hierarchical_namespace_enabled`<sup>Required</sup> <a name="system_created_storage_account_hierarchical_namespace_enabled" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```python
system_created_storage_account_hierarchical_namespace_enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `system_created_storage_account_id`<sup>Required</sup> <a name="system_created_storage_account_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountId"></a>

```python
system_created_storage_account_id: str
```

- *Type:* str

---

##### `system_created_storage_account_name`<sup>Required</sup> <a name="system_created_storage_account_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountName"></a>

```python
system_created_storage_account_name: str
```

- *Type:* str

---

##### `system_created_storage_account_type`<sup>Required</sup> <a name="system_created_storage_account_type" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.systemCreatedStorageAccountType"></a>

```python
system_created_storage_account_type: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.tags"></a>

```python
tags: StringMap
```

- *Type:* cdktn.StringMap

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.timeouts"></a>

```python
timeouts: DataAzurermMachineLearningRegistryTimeoutsOutputReference
```

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference">DataAzurermMachineLearningRegistryTimeoutsOutputReference</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `resource_group_name_input`<sup>Optional</sup> <a name="resource_group_name_input" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.resourceGroupNameInput"></a>

```python
resource_group_name_input: str
```

- *Type:* str

---

##### `timeouts_input`<sup>Optional</sup> <a name="timeouts_input" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.timeoutsInput"></a>

```python
timeouts_input: IResolvable | DataAzurermMachineLearningRegistryTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `resource_group_name`<sup>Required</sup> <a name="resource_group_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.resourceGroupName"></a>

```python
resource_group_name: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistry.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataAzurermMachineLearningRegistryConfig <a name="DataAzurermMachineLearningRegistryConfig" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  resource_group_name: str,
  id: str = None,
  timeouts: DataAzurermMachineLearningRegistryTimeouts = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#name \| DataAzurermMachineLearningRegistry#name}. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.resourceGroupName">resource_group_name</a></code> | <code>str</code> | The name of the resource group in which the resource is located. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#id \| DataAzurermMachineLearningRegistry#id}. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a></code> | timeouts block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#name | DataAzurermMachineLearningRegistry#name}.

---

##### `resource_group_name`<sup>Required</sup> <a name="resource_group_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.resourceGroupName"></a>

```python
resource_group_name: str
```

- *Type:* str

The name of the resource group in which the resource is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#resource_group_name | DataAzurermMachineLearningRegistry#resource_group_name}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#id | DataAzurermMachineLearningRegistry#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryConfig.property.timeouts"></a>

```python
timeouts: DataAzurermMachineLearningRegistryTimeouts
```

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#timeouts | DataAzurermMachineLearningRegistry#timeouts}

---

### DataAzurermMachineLearningRegistryIdentity <a name="DataAzurermMachineLearningRegistryIdentity" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentity.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentity()
```


### DataAzurermMachineLearningRegistryReplicationRegions <a name="DataAzurermMachineLearningRegistryReplicationRegions" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegions.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegions()
```


### DataAzurermMachineLearningRegistryTimeouts <a name="DataAzurermMachineLearningRegistryTimeouts" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts(
  read: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts.property.read">read</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#read \| DataAzurermMachineLearningRegistry#read}. |

---

##### `read`<sup>Optional</sup> <a name="read" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts.property.read"></a>

```python
read: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/data-sources/machine_learning_registry#read | DataAzurermMachineLearningRegistry#read}.

---

## Classes <a name="Classes" id="Classes"></a>

### DataAzurermMachineLearningRegistryIdentityList <a name="DataAzurermMachineLearningRegistryIdentityList" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAzurermMachineLearningRegistryIdentityOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAzurermMachineLearningRegistryIdentityOutputReference <a name="DataAzurermMachineLearningRegistryIdentityOutputReference" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.identityIds">identity_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.principalId">principal_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.tenantId">tenant_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentity">DataAzurermMachineLearningRegistryIdentity</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `identity_ids`<sup>Required</sup> <a name="identity_ids" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.identityIds"></a>

```python
identity_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `principal_id`<sup>Required</sup> <a name="principal_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.principalId"></a>

```python
principal_id: str
```

- *Type:* str

---

##### `tenant_id`<sup>Required</sup> <a name="tenant_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.tenantId"></a>

```python
tenant_id: str
```

- *Type:* str

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentityOutputReference.property.internalValue"></a>

```python
internal_value: DataAzurermMachineLearningRegistryIdentity
```

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryIdentity">DataAzurermMachineLearningRegistryIdentity</a>

---


### DataAzurermMachineLearningRegistryReplicationRegionsList <a name="DataAzurermMachineLearningRegistryReplicationRegionsList" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> DataAzurermMachineLearningRegistryReplicationRegionsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---


### DataAzurermMachineLearningRegistryReplicationRegionsOutputReference <a name="DataAzurermMachineLearningRegistryReplicationRegionsOutputReference" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.location">location</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedContainerRegistryId">system_created_container_registry_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedContainerRegistryName">system_created_container_registry_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled">system_created_storage_account_hierarchical_namespace_enabled</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountId">system_created_storage_account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountName">system_created_storage_account_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountType">system_created_storage_account_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegions">DataAzurermMachineLearningRegistryReplicationRegions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.location"></a>

```python
location: str
```

- *Type:* str

---

##### `system_created_container_registry_id`<sup>Required</sup> <a name="system_created_container_registry_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedContainerRegistryId"></a>

```python
system_created_container_registry_id: str
```

- *Type:* str

---

##### `system_created_container_registry_name`<sup>Required</sup> <a name="system_created_container_registry_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedContainerRegistryName"></a>

```python
system_created_container_registry_name: str
```

- *Type:* str

---

##### `system_created_storage_account_hierarchical_namespace_enabled`<sup>Required</sup> <a name="system_created_storage_account_hierarchical_namespace_enabled" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountHierarchicalNamespaceEnabled"></a>

```python
system_created_storage_account_hierarchical_namespace_enabled: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `system_created_storage_account_id`<sup>Required</sup> <a name="system_created_storage_account_id" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountId"></a>

```python
system_created_storage_account_id: str
```

- *Type:* str

---

##### `system_created_storage_account_name`<sup>Required</sup> <a name="system_created_storage_account_name" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountName"></a>

```python
system_created_storage_account_name: str
```

- *Type:* str

---

##### `system_created_storage_account_type`<sup>Required</sup> <a name="system_created_storage_account_type" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.systemCreatedStorageAccountType"></a>

```python
system_created_storage_account_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegionsOutputReference.property.internalValue"></a>

```python
internal_value: DataAzurermMachineLearningRegistryReplicationRegions
```

- *Type:* <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryReplicationRegions">DataAzurermMachineLearningRegistryReplicationRegions</a>

---


### DataAzurermMachineLearningRegistryTimeoutsOutputReference <a name="DataAzurermMachineLearningRegistryTimeoutsOutputReference" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.Initializer"></a>

```python
from cdktn_provider_azurerm import data_azurerm_machine_learning_registry

dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.resetRead">reset_read</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_read` <a name="reset_read" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.resetRead"></a>

```python
def reset_read() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.readInput">read_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.read">read</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `read_input`<sup>Optional</sup> <a name="read_input" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.readInput"></a>

```python
read_input: str
```

- *Type:* str

---

##### `read`<sup>Required</sup> <a name="read" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.read"></a>

```python
read: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeoutsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | DataAzurermMachineLearningRegistryTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-azurerm.dataAzurermMachineLearningRegistry.DataAzurermMachineLearningRegistryTimeouts">DataAzurermMachineLearningRegistryTimeouts</a>

---



