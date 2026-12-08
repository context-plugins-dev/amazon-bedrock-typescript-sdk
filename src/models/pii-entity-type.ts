import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PiiEntityType = {
  All: "ALL",
  Address: "ADDRESS",
  Age: "AGE",
  Name: "NAME",
  Email: "EMAIL",
  Phone: "PHONE",
  Username: "USERNAME",
  Password: "PASSWORD",
  DriverId: "DRIVER_ID",
  LicensePlate: "LICENSE_PLATE",
  VehicleIdentificationNumber: "VEHICLE_IDENTIFICATION_NUMBER",
  CreditDebitCardCvv: "CREDIT_DEBIT_CARD_CVV",
  CreditDebitCardExpiry: "CREDIT_DEBIT_CARD_EXPIRY",
  CreditDebitCardNumber: "CREDIT_DEBIT_CARD_NUMBER",
  Pin: "PIN",
  InternationalBankAccountNumber: "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
  SwiftCode: "SWIFT_CODE",
  IpAddress: "IP_ADDRESS",
  MacAddress: "MAC_ADDRESS",
  Url: "URL",
  AwsAccessKey: "AWS_ACCESS_KEY",
  AwsSecretKey: "AWS_SECRET_KEY",
  UsBankAccountNumber: "US_BANK_ACCOUNT_NUMBER",
  UsBankRoutingNumber: "US_BANK_ROUTING_NUMBER",
  UsIndividualTaxIdentificationNumber: "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
  UsPassportNumber: "US_PASSPORT_NUMBER",
  UsSocialSecurityNumber: "US_SOCIAL_SECURITY_NUMBER",
  CaHealthNumber: "CA_HEALTH_NUMBER",
  CaSocialInsuranceNumber: "CA_SOCIAL_INSURANCE_NUMBER",
  UkNationalHealthServiceNumber: "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
  UkNationalInsuranceNumber: "UK_NATIONAL_INSURANCE_NUMBER",
  UkUniqueTaxpayerReferenceNumber: "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
} as const;
export type PiiEntityType = (typeof PiiEntityType)[keyof typeof PiiEntityType] | (string & {});

export const piiEntityTypeSchema: EnumSchema<PiiEntityType> = s.enumOf<PiiEntityType>(PiiEntityType);
