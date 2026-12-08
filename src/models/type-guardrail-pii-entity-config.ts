import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configure guardrail type when the PII entity is detected. The following PIIs are used to block or
 * mask sensitive information: General ADDRESS A physical address, such as "100 Main Street,
 * Anytown, USA" or "Suite #12, Building 123". An address can include information such as the
 * street, building, location, city, state, country, county, zip code, precinct, and neighborhood.
 * AGE An individual's age, including the quantity and unit of time. For example, in the phrase "I
 * am 40 years old," Guardrails recognizes "40 years" as an age. NAME An individual's name. This
 * entity type does not include titles
 */
export const TypeGuardrailPiiEntityConfig = {
  Address: "ADDRESS",
  Age: "AGE",
  AwsAccessKey: "AWS_ACCESS_KEY",
  AwsSecretKey: "AWS_SECRET_KEY",
  CaHealthNumber: "CA_HEALTH_NUMBER",
  CaSocialInsuranceNumber: "CA_SOCIAL_INSURANCE_NUMBER",
  CreditDebitCardCvv: "CREDIT_DEBIT_CARD_CVV",
  CreditDebitCardExpiry: "CREDIT_DEBIT_CARD_EXPIRY",
  CreditDebitCardNumber: "CREDIT_DEBIT_CARD_NUMBER",
  DriverId: "DRIVER_ID",
  Email: "EMAIL",
  InternationalBankAccountNumber: "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
  IpAddress: "IP_ADDRESS",
  LicensePlate: "LICENSE_PLATE",
  MacAddress: "MAC_ADDRESS",
  Name: "NAME",
  Password: "PASSWORD",
  Phone: "PHONE",
  Pin: "PIN",
  SwiftCode: "SWIFT_CODE",
  UkNationalHealthServiceNumber: "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
  UkNationalInsuranceNumber: "UK_NATIONAL_INSURANCE_NUMBER",
  UkUniqueTaxpayerReferenceNumber: "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
  Url: "URL",
  Username: "USERNAME",
  UsBankAccountNumber: "US_BANK_ACCOUNT_NUMBER",
  UsBankRoutingNumber: "US_BANK_ROUTING_NUMBER",
  UsIndividualTaxIdentificationNumber: "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
  UsPassportNumber: "US_PASSPORT_NUMBER",
  UsSocialSecurityNumber: "US_SOCIAL_SECURITY_NUMBER",
  VehicleIdentificationNumber: "VEHICLE_IDENTIFICATION_NUMBER",
} as const;
export type TypeGuardrailPiiEntityConfig =
  | (typeof TypeGuardrailPiiEntityConfig)[keyof typeof TypeGuardrailPiiEntityConfig]
  | (string & {});

export const typeGuardrailPiiEntityConfigSchema: EnumSchema<TypeGuardrailPiiEntityConfig> =
  s.enumOf<TypeGuardrailPiiEntityConfig>(TypeGuardrailPiiEntityConfig);
