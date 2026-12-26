"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { apiFetch } from "@/lib/api";
import type { AdminSiteSettings } from "@/lib/admin-types";

const localeFields = {
  name: z.string().min(1, "Required"),
  shortName: z.string().min(1, "Required"),
  tagline: z.string().min(1, "Required"),
  actionTagline: z.string().min(1, "Required"),
  heroTagline: z.string().min(1, "Required"),
  verseText: z.string().min(1, "Required"),
  verseReference: z.string().min(1, "Required"),
  description: z.string().min(1, "Required"),
  founderName: z.string().min(1, "Required"),
  founderTitle: z.string().min(1, "Required"),
  founderSummary: z.string().min(1, "Required"),
  addressLabel: z.string().min(1, "Required"),
  secondaryAddressLabel: z.string().min(1, "Required"),
};

const localeSchema = z.object(localeFields);

const formSchema = z.object({
  en: localeSchema,
  ta: localeSchema,
  addressLinesText: z.string().min(1, "At least one line is required"),
  secondaryAddressLinesText: z.string().min(1, "At least one line is required"),
  phonesText: z.string().min(1, "At least one phone number is required"),
  email: z.string().min(1, "Required").email("Enter a valid email address"),
  whatsapp: z.string().min(1, "Required"),
  accountName: z.string(),
  accountNumber: z.string(),
  ifsc: z.string(),
  bankName: z.string(),
  branch: z.string(),
  upiId: z.string(),
  socialText: z.string(),
  youtubeChannelId: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

function linesToText(lines: string[]): string {
  return lines.join("\n");
}

function textToLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function socialToText(social: AdminSiteSettings["social"]): string {
  return social.map((s) => `${s.label} | ${s.href}`).join("\n");
}

function textToSocial(text: string): AdminSiteSettings["social"] {
  return textToLines(text)
    .map((line) => {
      const [label, href] = line.split("|").map((part) => part.trim());
      return label && href ? { label, href } : null;
    })
    .filter((link): link is { label: string; href: string } => link !== null);
}

function toDefaultValues(settings: AdminSiteSettings): FormValues {
  return {
    en: settings.en,
    ta: settings.ta,
    addressLinesText: linesToText(settings.contact.addressLines),
    secondaryAddressLinesText: linesToText(
      settings.contact.secondaryAddressLines
    ),
    phonesText: linesToText(settings.contact.phones),
    email: settings.contact.email,
    whatsapp: settings.contact.whatsapp,
    accountName: settings.bankDetails.accountName,
    accountNumber: settings.bankDetails.accountNumber,
    ifsc: settings.bankDetails.ifsc,
    bankName: settings.bankDetails.bankName,
    branch: settings.bankDetails.branch,
    upiId: settings.bankDetails.upiId,
    socialText: socialToText(settings.social),
    youtubeChannelId: settings.socialFeed.youtubeChannelId,
  };
}

export function SiteSettingsForm({
  settings,
}: {
  settings: AdminSiteSettings;
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: toDefaultValues(settings),
  });

  async function onSubmit(values: FormValues) {
    setFormError(null);
    setSaved(false);

    const payload = {
      en: values.en,
      ta: values.ta,
      contact: {
        addressLines: textToLines(values.addressLinesText),
        secondaryAddressLines: textToLines(values.secondaryAddressLinesText),
        phones: textToLines(values.phonesText),
        email: values.email,
        whatsapp: values.whatsapp,
      },
      bankDetails: {
        accountName: values.accountName,
        accountNumber: values.accountNumber,
        ifsc: values.ifsc,
        bankName: values.bankName,
        branch: values.branch,
        upiId: values.upiId,
      },
      social: textToSocial(values.socialText),
      socialFeed: {
        youtubeChannelId: values.youtubeChannelId,
      },
    };

    const res = await apiFetch("/settings", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setFormError(data?.error ?? "Could not save site settings");
      return;
    }

    await fetch("/api/revalidate-settings", { method: "POST" }).catch(() => {});
    setSaved(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl space-y-6">
      {formError && (
        <Alert variant="destructive">
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}
      {saved && (
        <Alert>
          <AlertDescription>Site settings saved.</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Identity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <LocalePair label="Name" error={[errors.en?.name, errors.ta?.name]}>
            <Input {...register("en.name")} aria-invalid={!!errors.en?.name} />
            <Input {...register("ta.name")} aria-invalid={!!errors.ta?.name} />
          </LocalePair>
          <LocalePair
            label="Short name"
            error={[errors.en?.shortName, errors.ta?.shortName]}
          >
            <Input
              {...register("en.shortName")}
              aria-invalid={!!errors.en?.shortName}
            />
            <Input
              {...register("ta.shortName")}
              aria-invalid={!!errors.ta?.shortName}
            />
          </LocalePair>
          <LocalePair
            label="Tagline"
            error={[errors.en?.tagline, errors.ta?.tagline]}
          >
            <Input
              {...register("en.tagline")}
              aria-invalid={!!errors.en?.tagline}
            />
            <Input
              {...register("ta.tagline")}
              aria-invalid={!!errors.ta?.tagline}
            />
          </LocalePair>
          <LocalePair
            label="Action tagline"
            error={[errors.en?.actionTagline, errors.ta?.actionTagline]}
          >
            <Input
              {...register("en.actionTagline")}
              aria-invalid={!!errors.en?.actionTagline}
            />
            <Input
              {...register("ta.actionTagline")}
              aria-invalid={!!errors.ta?.actionTagline}
            />
          </LocalePair>
          <LocalePair
            label="Hero tagline"
            error={[errors.en?.heroTagline, errors.ta?.heroTagline]}
          >
            <Input
              {...register("en.heroTagline")}
              aria-invalid={!!errors.en?.heroTagline}
            />
            <Input
              {...register("ta.heroTagline")}
              aria-invalid={!!errors.ta?.heroTagline}
            />
          </LocalePair>
          <LocalePair
            label="Description"
            error={[errors.en?.description, errors.ta?.description]}
          >
            <Textarea
              rows={3}
              {...register("en.description")}
              aria-invalid={!!errors.en?.description}
            />
            <Textarea
              rows={3}
              {...register("ta.description")}
              aria-invalid={!!errors.ta?.description}
            />
          </LocalePair>
          <LocalePair
            label="Featured verse text"
            error={[errors.en?.verseText, errors.ta?.verseText]}
          >
            <Textarea
              rows={3}
              {...register("en.verseText")}
              aria-invalid={!!errors.en?.verseText}
            />
            <Textarea
              rows={3}
              {...register("ta.verseText")}
              aria-invalid={!!errors.ta?.verseText}
            />
          </LocalePair>
          <LocalePair
            label="Verse reference"
            error={[errors.en?.verseReference, errors.ta?.verseReference]}
          >
            <Input
              {...register("en.verseReference")}
              aria-invalid={!!errors.en?.verseReference}
            />
            <Input
              {...register("ta.verseReference")}
              aria-invalid={!!errors.ta?.verseReference}
            />
          </LocalePair>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Founder</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <LocalePair
            label="Name"
            error={[errors.en?.founderName, errors.ta?.founderName]}
          >
            <Input
              {...register("en.founderName")}
              aria-invalid={!!errors.en?.founderName}
            />
            <Input
              {...register("ta.founderName")}
              aria-invalid={!!errors.ta?.founderName}
            />
          </LocalePair>
          <LocalePair
            label="Title"
            error={[errors.en?.founderTitle, errors.ta?.founderTitle]}
          >
            <Input
              {...register("en.founderTitle")}
              aria-invalid={!!errors.en?.founderTitle}
            />
            <Input
              {...register("ta.founderTitle")}
              aria-invalid={!!errors.ta?.founderTitle}
            />
          </LocalePair>
          <LocalePair
            label="Summary"
            error={[errors.en?.founderSummary, errors.ta?.founderSummary]}
          >
            <Textarea
              rows={4}
              {...register("en.founderSummary")}
              aria-invalid={!!errors.en?.founderSummary}
            />
            <Textarea
              rows={4}
              {...register("ta.founderSummary")}
              aria-invalid={!!errors.ta?.founderSummary}
            />
          </LocalePair>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <LocalePair
            label="Address label"
            error={[errors.en?.addressLabel, errors.ta?.addressLabel]}
          >
            <Input
              {...register("en.addressLabel")}
              aria-invalid={!!errors.en?.addressLabel}
            />
            <Input
              {...register("ta.addressLabel")}
              aria-invalid={!!errors.ta?.addressLabel}
            />
          </LocalePair>
          <Field
            label="Address"
            error={errors.addressLinesText?.message}
            hint="One line per address line"
          >
            <Textarea rows={4} {...register("addressLinesText")} />
          </Field>
          <LocalePair
            label="Secondary address label"
            error={[
              errors.en?.secondaryAddressLabel,
              errors.ta?.secondaryAddressLabel,
            ]}
          >
            <Input
              {...register("en.secondaryAddressLabel")}
              aria-invalid={!!errors.en?.secondaryAddressLabel}
            />
            <Input
              {...register("ta.secondaryAddressLabel")}
              aria-invalid={!!errors.ta?.secondaryAddressLabel}
            />
          </LocalePair>
          <Field
            label="Secondary address"
            error={errors.secondaryAddressLinesText?.message}
            hint="One line per address line"
          >
            <Textarea rows={3} {...register("secondaryAddressLinesText")} />
          </Field>
          <Field
            label="Phone numbers"
            error={errors.phonesText?.message}
            hint="One number per line"
          >
            <Textarea rows={2} {...register("phonesText")} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <Input
              type="email"
              {...register("email")}
              aria-invalid={!!errors.email}
            />
          </Field>
          <Field
            label="WhatsApp number"
            error={errors.whatsapp?.message}
            hint="Digits only, with country code, e.g. 919840496771"
          >
            <Input {...register("whatsapp")} aria-invalid={!!errors.whatsapp} />
          </Field>
          <Field
            label="Social links"
            error={errors.socialText?.message}
            hint="One per line, as: Label | https://..."
          >
            <Textarea rows={3} {...register("socialText")} />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bank transfer details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-muted-foreground text-sm">
            Shown on the Contact page only when at least one field below is
            filled in.
          </p>
          <Field label="Account name" error={errors.accountName?.message}>
            <Input {...register("accountName")} />
          </Field>
          <Field label="Account number" error={errors.accountNumber?.message}>
            <Input {...register("accountNumber")} />
          </Field>
          <Field label="Bank name" error={errors.bankName?.message}>
            <Input {...register("bankName")} />
          </Field>
          <Field label="Branch" error={errors.branch?.message}>
            <Input {...register("branch")} />
          </Field>
          <Field label="IFSC code" error={errors.ifsc?.message}>
            <Input {...register("ifsc")} />
          </Field>
          <Field label="UPI ID" error={errors.upiId?.message}>
            <Input {...register("upiId")} />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Automatic social media feed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Field
            label="YouTube channel ID"
            error={errors.youtubeChannelId?.message}
            hint='Starts with "UC" — found on your channel under Settings → Advanced (not the @handle shown in the URL). Leave blank to hide YouTube from the feed.'
          >
            <Input
              {...register("youtubeChannelId")}
              placeholder="UCxxxxxxxxxxxxxxxxxxxxxx"
            />
          </Field>
          <p className="text-muted-foreground text-sm">
            Instagram and Facebook posts need a Meta developer app access token,
            which can&apos;t be entered here for security reasons — ask a
            developer to set <code>INSTAGRAM_ACCESS_TOKEN</code> /{" "}
            <code>FACEBOOK_PAGE_ACCESS_TOKEN</code> and related variables on the
            server instead. The feed shows whichever platforms are configured
            and simply omits the rest.
          </p>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}

function LocalePair({
  label,
  error,
  children,
}: {
  label: string;
  error: ({ message?: string } | undefined)[];
  children: [React.ReactNode, React.ReactNode];
}) {
  const [enError, taError] = error;
  const [enField, taField] = children;
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-muted-foreground text-xs">English</p>
          {enField}
          {enError?.message && (
            <p className="text-destructive text-sm">{enError.message}</p>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-muted-foreground text-xs">தமிழ்</p>
          {taField}
          {taError?.message && (
            <p className="text-destructive text-sm">{taError.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {hint && !error && (
        <p className="text-muted-foreground text-xs">{hint}</p>
      )}
      {error && <p className="text-destructive text-sm">{error}</p>}
    </div>
  );
}
