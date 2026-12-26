"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiFetch } from "@/lib/api";
import type { AdminBanner } from "@/lib/admin-types";

const formSchema = z.object({
  image: z.string().url("Must be a full image URL"),
  eyebrow: z.string(),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string(),
  order: z.string().regex(/^-?\d+$/, "Must be a whole number"),
  active: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

function toDefaultValues(banner?: AdminBanner): FormValues {
  return {
    image: banner?.image ?? "",
    eyebrow: banner?.eyebrow ?? "",
    title: banner?.title ?? "",
    subtitle: banner?.subtitle ?? "",
    order: String(banner?.order ?? 0),
    active: banner?.active ?? true,
  };
}

export function BannerForm({ banner }: { banner?: AdminBanner }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: toDefaultValues(banner),
  });

  async function onSubmit(values: FormValues) {
    setFormError(null);

    const payload = {
      image: values.image,
      eyebrow: values.eyebrow || undefined,
      title: values.title,
      subtitle: values.subtitle || undefined,
      order: Number(values.order),
      active: values.active,
    };

    const res = await apiFetch(
      banner ? `/banners/admin/${banner._id}` : "/banners/admin",
      {
        method: banner ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setFormError(data?.error ?? "Could not save the banner");
      return;
    }

    await fetch("/api/revalidate-banners", { method: "POST" }).catch(() => {});
    router.push("/admin/banners");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-5">
      {formError && (
        <Alert variant="destructive">
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <p className="text-muted-foreground text-sm">
        Every slide shows the same two buttons — Donate Now and See our work —
        so they look consistent across the slider.
      </p>

      <Field
        label="Image URL"
        error={errors.image?.message}
        hint="A full-bleed background photo for this slide"
      >
        <Input {...register("image")} aria-invalid={!!errors.image} />
      </Field>

      <Field
        label="Eyebrow"
        error={errors.eyebrow?.message}
        hint="Small label above the title (optional)"
      >
        <Input {...register("eyebrow")} />
      </Field>

      <Field label="Title" error={errors.title?.message}>
        <Input {...register("title")} aria-invalid={!!errors.title} />
      </Field>

      <Field label="Subtitle" error={errors.subtitle?.message} hint="Optional">
        <Textarea rows={3} {...register("subtitle")} />
      </Field>

      <Field
        label="Order"
        error={errors.order?.message}
        hint="Lower numbers show first"
      >
        <Input type="number" {...register("order")} className="max-w-32" />
      </Field>

      <Controller
        name="active"
        control={control}
        render={({ field }) => (
          <Label className="border-navy-900/10 flex max-w-xs items-center justify-between rounded-lg border px-3 py-2">
            Active (shown on the home page)
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          </Label>
        )}
      />

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : banner ? "Save changes" : "Create banner"}
        </Button>
      </div>
    </form>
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
