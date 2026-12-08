import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The PII entity type to detect. */
export const TypeGuardrailChecksSensitiveInformationEntityConfig = {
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
export type TypeGuardrailChecksSensitiveInformationEntityConfig =
  | (typeof TypeGuardrailChecksSensitiveInformationEntityConfig)[keyof typeof TypeGuardrailChecksSensitiveInformationEntityConfig]
  | (string & {});

export const typeGuardrailChecksSensitiveInformationEntityConfigSchema: EnumSchema<TypeGuardrailChecksSensitiveInformationEntityConfig> =
  s.enumOf<TypeGuardrailChecksSensitiveInformationEntityConfig>(
    TypeGuardrailChecksSensitiveInformationEntityConfig,
  );
