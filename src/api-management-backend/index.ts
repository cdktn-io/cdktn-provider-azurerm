/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface ApiManagementBackendConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#api_management_name ApiManagementBackend#api_management_name}
  */
  readonly apiManagementName: string;
  /**
  * The description of the backend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#description ApiManagementBackend#description}
  */
  readonly description?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#id ApiManagementBackend#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * The name of the API Management backend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#name ApiManagementBackend#name}
  */
  readonly name: string;
  /**
  * The protocol used by the backend host.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#protocol ApiManagementBackend#protocol}
  */
  readonly protocol: string;
  /**
  * The name of the resource group in which to create the resource.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#resource_group_name ApiManagementBackend#resource_group_name}
  */
  readonly resourceGroupName: string;
  /**
  * The management URI of the backend host in an external system. This URI can be the ARM Resource ID of Logic Apps, Function Apps or API Apps, or the management endpoint of a Service Fabric Cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#resource_id ApiManagementBackend#resource_id}
  */
  readonly resourceId?: string;
  /**
  * The title of the backend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#title ApiManagementBackend#title}
  */
  readonly title?: string;
  /**
  * The backend host URL should be specified in the format `"https://backend.com/api"`, avoiding trailing slashes (/) to minimize misconfiguration risks. Azure API Management instance will append the backend resource name to this URL. This URL typically serves as the `base-url` in the [`set-backend-service`](https://learn.microsoft.com/azure/api-management/set-backend-service-policy) policy, enabling seamless transitions from frontend to backend.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#url ApiManagementBackend#url}
  */
  readonly url: string;
  /**
  * circuit_breaker_rule block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#circuit_breaker_rule ApiManagementBackend#circuit_breaker_rule}
  */
  readonly circuitBreakerRule?: ApiManagementBackendCircuitBreakerRule;
  /**
  * credentials block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#credentials ApiManagementBackend#credentials}
  */
  readonly credentials?: ApiManagementBackendCredentials;
  /**
  * proxy block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#proxy ApiManagementBackend#proxy}
  */
  readonly proxy?: ApiManagementBackendProxy;
  /**
  * service_fabric_cluster block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#service_fabric_cluster ApiManagementBackend#service_fabric_cluster}
  */
  readonly serviceFabricCluster?: ApiManagementBackendServiceFabricCluster;
  /**
  * timeouts block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#timeouts ApiManagementBackend#timeouts}
  */
  readonly timeouts?: ApiManagementBackendTimeouts;
  /**
  * tls block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#tls ApiManagementBackend#tls}
  */
  readonly tls?: ApiManagementBackendTls;
}
export interface ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange {
  /**
  * The maximum HTTP status code to consider as a failure.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#max ApiManagementBackend#max}
  */
  readonly max: number;
  /**
  * The minimum HTTP status code to consider as a failure.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#min ApiManagementBackend#min}
  */
  readonly min: number;
}

export function apiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeToTerraform(struct?: ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max: cdktn.numberToTerraform(struct!.max),
    min: cdktn.numberToTerraform(struct!.min),
  }
}


export function apiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeToHclTerraform(struct?: ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max: {
      value: cdktn.numberToHclTerraform(struct!.max),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    min: {
      value: cdktn.numberToHclTerraform(struct!.min),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._max !== undefined) {
      hasAnyValues = true;
      internalValueResult.max = this._max;
    }
    if (this._min !== undefined) {
      hasAnyValues = true;
      internalValueResult.min = this._min;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._max = undefined;
      this._min = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._max = value.max;
      this._min = value.min;
    }
  }

  // max - computed: false, optional: false, required: true
  private _max?: number; 
  public get max() {
    return this.getNumberAttribute('max');
  }
  public set max(value: number) {
    this._max = value;
  }
  // Temporarily expose input value. Use with caution.
  public get maxInput() {
    return this._max;
  }

  // min - computed: false, optional: false, required: true
  private _min?: number; 
  public get min() {
    return this.getNumberAttribute('min');
  }
  public set min(value: number) {
    this._min = value;
  }
  // Temporarily expose input value. Use with caution.
  public get minInput() {
    return this._min;
  }
}

export class ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeList extends cdktn.ComplexList {
  public internalValue? : ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange[] | cdktn.IResolvable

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
  public get(index: number): ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeOutputReference {
    return new ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ApiManagementBackendCircuitBreakerRuleFailureCondition {
  /**
  * The number of failures within the specified interval that will trigger the circuit breaker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#count ApiManagementBackend#count}
  */
  readonly count?: number;
  /**
  * A list of error reasons to consider as failures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#error_reasons ApiManagementBackend#error_reasons}
  */
  readonly errorReasons?: string[];
  /**
  * The time window over which failures are counted, in ISO 8601 format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#interval_duration ApiManagementBackend#interval_duration}
  */
  readonly intervalDuration: string;
  /**
  * The percentage of failures within the specified interval that will trigger the circuit breaker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#percentage ApiManagementBackend#percentage}
  */
  readonly percentage?: number;
  /**
  * status_code_range block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#status_code_range ApiManagementBackend#status_code_range}
  */
  readonly statusCodeRange?: ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange[] | cdktn.IResolvable;
}

export function apiManagementBackendCircuitBreakerRuleFailureConditionToTerraform(struct?: ApiManagementBackendCircuitBreakerRuleFailureConditionOutputReference | ApiManagementBackendCircuitBreakerRuleFailureCondition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    count: cdktn.numberToTerraform(struct!.count),
    error_reasons: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.errorReasons),
    interval_duration: cdktn.stringToTerraform(struct!.intervalDuration),
    percentage: cdktn.numberToTerraform(struct!.percentage),
    status_code_range: cdktn.listMapper(apiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeToTerraform, true)(struct!.statusCodeRange),
  }
}


export function apiManagementBackendCircuitBreakerRuleFailureConditionToHclTerraform(struct?: ApiManagementBackendCircuitBreakerRuleFailureConditionOutputReference | ApiManagementBackendCircuitBreakerRuleFailureCondition): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    count: {
      value: cdktn.numberToHclTerraform(struct!.count),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    error_reasons: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.errorReasons),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    interval_duration: {
      value: cdktn.stringToHclTerraform(struct!.intervalDuration),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    percentage: {
      value: cdktn.numberToHclTerraform(struct!.percentage),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    status_code_range: {
      value: cdktn.listMapperHcl(apiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeToHclTerraform, true)(struct!.statusCodeRange),
      isBlock: true,
      type: "list",
      storageClassType: "ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendCircuitBreakerRuleFailureConditionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendCircuitBreakerRuleFailureCondition | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._count !== undefined) {
      hasAnyValues = true;
      internalValueResult.count = this._count;
    }
    if (this._errorReasons !== undefined) {
      hasAnyValues = true;
      internalValueResult.errorReasons = this._errorReasons;
    }
    if (this._intervalDuration !== undefined) {
      hasAnyValues = true;
      internalValueResult.intervalDuration = this._intervalDuration;
    }
    if (this._percentage !== undefined) {
      hasAnyValues = true;
      internalValueResult.percentage = this._percentage;
    }
    if (this._statusCodeRange?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.statusCodeRange = this._statusCodeRange?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendCircuitBreakerRuleFailureCondition | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._count = undefined;
      this._errorReasons = undefined;
      this._intervalDuration = undefined;
      this._percentage = undefined;
      this._statusCodeRange.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._count = value.count;
      this._errorReasons = value.errorReasons;
      this._intervalDuration = value.intervalDuration;
      this._percentage = value.percentage;
      this._statusCodeRange.internalValue = value.statusCodeRange;
    }
  }

  // count - computed: false, optional: true, required: false
  private _count?: number; 
  public get count() {
    return this.getNumberAttribute('count');
  }
  public set count(value: number) {
    this._count = value;
  }
  public resetCount() {
    this._count = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get countInput() {
    return this._count;
  }

  // error_reasons - computed: false, optional: true, required: false
  private _errorReasons?: string[]; 
  public get errorReasons() {
    return this.getListAttribute('error_reasons');
  }
  public set errorReasons(value: string[]) {
    this._errorReasons = value;
  }
  public resetErrorReasons() {
    this._errorReasons = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get errorReasonsInput() {
    return this._errorReasons;
  }

  // interval_duration - computed: false, optional: false, required: true
  private _intervalDuration?: string; 
  public get intervalDuration() {
    return this.getStringAttribute('interval_duration');
  }
  public set intervalDuration(value: string) {
    this._intervalDuration = value;
  }
  // Temporarily expose input value. Use with caution.
  public get intervalDurationInput() {
    return this._intervalDuration;
  }

  // percentage - computed: false, optional: true, required: false
  private _percentage?: number; 
  public get percentage() {
    return this.getNumberAttribute('percentage');
  }
  public set percentage(value: number) {
    this._percentage = value;
  }
  public resetPercentage() {
    this._percentage = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get percentageInput() {
    return this._percentage;
  }

  // status_code_range - computed: false, optional: true, required: false
  private _statusCodeRange = new ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRangeList(this, "status_code_range", false);
  public get statusCodeRange() {
    return this._statusCodeRange;
  }
  public putStatusCodeRange(value: ApiManagementBackendCircuitBreakerRuleFailureConditionStatusCodeRange[] | cdktn.IResolvable) {
    this._statusCodeRange.internalValue = value;
  }
  public resetStatusCodeRange() {
    this._statusCodeRange.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusCodeRangeInput() {
    return this._statusCodeRange.internalValue;
  }
}
export interface ApiManagementBackendCircuitBreakerRule {
  /**
  * Whether the circuit breaker should honour `Retry-After` requests.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#accept_retry_after_enabled ApiManagementBackend#accept_retry_after_enabled}
  */
  readonly acceptRetryAfterEnabled?: boolean | cdktn.IResolvable;
  /**
  * The name of the circuit breaker rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#name ApiManagementBackend#name}
  */
  readonly name: string;
  /**
  * The duration for which the circuit remains open before retrying, in ISO 8601 format.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#trip_duration ApiManagementBackend#trip_duration}
  */
  readonly tripDuration: string;
  /**
  * failure_condition block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#failure_condition ApiManagementBackend#failure_condition}
  */
  readonly failureCondition: ApiManagementBackendCircuitBreakerRuleFailureCondition;
}

export function apiManagementBackendCircuitBreakerRuleToTerraform(struct?: ApiManagementBackendCircuitBreakerRuleOutputReference | ApiManagementBackendCircuitBreakerRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    accept_retry_after_enabled: cdktn.booleanToTerraform(struct!.acceptRetryAfterEnabled),
    name: cdktn.stringToTerraform(struct!.name),
    trip_duration: cdktn.stringToTerraform(struct!.tripDuration),
    failure_condition: apiManagementBackendCircuitBreakerRuleFailureConditionToTerraform(struct!.failureCondition),
  }
}


export function apiManagementBackendCircuitBreakerRuleToHclTerraform(struct?: ApiManagementBackendCircuitBreakerRuleOutputReference | ApiManagementBackendCircuitBreakerRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    accept_retry_after_enabled: {
      value: cdktn.booleanToHclTerraform(struct!.acceptRetryAfterEnabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    trip_duration: {
      value: cdktn.stringToHclTerraform(struct!.tripDuration),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    failure_condition: {
      value: apiManagementBackendCircuitBreakerRuleFailureConditionToHclTerraform(struct!.failureCondition),
      isBlock: true,
      type: "list",
      storageClassType: "ApiManagementBackendCircuitBreakerRuleFailureConditionList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendCircuitBreakerRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendCircuitBreakerRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._acceptRetryAfterEnabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.acceptRetryAfterEnabled = this._acceptRetryAfterEnabled;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._tripDuration !== undefined) {
      hasAnyValues = true;
      internalValueResult.tripDuration = this._tripDuration;
    }
    if (this._failureCondition?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.failureCondition = this._failureCondition?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendCircuitBreakerRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._acceptRetryAfterEnabled = undefined;
      this._name = undefined;
      this._tripDuration = undefined;
      this._failureCondition.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._acceptRetryAfterEnabled = value.acceptRetryAfterEnabled;
      this._name = value.name;
      this._tripDuration = value.tripDuration;
      this._failureCondition.internalValue = value.failureCondition;
    }
  }

  // accept_retry_after_enabled - computed: false, optional: true, required: false
  private _acceptRetryAfterEnabled?: boolean | cdktn.IResolvable; 
  public get acceptRetryAfterEnabled() {
    return this.getBooleanAttribute('accept_retry_after_enabled');
  }
  public set acceptRetryAfterEnabled(value: boolean | cdktn.IResolvable) {
    this._acceptRetryAfterEnabled = value;
  }
  public resetAcceptRetryAfterEnabled() {
    this._acceptRetryAfterEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get acceptRetryAfterEnabledInput() {
    return this._acceptRetryAfterEnabled;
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

  // trip_duration - computed: false, optional: false, required: true
  private _tripDuration?: string; 
  public get tripDuration() {
    return this.getStringAttribute('trip_duration');
  }
  public set tripDuration(value: string) {
    this._tripDuration = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tripDurationInput() {
    return this._tripDuration;
  }

  // failure_condition - computed: false, optional: false, required: true
  private _failureCondition = new ApiManagementBackendCircuitBreakerRuleFailureConditionOutputReference(this, "failure_condition");
  public get failureCondition() {
    return this._failureCondition;
  }
  public putFailureCondition(value: ApiManagementBackendCircuitBreakerRuleFailureCondition) {
    this._failureCondition.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get failureConditionInput() {
    return this._failureCondition.internalValue;
  }
}
export interface ApiManagementBackendCredentialsAuthorization {
  /**
  * The authentication Parameter value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#parameter ApiManagementBackend#parameter}
  */
  readonly parameter?: string;
  /**
  * The authentication Scheme name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#scheme ApiManagementBackend#scheme}
  */
  readonly scheme?: string;
}

export function apiManagementBackendCredentialsAuthorizationToTerraform(struct?: ApiManagementBackendCredentialsAuthorizationOutputReference | ApiManagementBackendCredentialsAuthorization): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    parameter: cdktn.stringToTerraform(struct!.parameter),
    scheme: cdktn.stringToTerraform(struct!.scheme),
  }
}


export function apiManagementBackendCredentialsAuthorizationToHclTerraform(struct?: ApiManagementBackendCredentialsAuthorizationOutputReference | ApiManagementBackendCredentialsAuthorization): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    parameter: {
      value: cdktn.stringToHclTerraform(struct!.parameter),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    scheme: {
      value: cdktn.stringToHclTerraform(struct!.scheme),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendCredentialsAuthorizationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendCredentialsAuthorization | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._parameter !== undefined) {
      hasAnyValues = true;
      internalValueResult.parameter = this._parameter;
    }
    if (this._scheme !== undefined) {
      hasAnyValues = true;
      internalValueResult.scheme = this._scheme;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendCredentialsAuthorization | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._parameter = undefined;
      this._scheme = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._parameter = value.parameter;
      this._scheme = value.scheme;
    }
  }

  // parameter - computed: false, optional: true, required: false
  private _parameter?: string; 
  public get parameter() {
    return this.getStringAttribute('parameter');
  }
  public set parameter(value: string) {
    this._parameter = value;
  }
  public resetParameter() {
    this._parameter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get parameterInput() {
    return this._parameter;
  }

  // scheme - computed: false, optional: true, required: false
  private _scheme?: string; 
  public get scheme() {
    return this.getStringAttribute('scheme');
  }
  public set scheme(value: string) {
    this._scheme = value;
  }
  public resetScheme() {
    this._scheme = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get schemeInput() {
    return this._scheme;
  }
}
export interface ApiManagementBackendCredentials {
  /**
  * A list of client certificate thumbprints to present to the backend host. The certificates must exist within the API Management Service.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#certificate ApiManagementBackend#certificate}
  */
  readonly certificate?: string[];
  /**
  * A mapping of header parameters to pass to the backend host. The keys are the header names and the values are a comma separated string of header values. This is converted to a list before being passed to the API.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#header ApiManagementBackend#header}
  */
  readonly header?: { [key: string]: string };
  /**
  * A mapping of query parameters to pass to the backend host. The keys are the query names and the values are a comma separated string of query values. This is converted to a list before being passed to the API.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#query ApiManagementBackend#query}
  */
  readonly query?: { [key: string]: string };
  /**
  * authorization block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#authorization ApiManagementBackend#authorization}
  */
  readonly authorization?: ApiManagementBackendCredentialsAuthorization;
}

export function apiManagementBackendCredentialsToTerraform(struct?: ApiManagementBackendCredentialsOutputReference | ApiManagementBackendCredentials): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    certificate: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.certificate),
    header: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.header),
    query: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.query),
    authorization: apiManagementBackendCredentialsAuthorizationToTerraform(struct!.authorization),
  }
}


export function apiManagementBackendCredentialsToHclTerraform(struct?: ApiManagementBackendCredentialsOutputReference | ApiManagementBackendCredentials): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    certificate: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.certificate),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    header: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.header),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    query: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.query),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
    authorization: {
      value: apiManagementBackendCredentialsAuthorizationToHclTerraform(struct!.authorization),
      isBlock: true,
      type: "list",
      storageClassType: "ApiManagementBackendCredentialsAuthorizationList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendCredentialsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendCredentials | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._certificate !== undefined) {
      hasAnyValues = true;
      internalValueResult.certificate = this._certificate;
    }
    if (this._header !== undefined) {
      hasAnyValues = true;
      internalValueResult.header = this._header;
    }
    if (this._query !== undefined) {
      hasAnyValues = true;
      internalValueResult.query = this._query;
    }
    if (this._authorization?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.authorization = this._authorization?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendCredentials | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._certificate = undefined;
      this._header = undefined;
      this._query = undefined;
      this._authorization.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._certificate = value.certificate;
      this._header = value.header;
      this._query = value.query;
      this._authorization.internalValue = value.authorization;
    }
  }

  // certificate - computed: false, optional: true, required: false
  private _certificate?: string[]; 
  public get certificate() {
    return this.getListAttribute('certificate');
  }
  public set certificate(value: string[]) {
    this._certificate = value;
  }
  public resetCertificate() {
    this._certificate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get certificateInput() {
    return this._certificate;
  }

  // header - computed: false, optional: true, required: false
  private _header?: { [key: string]: string }; 
  public get header() {
    return this.getStringMapAttribute('header');
  }
  public set header(value: { [key: string]: string }) {
    this._header = value;
  }
  public resetHeader() {
    this._header = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headerInput() {
    return this._header;
  }

  // query - computed: false, optional: true, required: false
  private _query?: { [key: string]: string }; 
  public get query() {
    return this.getStringMapAttribute('query');
  }
  public set query(value: { [key: string]: string }) {
    this._query = value;
  }
  public resetQuery() {
    this._query = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryInput() {
    return this._query;
  }

  // authorization - computed: false, optional: true, required: false
  private _authorization = new ApiManagementBackendCredentialsAuthorizationOutputReference(this, "authorization");
  public get authorization() {
    return this._authorization;
  }
  public putAuthorization(value: ApiManagementBackendCredentialsAuthorization) {
    this._authorization.internalValue = value;
  }
  public resetAuthorization() {
    this._authorization.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authorizationInput() {
    return this._authorization.internalValue;
  }
}
export interface ApiManagementBackendProxy {
  /**
  * The password to connect to the proxy server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#password ApiManagementBackend#password}
  */
  readonly password?: string;
  /**
  * The URL of the proxy server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#url ApiManagementBackend#url}
  */
  readonly url: string;
  /**
  * The username to connect to the proxy server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#username ApiManagementBackend#username}
  */
  readonly username?: string;
}

export function apiManagementBackendProxyToTerraform(struct?: ApiManagementBackendProxyOutputReference | ApiManagementBackendProxy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    password: cdktn.stringToTerraform(struct!.password),
    url: cdktn.stringToTerraform(struct!.url),
    username: cdktn.stringToTerraform(struct!.username),
  }
}


export function apiManagementBackendProxyToHclTerraform(struct?: ApiManagementBackendProxyOutputReference | ApiManagementBackendProxy): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    password: {
      value: cdktn.stringToHclTerraform(struct!.password),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    url: {
      value: cdktn.stringToHclTerraform(struct!.url),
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
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendProxyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendProxy | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._password !== undefined) {
      hasAnyValues = true;
      internalValueResult.password = this._password;
    }
    if (this._url !== undefined) {
      hasAnyValues = true;
      internalValueResult.url = this._url;
    }
    if (this._username !== undefined) {
      hasAnyValues = true;
      internalValueResult.username = this._username;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendProxy | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._password = undefined;
      this._url = undefined;
      this._username = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._password = value.password;
      this._url = value.url;
      this._username = value.username;
    }
  }

  // password - computed: false, optional: true, required: false
  private _password?: string; 
  public get password() {
    return this.getStringAttribute('password');
  }
  public set password(value: string) {
    this._password = value;
  }
  public resetPassword() {
    this._password = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get passwordInput() {
    return this._password;
  }

  // url - computed: false, optional: false, required: true
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // username - computed: false, optional: true, required: false
  private _username?: string; 
  public get username() {
    return this.getStringAttribute('username');
  }
  public set username(value: string) {
    this._username = value;
  }
  public resetUsername() {
    this._username = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usernameInput() {
    return this._username;
  }
}
export interface ApiManagementBackendServiceFabricClusterServerX509Name {
  /**
  * The thumbprint for the issuer of the certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#issuer_certificate_thumbprint ApiManagementBackend#issuer_certificate_thumbprint}
  */
  readonly issuerCertificateThumbprint: string;
  /**
  * The common name of the certificate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#name ApiManagementBackend#name}
  */
  readonly name: string;
}

export function apiManagementBackendServiceFabricClusterServerX509NameToTerraform(struct?: ApiManagementBackendServiceFabricClusterServerX509Name | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    issuer_certificate_thumbprint: cdktn.stringToTerraform(struct!.issuerCertificateThumbprint),
    name: cdktn.stringToTerraform(struct!.name),
  }
}


export function apiManagementBackendServiceFabricClusterServerX509NameToHclTerraform(struct?: ApiManagementBackendServiceFabricClusterServerX509Name | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    issuer_certificate_thumbprint: {
      value: cdktn.stringToHclTerraform(struct!.issuerCertificateThumbprint),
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
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendServiceFabricClusterServerX509NameOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): ApiManagementBackendServiceFabricClusterServerX509Name | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._issuerCertificateThumbprint !== undefined) {
      hasAnyValues = true;
      internalValueResult.issuerCertificateThumbprint = this._issuerCertificateThumbprint;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendServiceFabricClusterServerX509Name | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._issuerCertificateThumbprint = undefined;
      this._name = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._issuerCertificateThumbprint = value.issuerCertificateThumbprint;
      this._name = value.name;
    }
  }

  // issuer_certificate_thumbprint - computed: false, optional: false, required: true
  private _issuerCertificateThumbprint?: string; 
  public get issuerCertificateThumbprint() {
    return this.getStringAttribute('issuer_certificate_thumbprint');
  }
  public set issuerCertificateThumbprint(value: string) {
    this._issuerCertificateThumbprint = value;
  }
  // Temporarily expose input value. Use with caution.
  public get issuerCertificateThumbprintInput() {
    return this._issuerCertificateThumbprint;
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
}

export class ApiManagementBackendServiceFabricClusterServerX509NameList extends cdktn.ComplexList {
  public internalValue? : ApiManagementBackendServiceFabricClusterServerX509Name[] | cdktn.IResolvable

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
  public get(index: number): ApiManagementBackendServiceFabricClusterServerX509NameOutputReference {
    return new ApiManagementBackendServiceFabricClusterServerX509NameOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface ApiManagementBackendServiceFabricCluster {
  /**
  * The client certificate resource ID for the management endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#client_certificate_id ApiManagementBackend#client_certificate_id}
  */
  readonly clientCertificateId?: string;
  /**
  * The client certificate thumbprint for the management endpoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#client_certificate_thumbprint ApiManagementBackend#client_certificate_thumbprint}
  */
  readonly clientCertificateThumbprint?: string;
  /**
  * A list of cluster management endpoints.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#management_endpoints ApiManagementBackend#management_endpoints}
  */
  readonly managementEndpoints: string[];
  /**
  * The maximum number of retries when attempting resolve the partition.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#max_partition_resolution_retries ApiManagementBackend#max_partition_resolution_retries}
  */
  readonly maxPartitionResolutionRetries: number;
  /**
  * A list of thumbprints of the server certificates of the Service Fabric Cluster.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#server_certificate_thumbprints ApiManagementBackend#server_certificate_thumbprints}
  */
  readonly serverCertificateThumbprints?: string[];
  /**
  * server_x509_name block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#server_x509_name ApiManagementBackend#server_x509_name}
  */
  readonly serverX509Name?: ApiManagementBackendServiceFabricClusterServerX509Name[] | cdktn.IResolvable;
}

export function apiManagementBackendServiceFabricClusterToTerraform(struct?: ApiManagementBackendServiceFabricClusterOutputReference | ApiManagementBackendServiceFabricCluster): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    client_certificate_id: cdktn.stringToTerraform(struct!.clientCertificateId),
    client_certificate_thumbprint: cdktn.stringToTerraform(struct!.clientCertificateThumbprint),
    management_endpoints: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.managementEndpoints),
    max_partition_resolution_retries: cdktn.numberToTerraform(struct!.maxPartitionResolutionRetries),
    server_certificate_thumbprints: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.serverCertificateThumbprints),
    server_x509_name: cdktn.listMapper(apiManagementBackendServiceFabricClusterServerX509NameToTerraform, true)(struct!.serverX509Name),
  }
}


export function apiManagementBackendServiceFabricClusterToHclTerraform(struct?: ApiManagementBackendServiceFabricClusterOutputReference | ApiManagementBackendServiceFabricCluster): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    client_certificate_id: {
      value: cdktn.stringToHclTerraform(struct!.clientCertificateId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    client_certificate_thumbprint: {
      value: cdktn.stringToHclTerraform(struct!.clientCertificateThumbprint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    management_endpoints: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.managementEndpoints),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    max_partition_resolution_retries: {
      value: cdktn.numberToHclTerraform(struct!.maxPartitionResolutionRetries),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    server_certificate_thumbprints: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.serverCertificateThumbprints),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    server_x509_name: {
      value: cdktn.listMapperHcl(apiManagementBackendServiceFabricClusterServerX509NameToHclTerraform, true)(struct!.serverX509Name),
      isBlock: true,
      type: "set",
      storageClassType: "ApiManagementBackendServiceFabricClusterServerX509NameList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendServiceFabricClusterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendServiceFabricCluster | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clientCertificateId !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientCertificateId = this._clientCertificateId;
    }
    if (this._clientCertificateThumbprint !== undefined) {
      hasAnyValues = true;
      internalValueResult.clientCertificateThumbprint = this._clientCertificateThumbprint;
    }
    if (this._managementEndpoints !== undefined) {
      hasAnyValues = true;
      internalValueResult.managementEndpoints = this._managementEndpoints;
    }
    if (this._maxPartitionResolutionRetries !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxPartitionResolutionRetries = this._maxPartitionResolutionRetries;
    }
    if (this._serverCertificateThumbprints !== undefined) {
      hasAnyValues = true;
      internalValueResult.serverCertificateThumbprints = this._serverCertificateThumbprints;
    }
    if (this._serverX509Name?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.serverX509Name = this._serverX509Name?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendServiceFabricCluster | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._clientCertificateId = undefined;
      this._clientCertificateThumbprint = undefined;
      this._managementEndpoints = undefined;
      this._maxPartitionResolutionRetries = undefined;
      this._serverCertificateThumbprints = undefined;
      this._serverX509Name.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._clientCertificateId = value.clientCertificateId;
      this._clientCertificateThumbprint = value.clientCertificateThumbprint;
      this._managementEndpoints = value.managementEndpoints;
      this._maxPartitionResolutionRetries = value.maxPartitionResolutionRetries;
      this._serverCertificateThumbprints = value.serverCertificateThumbprints;
      this._serverX509Name.internalValue = value.serverX509Name;
    }
  }

  // client_certificate_id - computed: true, optional: true, required: false
  private _clientCertificateId?: string; 
  public get clientCertificateId() {
    return this.getStringAttribute('client_certificate_id');
  }
  public set clientCertificateId(value: string) {
    this._clientCertificateId = value;
  }
  public resetClientCertificateId() {
    this._clientCertificateId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientCertificateIdInput() {
    return this._clientCertificateId;
  }

  // client_certificate_thumbprint - computed: true, optional: true, required: false
  private _clientCertificateThumbprint?: string; 
  public get clientCertificateThumbprint() {
    return this.getStringAttribute('client_certificate_thumbprint');
  }
  public set clientCertificateThumbprint(value: string) {
    this._clientCertificateThumbprint = value;
  }
  public resetClientCertificateThumbprint() {
    this._clientCertificateThumbprint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clientCertificateThumbprintInput() {
    return this._clientCertificateThumbprint;
  }

  // management_endpoints - computed: false, optional: false, required: true
  private _managementEndpoints?: string[]; 
  public get managementEndpoints() {
    return cdktn.Fn.tolist(this.getListAttribute('management_endpoints'));
  }
  public set managementEndpoints(value: string[]) {
    this._managementEndpoints = value;
  }
  // Temporarily expose input value. Use with caution.
  public get managementEndpointsInput() {
    return this._managementEndpoints;
  }

  // max_partition_resolution_retries - computed: false, optional: false, required: true
  private _maxPartitionResolutionRetries?: number; 
  public get maxPartitionResolutionRetries() {
    return this.getNumberAttribute('max_partition_resolution_retries');
  }
  public set maxPartitionResolutionRetries(value: number) {
    this._maxPartitionResolutionRetries = value;
  }
  // Temporarily expose input value. Use with caution.
  public get maxPartitionResolutionRetriesInput() {
    return this._maxPartitionResolutionRetries;
  }

  // server_certificate_thumbprints - computed: false, optional: true, required: false
  private _serverCertificateThumbprints?: string[]; 
  public get serverCertificateThumbprints() {
    return cdktn.Fn.tolist(this.getListAttribute('server_certificate_thumbprints'));
  }
  public set serverCertificateThumbprints(value: string[]) {
    this._serverCertificateThumbprints = value;
  }
  public resetServerCertificateThumbprints() {
    this._serverCertificateThumbprints = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serverCertificateThumbprintsInput() {
    return this._serverCertificateThumbprints;
  }

  // server_x509_name - computed: false, optional: true, required: false
  private _serverX509Name = new ApiManagementBackendServiceFabricClusterServerX509NameList(this, "server_x509_name", true);
  public get serverX509Name() {
    return this._serverX509Name;
  }
  public putServerX509Name(value: ApiManagementBackendServiceFabricClusterServerX509Name[] | cdktn.IResolvable) {
    this._serverX509Name.internalValue = value;
  }
  public resetServerX509Name() {
    this._serverX509Name.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serverX509NameInput() {
    return this._serverX509Name.internalValue;
  }
}
export interface ApiManagementBackendTimeouts {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#create ApiManagementBackend#create}
  */
  readonly create?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#delete ApiManagementBackend#delete}
  */
  readonly delete?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#read ApiManagementBackend#read}
  */
  readonly read?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#update ApiManagementBackend#update}
  */
  readonly update?: string;
}

export function apiManagementBackendTimeoutsToTerraform(struct?: ApiManagementBackendTimeouts | cdktn.IResolvable): any {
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


export function apiManagementBackendTimeoutsToHclTerraform(struct?: ApiManagementBackendTimeouts | cdktn.IResolvable): any {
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

export class ApiManagementBackendTimeoutsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): ApiManagementBackendTimeouts | cdktn.IResolvable | undefined {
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

  public set internalValue(value: ApiManagementBackendTimeouts | cdktn.IResolvable | undefined) {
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
export interface ApiManagementBackendTls {
  /**
  * Flag indicating whether SSL certificate chain validation should be done when using self-signed certificates for the backend host.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#validate_certificate_chain ApiManagementBackend#validate_certificate_chain}
  */
  readonly validateCertificateChain?: boolean | cdktn.IResolvable;
  /**
  * Flag indicating whether SSL certificate name validation should be done when using self-signed certificates for the backend host.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#validate_certificate_name ApiManagementBackend#validate_certificate_name}
  */
  readonly validateCertificateName?: boolean | cdktn.IResolvable;
}

export function apiManagementBackendTlsToTerraform(struct?: ApiManagementBackendTlsOutputReference | ApiManagementBackendTls): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    validate_certificate_chain: cdktn.booleanToTerraform(struct!.validateCertificateChain),
    validate_certificate_name: cdktn.booleanToTerraform(struct!.validateCertificateName),
  }
}


export function apiManagementBackendTlsToHclTerraform(struct?: ApiManagementBackendTlsOutputReference | ApiManagementBackendTls): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    validate_certificate_chain: {
      value: cdktn.booleanToHclTerraform(struct!.validateCertificateChain),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    validate_certificate_name: {
      value: cdktn.booleanToHclTerraform(struct!.validateCertificateName),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class ApiManagementBackendTlsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): ApiManagementBackendTls | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._validateCertificateChain !== undefined) {
      hasAnyValues = true;
      internalValueResult.validateCertificateChain = this._validateCertificateChain;
    }
    if (this._validateCertificateName !== undefined) {
      hasAnyValues = true;
      internalValueResult.validateCertificateName = this._validateCertificateName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: ApiManagementBackendTls | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._validateCertificateChain = undefined;
      this._validateCertificateName = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._validateCertificateChain = value.validateCertificateChain;
      this._validateCertificateName = value.validateCertificateName;
    }
  }

  // validate_certificate_chain - computed: false, optional: true, required: false
  private _validateCertificateChain?: boolean | cdktn.IResolvable; 
  public get validateCertificateChain() {
    return this.getBooleanAttribute('validate_certificate_chain');
  }
  public set validateCertificateChain(value: boolean | cdktn.IResolvable) {
    this._validateCertificateChain = value;
  }
  public resetValidateCertificateChain() {
    this._validateCertificateChain = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get validateCertificateChainInput() {
    return this._validateCertificateChain;
  }

  // validate_certificate_name - computed: false, optional: true, required: false
  private _validateCertificateName?: boolean | cdktn.IResolvable; 
  public get validateCertificateName() {
    return this.getBooleanAttribute('validate_certificate_name');
  }
  public set validateCertificateName(value: boolean | cdktn.IResolvable) {
    this._validateCertificateName = value;
  }
  public resetValidateCertificateName() {
    this._validateCertificateName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get validateCertificateNameInput() {
    return this._validateCertificateName;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend azurerm_api_management_backend}
*/
export class ApiManagementBackend extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "azurerm_api_management_backend";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a ApiManagementBackend resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ApiManagementBackend to import
  * @param importFromId The id of the existing ApiManagementBackend that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ApiManagementBackend to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "azurerm_api_management_backend", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/azurerm/5.16.0/docs/resources/api_management_backend azurerm_api_management_backend} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ApiManagementBackendConfig
  */
  public constructor(scope: Construct, id: string, config: ApiManagementBackendConfig) {
    super(scope, id, {
      terraformResourceType: 'azurerm_api_management_backend',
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
    this._apiManagementName = config.apiManagementName;
    this._description = config.description;
    this._id = config.id;
    this._name = config.name;
    this._protocol = config.protocol;
    this._resourceGroupName = config.resourceGroupName;
    this._resourceId = config.resourceId;
    this._title = config.title;
    this._url = config.url;
    this._circuitBreakerRule.internalValue = config.circuitBreakerRule;
    this._credentials.internalValue = config.credentials;
    this._proxy.internalValue = config.proxy;
    this._serviceFabricCluster.internalValue = config.serviceFabricCluster;
    this._timeouts.internalValue = config.timeouts;
    this._tls.internalValue = config.tls;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // api_management_name - computed: false, optional: false, required: true
  private _apiManagementName?: string; 
  public get apiManagementName() {
    return this.getStringAttribute('api_management_name');
  }
  public set apiManagementName(value: string) {
    this._apiManagementName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get apiManagementNameInput() {
    return this._apiManagementName;
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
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

  // protocol - computed: false, optional: false, required: true
  private _protocol?: string; 
  public get protocol() {
    return this.getStringAttribute('protocol');
  }
  public set protocol(value: string) {
    this._protocol = value;
  }
  // Temporarily expose input value. Use with caution.
  public get protocolInput() {
    return this._protocol;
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

  // resource_id - computed: false, optional: true, required: false
  private _resourceId?: string; 
  public get resourceId() {
    return this.getStringAttribute('resource_id');
  }
  public set resourceId(value: string) {
    this._resourceId = value;
  }
  public resetResourceId() {
    this._resourceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get resourceIdInput() {
    return this._resourceId;
  }

  // title - computed: false, optional: true, required: false
  private _title?: string; 
  public get title() {
    return this.getStringAttribute('title');
  }
  public set title(value: string) {
    this._title = value;
  }
  public resetTitle() {
    this._title = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get titleInput() {
    return this._title;
  }

  // url - computed: false, optional: false, required: true
  private _url?: string; 
  public get url() {
    return this.getStringAttribute('url');
  }
  public set url(value: string) {
    this._url = value;
  }
  // Temporarily expose input value. Use with caution.
  public get urlInput() {
    return this._url;
  }

  // circuit_breaker_rule - computed: false, optional: true, required: false
  private _circuitBreakerRule = new ApiManagementBackendCircuitBreakerRuleOutputReference(this, "circuit_breaker_rule");
  public get circuitBreakerRule() {
    return this._circuitBreakerRule;
  }
  public putCircuitBreakerRule(value: ApiManagementBackendCircuitBreakerRule) {
    this._circuitBreakerRule.internalValue = value;
  }
  public resetCircuitBreakerRule() {
    this._circuitBreakerRule.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get circuitBreakerRuleInput() {
    return this._circuitBreakerRule.internalValue;
  }

  // credentials - computed: false, optional: true, required: false
  private _credentials = new ApiManagementBackendCredentialsOutputReference(this, "credentials");
  public get credentials() {
    return this._credentials;
  }
  public putCredentials(value: ApiManagementBackendCredentials) {
    this._credentials.internalValue = value;
  }
  public resetCredentials() {
    this._credentials.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get credentialsInput() {
    return this._credentials.internalValue;
  }

  // proxy - computed: false, optional: true, required: false
  private _proxy = new ApiManagementBackendProxyOutputReference(this, "proxy");
  public get proxy() {
    return this._proxy;
  }
  public putProxy(value: ApiManagementBackendProxy) {
    this._proxy.internalValue = value;
  }
  public resetProxy() {
    this._proxy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get proxyInput() {
    return this._proxy.internalValue;
  }

  // service_fabric_cluster - computed: false, optional: true, required: false
  private _serviceFabricCluster = new ApiManagementBackendServiceFabricClusterOutputReference(this, "service_fabric_cluster");
  public get serviceFabricCluster() {
    return this._serviceFabricCluster;
  }
  public putServiceFabricCluster(value: ApiManagementBackendServiceFabricCluster) {
    this._serviceFabricCluster.internalValue = value;
  }
  public resetServiceFabricCluster() {
    this._serviceFabricCluster.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceFabricClusterInput() {
    return this._serviceFabricCluster.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new ApiManagementBackendTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: ApiManagementBackendTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // tls - computed: false, optional: true, required: false
  private _tls = new ApiManagementBackendTlsOutputReference(this, "tls");
  public get tls() {
    return this._tls;
  }
  public putTls(value: ApiManagementBackendTls) {
    this._tls.internalValue = value;
  }
  public resetTls() {
    this._tls.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tlsInput() {
    return this._tls.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      api_management_name: cdktn.stringToTerraform(this._apiManagementName),
      description: cdktn.stringToTerraform(this._description),
      id: cdktn.stringToTerraform(this._id),
      name: cdktn.stringToTerraform(this._name),
      protocol: cdktn.stringToTerraform(this._protocol),
      resource_group_name: cdktn.stringToTerraform(this._resourceGroupName),
      resource_id: cdktn.stringToTerraform(this._resourceId),
      title: cdktn.stringToTerraform(this._title),
      url: cdktn.stringToTerraform(this._url),
      circuit_breaker_rule: apiManagementBackendCircuitBreakerRuleToTerraform(this._circuitBreakerRule.internalValue),
      credentials: apiManagementBackendCredentialsToTerraform(this._credentials.internalValue),
      proxy: apiManagementBackendProxyToTerraform(this._proxy.internalValue),
      service_fabric_cluster: apiManagementBackendServiceFabricClusterToTerraform(this._serviceFabricCluster.internalValue),
      timeouts: apiManagementBackendTimeoutsToTerraform(this._timeouts.internalValue),
      tls: apiManagementBackendTlsToTerraform(this._tls.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      api_management_name: {
        value: cdktn.stringToHclTerraform(this._apiManagementName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      description: {
        value: cdktn.stringToHclTerraform(this._description),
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
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      protocol: {
        value: cdktn.stringToHclTerraform(this._protocol),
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
      resource_id: {
        value: cdktn.stringToHclTerraform(this._resourceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      title: {
        value: cdktn.stringToHclTerraform(this._title),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      url: {
        value: cdktn.stringToHclTerraform(this._url),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      circuit_breaker_rule: {
        value: apiManagementBackendCircuitBreakerRuleToHclTerraform(this._circuitBreakerRule.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ApiManagementBackendCircuitBreakerRuleList",
      },
      credentials: {
        value: apiManagementBackendCredentialsToHclTerraform(this._credentials.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ApiManagementBackendCredentialsList",
      },
      proxy: {
        value: apiManagementBackendProxyToHclTerraform(this._proxy.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ApiManagementBackendProxyList",
      },
      service_fabric_cluster: {
        value: apiManagementBackendServiceFabricClusterToHclTerraform(this._serviceFabricCluster.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ApiManagementBackendServiceFabricClusterList",
      },
      timeouts: {
        value: apiManagementBackendTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "ApiManagementBackendTimeouts",
      },
      tls: {
        value: apiManagementBackendTlsToHclTerraform(this._tls.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "ApiManagementBackendTlsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
