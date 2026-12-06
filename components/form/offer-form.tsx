"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  Briefcase1Outlined,
  Buildings1Outlined,
  Home2Outlined,
  Key1Outlined,
  Layers1Outlined,
} from "@lineiconshq/free-icons";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useRef, useState } from "react";
import { Controller, useForm, type FieldPath } from "react-hook-form";
import { submitOffer } from "@/app/[locale]/request-an-offer/actions";
import { Turnstile } from "./turnstile";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldError, Input, Label } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { RadioCard, RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Link, useRouter } from "@/i18n/navigation";
import {
  contactTimes,
  offerSchema,
  propertyTypes,
  situations,
  stepKeys,
  stepSchemas,
  type ErrorKey,
  type OfferInput,
  type StepKey,
} from "@/lib/offer-schema";
import { cn } from "@/lib/utils";

const typeIcons = {
  apartment: Key1Outlined,
  house: Home2Outlined,
  apartment_building: Buildings1Outlined,
  mixed_use: Layers1Outlined,
  commercial: Briefcase1Outlined,
};

type Prefill = { property_type?: string; postcode?: string; units?: string; annual_rent?: string };
const wholeNumber = (v?: string) => (/^d{1,9}$/.test(v ?? "") ? Number(v) : undefined);

export function OfferForm({ prefill }: { prefill: Prefill }) {
  const t = useTranslations("OfferForm");
  const types = useTranslations("PropertyTypes");
  const locale = useLocale();
  const router = useRouter();
  const id = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [serverError, setServerError] = useState<"server" | "rateLimit" | "spam" | null>(null);
  const [failures, setFailures] = useState(0);

  const validType = propertyTypes.find((p) => p === prefill.property_type);
  const {
    register,
    control,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<OfferInput>({
    resolver: zodResolver(offerSchema),
    mode: "onTouched",
    shouldUnregister: false, // keep every answer when going back
    defaultValues: {
      property_type: validType,
      postcode: /^\d{5}$/.test(prefill.postcode ?? "") ? prefill.postcode : "",
      city: "",
      units: wholeNumber(prefill.units) ?? (validType === "apartment" || validType === "house" ? 1 : undefined),
      annual_rent: wholeNumber(prefill.annual_rent) ?? "",
      situations: [],
      name: "",
      email: "",
      phone: "",
      contact_time: undefined,
      consent: false as unknown as true,
    },
  });

  const key: StepKey = stepKeys[step];
  const last = step === stepKeys.length - 1;
  const err = (name: FieldPath<OfferInput>) => {
    const message = errors[name as keyof typeof errors]?.message;
    return message ? t(`errors.${message as ErrorKey}`) : undefined;
  };
  const a11y = (name: FieldPath<OfferInput>) => ({
    id: `${id}-${name}`,
    "aria-invalid": Boolean(err(name)) || undefined,
    "aria-describedby": `${id}-${name}-hint ${id}-${name}-error`,
  });

  const go = (to: number) => {
    setDirection(to > step ? 1 : -1);
    setStep(to);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = async () => {
    const fields = Object.keys(stepSchemas[key].shape) as FieldPath<OfferInput>[];
    if (await trigger(fields, { shouldFocus: true })) go(step + 1);
  };

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const form = document.getElementById(`${id}-form`) as HTMLFormElement | null;
    const website = (form?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    const turnstile = (form?.elements.namedItem("cf-turnstile-response") as HTMLInputElement | null)?.value ?? "";
    const result = await submitOffer(values, { locale, sourcePage: document.referrer || location.pathname, website, turnstile });
    if (result.ok) router.push("/thank-you");
    else {
      setServerError(result.error === "invalid" ? "server" : result.error);
      setFailures((n) => n + 1);
    }
  });

  const busy = isSubmitting || isSubmitSuccessful;

  return (
    <form
      id={`${id}-form`}
      noValidate
      onSubmit={(e) => (last ? onSubmit(e) : (e.preventDefault(), next()))}
      className="rounded-card border border-border bg-background p-5 sm:p-8 md:p-10"
    >
      {/* Progress */}
      <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
        {t("progress", { step: step + 1, total: stepKeys.length })}
      </p>
      <ol className="mt-3 grid grid-cols-4 gap-2">
        {stepKeys.map((k, i) => (
          <li key={k}>
            <span className={cn("block h-1.5 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-border")} />
            <span
              className={cn(
                "mt-2 hidden text-[13px] font-medium sm:block",
                i === step ? "text-heading" : "text-muted-foreground",
              )}
            >
              {t(`stepNames.${k}`)}
            </span>
          </li>
        ))}
      </ol>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.fieldset
          key={key}
          custom={direction}
          initial={{ opacity: 0, x: direction * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -24 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="mt-8 min-w-0"
        >
          <legend className="contents">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="text-[24px] font-semibold leading-tight tracking-[-0.01em] outline-none md:text-[30px]"
            >
              {t(`${key}.title`)}
            </h2>
          </legend>
          {(key === "type" || key === "situation") && <p className="mt-2 text-muted-foreground">{t(`${key}.hint`)}</p>}

          {key === "type" && (
            <Controller
              control={control}
              name="property_type"
              render={({ field }) => (
                <RadioGroup
                  value={field.value ?? ""}
                  onValueChange={field.onChange}
                  aria-label={t("type.title")}
                  aria-invalid={Boolean(err("property_type")) || undefined}
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  {propertyTypes.map((type) => (
                    <RadioCard key={type} value={type} className="min-h-20">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-control bg-accent text-primary">
                        <Icon icon={typeIcons[type]} />
                      </span>
                      {types(type)}
                    </RadioCard>
                  ))}
                </RadioGroup>
              )}
            />
          )}
          {key === "type" && <FieldError className="mt-4">{err("property_type")}</FieldError>}

          {key === "location" && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field>
                <Label htmlFor={`${id}-postcode`}>{t("location.postcode")}</Label>
                <Input {...register("postcode")} {...a11y("postcode")} inputMode="numeric" autoComplete="postal-code" maxLength={5} />
                <FieldDescription id={`${id}-postcode-hint`}>{t("location.postcodeHint")}</FieldDescription>
                <FieldError id={`${id}-postcode-error`}>{err("postcode")}</FieldError>
              </Field>
              <Field>
                <Label htmlFor={`${id}-city`}>{t("location.city")}</Label>
                <Input {...register("city")} {...a11y("city")} autoComplete="address-level2" />
                <FieldError id={`${id}-city-error`}>{err("city")}</FieldError>
              </Field>
              <Field>
                <Label htmlFor={`${id}-units`}>{t("location.units")}</Label>
                <Input {...register("units")} {...a11y("units")} type="number" inputMode="numeric" min={1} max={500} />
                <FieldDescription id={`${id}-units-hint`}>{t("location.unitsHint")}</FieldDescription>
                <FieldError id={`${id}-units-error`}>{err("units")}</FieldError>
              </Field>
              <Field>
                <Label htmlFor={`${id}-annual_rent`}>{t("location.rent")}</Label>
                <Input {...register("annual_rent")} {...a11y("annual_rent")} type="number" inputMode="numeric" min={0} step={1} />
                <FieldDescription id={`${id}-annual_rent-hint`}>{t("location.rentHint")}</FieldDescription>
                <FieldError id={`${id}-annual_rent-error`}>{err("annual_rent")}</FieldError>
              </Field>
            </div>
          )}

          {key === "situation" && (
            <Controller
              control={control}
              name="situations"
              render={({ field }) => {
                const value = field.value ?? [];
                return (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {situations.map((s) => {
                      const checked = value.includes(s);
                      return (
                        <label
                          key={s}
                          className={cn(
                            "flex min-h-16 cursor-pointer items-center gap-4 rounded-control border p-4 text-heading transition-colors hover:border-primary",
                            checked ? "border-primary bg-accent" : "border-border",
                          )}
                        >
                          <Checkbox
                            aria-labelledby={`${id}-sit-${s}`}
                            checked={checked}
                            onCheckedChange={(on) => field.onChange(on ? [...value, s] : value.filter((v) => v !== s))}
                          />
                          <span id={`${id}-sit-${s}`}>{t(`situation.options.${s}`)}</span>
                        </label>
                      );
                    })}
                  </div>
                );
              }}
            />
          )}

          {key === "contact" && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field className="sm:col-span-2">
                <Label htmlFor={`${id}-name`}>{t("contact.name")}</Label>
                <Input {...register("name")} {...a11y("name")} autoComplete="name" />
                <FieldError id={`${id}-name-error`}>{err("name")}</FieldError>
              </Field>
              <Field>
                <Label htmlFor={`${id}-email`}>{t("contact.email")}</Label>
                <Input {...register("email")} {...a11y("email")} type="email" autoComplete="email" />
                <FieldError id={`${id}-email-error`}>{err("email")}</FieldError>
              </Field>
              <Field>
                <Label htmlFor={`${id}-phone`}>{t("contact.phone")}</Label>
                <Input {...register("phone")} {...a11y("phone")} type="tel" autoComplete="tel" />
                <FieldDescription id={`${id}-phone-hint`}>{t("contact.phoneHint")}</FieldDescription>
                <FieldError id={`${id}-phone-error`}>{err("phone")}</FieldError>
              </Field>
              <Field className="sm:col-span-2">
                <Label id={`${id}-contact_time-label`}>{t("contact.contactTime")}</Label>
                <Controller
                  control={control}
                  name="contact_time"
                  render={({ field }) => (
                    <RadioGroup
                      value={field.value ?? ""}
                      onValueChange={field.onChange}
                      aria-labelledby={`${id}-contact_time-label`}
                      aria-invalid={Boolean(err("contact_time")) || undefined}
                      className="grid gap-3 sm:grid-cols-2"
                    >
                      {contactTimes.map((c) => (
                        <label key={c} className="flex cursor-pointer items-center gap-3 text-heading">
                          <RadioGroupItem value={c} aria-labelledby={`${id}-ct-${c}`} />
                          <span id={`${id}-ct-${c}`}>{t(`contact.contactTimes.${c}`)}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  )}
                />
                <FieldError>{err("contact_time")}</FieldError>
              </Field>
              <Field className="sm:col-span-2">
                <Controller
                  control={control}
                  name="consent"
                  render={({ field }) => (
                    <label className="flex cursor-pointer items-start gap-3 text-[15px]">
                      <Checkbox
                        aria-labelledby={`${id}-consent`}
                        checked={field.value === true}
                        onCheckedChange={(on) => field.onChange(on === true)}
                        aria-invalid={Boolean(err("consent")) || undefined}
                        className="mt-0.5"
                      />
                      <span id={`${id}-consent`}>
                        {t.rich("contact.consent", {
                          link: (chunks) => (
                            <Link href="/privacy" target="_blank" className="font-medium text-primary underline underline-offset-4">
                              {chunks}
                            </Link>
                          ),
                        })}
                      </span>
                    </label>
                  )}
                />
                <FieldError>{err("consent")}</FieldError>
              </Field>
            </div>
          )}
        </motion.fieldset>
      </AnimatePresence>

      {last && <Turnstile locale={locale} resetKey={failures} />}

      {serverError && (
        <p role="alert" className="mt-6 rounded-control bg-destructive/10 p-4 text-[15px] font-medium text-destructive">
          {t(`errors.${serverError}`)}
        </p>
      )}

      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <Button type="button" variant="ghost" size="lg" onClick={() => go(step - 1)} disabled={busy}>
            <Icon icon={ArrowLeftOutlined} size={20} />
            {t("buttons.back")}
          </Button>
        ) : (
          <span />
        )}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          {key === "situation" && (
            <Button type="button" variant="link" onClick={() => go(step + 1)} className="justify-center">
              {t("buttons.skip")}
            </Button>
          )}
          <Button type="submit" size="lg" disabled={busy} aria-busy={busy} className="bg-brand-grad hover:brightness-110">
            {last ? (busy ? t("buttons.sending") : t("buttons.submit")) : t("buttons.next")}
            {!busy && <Icon icon={ArrowRightOutlined} size={20} />}
          </Button>
        </div>
      </div>
    </form>
  );
}
