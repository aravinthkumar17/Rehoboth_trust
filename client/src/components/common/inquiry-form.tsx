"use client";

import { useState } from "react";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiJson } from "@/lib/api";
import { cn } from "@/lib/utils";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, type Locale } from "@/i18n/config";
import type { InquiryType } from "@/lib/inquiry-types";
import {
  COUNTRY_CODES,
  DEFAULT_COUNTRY_CODE,
  flagImageUrl,
} from "@/lib/country-codes";

type Stage = "form" | "submitting" | "success";

export function InquiryForm({
  locale = defaultLocale,
  fixedType,
  typeOptions,
}: {
  locale?: Locale;
} & (
  | { fixedType: InquiryType; typeOptions?: never }
  | { fixedType?: never; typeOptions: { value: InquiryType; label: string }[] }
)) {
  const { donateForm, inquiryForm: t } = getDictionary(locale);

  const formSchema = z.object({
    type: z.string().min(1),
    name: z.string().min(1, donateForm.errors.nameRequired),
    email: z.string().email(donateForm.errors.emailInvalid),
    countryCode: z.string().min(1),
    phone: z
      .string()
      .min(1, donateForm.errors.phoneRequired)
      .regex(/^[0-9]{6,15}$/, donateForm.errors.phoneInvalid),
    organization: z.string().optional(),
    message: z.string().min(1, t.errors.messageRequired),
  });

  type FormValues = z.infer<typeof formSchema>;

  const [stage, setStage] = useState<Stage>("form");
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: fixedType ?? typeOptions?.[0]?.value ?? "contact",
      name: "",
      email: "",
      countryCode: DEFAULT_COUNTRY_CODE,
      phone: "",
      organization: "",
      message: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setFormError(null);
    setStage("submitting");
    try {
      const { countryCode, phone, ...rest } = values;
      await apiJson("/inquiries", {
        method: "POST",
        body: JSON.stringify({ ...rest, phone: `${countryCode}${phone}` }),
      });
      setStage("success");
      reset();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : donateForm.genericError
      );
      setStage("form");
    }
  }

  if (stage === "success") {
    return (
      <div className="border-navy-900/10 bg-card rounded-2xl border p-8 text-center">
        <CheckCircle2 className="text-gold-600 mx-auto size-12" />
        <h2 className="font-heading text-navy-900 mt-4 text-xl font-semibold">
          {t.successTitle}
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">{t.successBody}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border-navy-900/10 bg-card space-y-6 rounded-2xl border p-6 sm:p-8"
      noValidate
    >
      {formError && (
        <Alert variant="destructive">
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      {typeOptions && (
        <div className="space-y-1.5">
          <Label htmlFor="inquiry-type">{t.typeLabel}</Label>
          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="inquiry-type" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {typeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">{donateForm.fullName}</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && (
            <p className="text-destructive text-sm">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">{donateForm.email}</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-destructive text-sm">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className={cn("space-y-1.5", !typeOptions && "sm:col-span-2")}>
          <Label htmlFor="phone">{donateForm.phone}</Label>
          <div className="flex gap-2">
            <Controller
              control={control}
              name="countryCode"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className="w-28 shrink-0"
                    aria-label={donateForm.countryCode}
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
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              aria-invalid={!!errors.phone}
              className="flex-1"
              {...register("phone")}
            />
          </div>
          {errors.phone && (
            <p className="text-destructive text-sm">{errors.phone.message}</p>
          )}
        </div>

        {typeOptions && (
          <div className="space-y-1.5">
            <Label htmlFor="organization">{t.organizationOptional}</Label>
            <Input id="organization" {...register("organization")} />
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">{t.message}</Label>
        <Textarea
          id="message"
          rows={4}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p className="text-destructive text-sm">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={stage === "submitting"}
        className="bg-gold-500 text-navy-950 hover:bg-gold-400 w-full"
      >
        {stage === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            {t.sending}
          </>
        ) : (
          t.send
        )}
      </Button>
    </form>
  );
}
