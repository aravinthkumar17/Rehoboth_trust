"use client";

import { useState } from "react";
import Image from "next/image";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  Smartphone,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ButtonLink } from "@/components/common/button-link";
import { cn } from "@/lib/utils";
import { apiJson } from "@/lib/api";
import { loadRazorpayScript } from "@/lib/razorpay";
import { useLocaleContent } from "@/components/providers/site-settings-provider";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";
import {
  COUNTRY_CODES,
  DEFAULT_COUNTRY_CODE,
  flagImageUrl,
} from "@/lib/country-codes";

type Stage = "form" | "processing" | "success";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function DonateForm({
  initialAmount,
  locale = defaultLocale,
}: {
  initialAmount?: number;
  locale?: Locale;
}) {
  const { donateTiers, site, common, donateForm: t } = useLocaleContent(locale);
  const numberLocale = locale === "ta" ? "ta-IN" : "en-IN";
  const shouldReduceMotion = useReducedMotion();

  const formSchema = z.object({
    amount: z.number().positive(t.errors.amountPositive),
    donorName: z.string().min(1, t.errors.nameRequired),
    donorEmail: z.string().email(t.errors.emailInvalid),
    donorCountryCode: z.string().min(1),
    donorPhone: z
      .string()
      .min(1, t.errors.phoneRequired)
      .regex(/^[0-9]{6,15}$/, t.errors.phoneInvalid),
    message: z.string().optional(),
    anonymous: z.boolean(),
  });

  type FormValues = z.infer<typeof formSchema>;

  const isPresetTier =
    initialAmount !== undefined &&
    donateTiers.some((tier) => tier.amount === initialAmount);

  const [stage, setStage] = useState<Stage>("form");
  const [customAmount, setCustomAmount] = useState(
    initialAmount && !isPresetTier ? String(initialAmount) : ""
  );
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: initialAmount ?? donateTiers[0].amount,
      donorName: "",
      donorEmail: "",
      donorCountryCode: DEFAULT_COUNTRY_CODE,
      donorPhone: "",
      message: "",
      anonymous: false,
    },
  });

  const amount = useWatch({ control, name: "amount" });
  const formattedAmount = Number.isFinite(amount)
    ? amount.toLocaleString(numberLocale)
    : "0";

  function selectTier(value: number) {
    setCustomAmount("");
    setValue("amount", value, { shouldValidate: true });
  }

  function onCustomAmountChange(value: string) {
    setCustomAmount(value);
    const parsed = Number(value);
    setValue("amount", Number.isFinite(parsed) ? parsed : 0, {
      shouldValidate: true,
    });
  }

  async function onSubmit(values: FormValues) {
    setFormError(null);
    setStage("processing");

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error(t.scriptLoadFailed);
      }

      const fullPhone = `${values.donorCountryCode}${values.donorPhone}`;
      const order = await apiJson<{
        orderId: string;
        amount: number;
        currency: string;
        keyId: string;
      }>("/donations/order", {
        method: "POST",
        body: JSON.stringify({
          amount: values.amount,
          donorName: values.donorName,
          donorEmail: values.donorEmail,
          donorPhone: fullPhone,
          message: values.message,
          anonymous: values.anonymous,
        }),
      });

      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: site.shortName,
        description: "Donation",
        order_id: order.orderId,
        prefill: {
          name: values.donorName,
          email: values.donorEmail,
          contact: fullPhone,
        },
        theme: { color: "#cb9a16" },
        handler: async (response) => {
          try {
            await apiJson("/donations/verify", {
              method: "POST",
              body: JSON.stringify(response),
            });
            setStage("success");
          } catch {
            setFormError(t.verifyFailed);
            setStage("form");
          }
        },
        modal: {
          ondismiss: () => setStage("form"),
        },
      });

      razorpay.open();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : t.genericError);
      setStage("form");
    }
  }

  if (stage === "success") {
    return (
      <div className="border-navy-900/10 bg-card rounded-2xl border p-8 text-center sm:p-10">
        <motion.div
          initial={shouldReduceMotion ? undefined : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="bg-gold-500/10 mx-auto flex size-16 items-center justify-center rounded-full"
        >
          <CheckCircle2 className="text-gold-600 size-9" aria-hidden />
        </motion.div>
        <h2 className="font-heading text-navy-900 mt-5 text-xl font-semibold sm:text-2xl">
          {t.thankYouTitle}
        </h2>
        <p className="text-navy-700 mt-2 text-base font-semibold">
          {t.thankYouAmountTemplate.replace("{amount}", formattedAmount)}
        </p>
        <p className="text-muted-foreground mt-2 text-sm">{t.thankYouBody}</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink
            href={localeHref(locale, "/")}
            variant="primary"
            size="md"
          >
            {t.returnHome}
          </ButtonLink>
          <ButtonLink
            href={localeHref(locale, "/our-work")}
            variant="outline"
            size="md"
          >
            {common.seeOurWork}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border-navy-900/10 bg-card rounded-2xl border p-6 shadow-[var(--shadow-soft)] sm:p-8"
      noValidate
    >
      <fieldset disabled={stage === "processing"} className="space-y-7">
        {formError && (
          <Alert variant="destructive">
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}

        <div>
          <SectionLabel step={1} label={t.chooseAmount} />
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
            {donateTiers.map((tier) => {
              const selected = !customAmount && amount === tier.amount;
              return (
                <button
                  key={tier.amount}
                  type="button"
                  onClick={() => selectTier(tier.amount)}
                  aria-pressed={selected}
                  className={cn(
                    "relative rounded-xl border px-3 py-3.5 text-center text-sm font-semibold transition-all sm:text-base",
                    selected
                      ? "border-gold-500 bg-gold-500/10 text-navy-900 ring-gold-500/30 ring-2"
                      : "border-navy-900/15 text-navy-700 hover:border-navy-900/30 hover:bg-navy-900/[0.03]"
                  )}
                >
                  {selected && (
                    <span className="bg-gold-500 text-navy-950 absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full">
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                  )}
                  ₹{tier.amount.toLocaleString(numberLocale)}
                </button>
              );
            })}
          </div>

          <div className="mt-3">
            <Label
              htmlFor="custom-amount"
              className="text-muted-foreground text-xs font-medium"
            >
              {t.orCustomAmount}
            </Label>
            <div className="relative mt-1.5">
              <span
                aria-hidden
                className="text-navy-500 pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm font-semibold"
              >
                ₹
              </span>
              <Input
                id="custom-amount"
                type="number"
                min={1}
                inputMode="numeric"
                placeholder={t.customAmountPlaceholder}
                value={customAmount}
                onChange={(e) => onCustomAmountChange(e.target.value)}
                className={cn(
                  "pl-7",
                  customAmount && "border-gold-500 ring-gold-500/30 ring-2"
                )}
                aria-label={t.customAmountSrLabel}
              />
            </div>
          </div>
          {errors.amount && (
            <p className="text-destructive mt-1.5 text-sm">
              {errors.amount.message}
            </p>
          )}
        </div>

        <div className="bg-navy-900/10 h-px" aria-hidden />

        <div>
          <SectionLabel step={2} label={t.yourDetails} />

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="donorName">{t.fullName}</Label>
              <Input
                id="donorName"
                autoComplete="name"
                aria-invalid={!!errors.donorName}
                {...register("donorName")}
              />
              {errors.donorName && (
                <p className="text-destructive text-sm">
                  {errors.donorName.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="donorEmail">{t.email}</Label>
              <Input
                id="donorEmail"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.donorEmail}
                {...register("donorEmail")}
              />
              {errors.donorEmail && (
                <p className="text-destructive text-sm">
                  {errors.donorEmail.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            <Label htmlFor="donorPhone">{t.phone}</Label>
            <div className="flex gap-2">
              <Controller
                control={control}
                name="donorCountryCode"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      className="w-28 shrink-0"
                      aria-label={t.countryCode}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRY_CODES.map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                          <Image
                            src={flagImageUrl(country.iso)}
                            alt=""
                            aria-hidden
                            width={16}
                            height={12}
                            unoptimized
                            className="h-3 w-4 shrink-0 rounded-xs object-cover"
                          />
                          {country.value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <Input
                id="donorPhone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                aria-invalid={!!errors.donorPhone}
                className="flex-1"
                {...register("donorPhone")}
              />
            </div>
            {errors.donorPhone && (
              <p className="text-destructive text-sm">
                {errors.donorPhone.message}
              </p>
            )}
          </div>

          <div className="mt-4 space-y-1.5">
            <Label htmlFor="message">{t.messageOptional}</Label>
            <Textarea id="message" rows={3} {...register("message")} />
          </div>

          <Label className="border-navy-900/10 mt-4 flex items-center justify-between rounded-lg border px-3 py-2.5">
            {t.giveAnonymously}
            <Controller
              control={control}
              name="anonymous"
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </Label>
        </div>

        <div>
          <p className="text-muted-foreground mb-2.5 text-center text-xs font-medium">
            {t.paymentMethodsLabel}
          </p>
          <div className="text-navy-600 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <PaymentMethodBadge icon={CreditCard} label={t.methodCards} />
            <PaymentMethodBadge icon={Smartphone} label={t.methodUpi} />
            <PaymentMethodBadge icon={Landmark} label={t.methodNetbanking} />
            <PaymentMethodBadge icon={Wallet} label={t.methodWallets} />
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="bg-gold-500 text-navy-950 hover:bg-gold-400 w-full"
        >
          {stage === "processing" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              {t.openingCheckout}
            </>
          ) : (
            <>
              <Lock className="size-4" aria-hidden />
              {t.donateAmountTemplate.replace("{amount}", formattedAmount)}
            </>
          )}
        </Button>

        <p className="text-muted-foreground flex items-center justify-center gap-1.5 text-center text-xs">
          <Lock className="size-3 shrink-0" aria-hidden />
          {t.securityNote}
        </p>
      </fieldset>
    </form>
  );
}

function SectionLabel({ step, label }: { step: number; label: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="bg-navy-900 text-cream flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold">
        {step}
      </span>
      <Label className="text-navy-900 text-base font-semibold">{label}</Label>
    </div>
  );
}

function PaymentMethodBadge({
  icon: Icon,
  label,
}: {
  icon: typeof CreditCard;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
      <Icon className="size-4" aria-hidden />
      {label}
    </span>
  );
}
