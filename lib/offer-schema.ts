import { z } from "zod";

// One schema for client and server. Error messages are keys into OfferForm.errors.
export const propertyTypes = ["apartment", "house", "apartment_building", "mixed_use", "commercial"] as const;
export const situations = ["inherited", "co_owners", "arrears", "renovation", "stop_letting", "live_abroad", "other"] as const;
export const contactTimes = ["morning", "afternoon", "anytime", "email_only"] as const;

export type ErrorKey = "required" | "typeRequired" | "postcode" | "units" | "rent" | "email" | "phone" | "name" | "consent";
const err = (key: ErrorKey) => ({ error: key });

// Empty inputs arrive as "" from the form: treat them as missing.
const optionalText = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), schema.optional());

export const stepSchemas = {
  type: z.object({
    property_type: z.enum(propertyTypes, err("typeRequired")),
  }),
  location: z.object({
    postcode: z.string(err("postcode")).trim().regex(/^\d{5}$/, err("postcode")),
    city: z.string(err("required")).trim().min(2, err("required")).max(80, err("required")),
    units: z.coerce.number(err("units")).int(err("units")).min(1, err("units")).max(500, err("units")),
    annual_rent: optionalText(z.coerce.number(err("rent")).int(err("rent")).min(0, err("rent")).max(100_000_000, err("rent"))),
  }),
  situation: z.object({
    situations: z.array(z.enum(situations)).default([]),
  }),
  contact: z.object({
    name: z.string(err("name")).trim().min(2, err("name")).max(120, err("name")),
    email: z.email(err("email")).trim().max(200, err("email")),
    phone: optionalText(z.string().trim().regex(/^\+?[0-9 ()/-]{6,20}$/, err("phone"))),
    contact_time: z.enum(contactTimes, err("required")),
    consent: z.literal(true, err("consent")),
  }),
};

export const offerSchema = stepSchemas.type
  .extend(stepSchemas.location.shape)
  .extend(stepSchemas.situation.shape)
  .extend(stepSchemas.contact.shape);

export type OfferInput = z.input<typeof offerSchema>;
export type Offer = z.output<typeof offerSchema>;
export type StepKey = keyof typeof stepSchemas;
export const stepKeys = Object.keys(stepSchemas) as StepKey[];
