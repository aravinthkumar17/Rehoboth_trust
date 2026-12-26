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
import type { AdminStory } from "@/lib/admin-types";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(slugPattern, "Use lowercase letters, numbers and hyphens only"),
  excerpt: z.string().min(1, "Excerpt is required"),
  body: z.string().min(1, "Body is required"),
  imagesText: z.string(),
  location: z.string(),
  consentObtained: z.boolean(),
  featured: z.boolean(),
  published: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

function toDefaultValues(story?: AdminStory): FormValues {
  return {
    title: story?.title ?? "",
    slug: story?.slug ?? "",
    excerpt: story?.excerpt ?? "",
    body: story?.body ?? "",
    imagesText: story?.images.join("\n") ?? "",
    location: story?.location ?? "",
    consentObtained: story?.consentObtained ?? false,
    featured: story?.featured ?? false,
    published: story?.published ?? false,
  };
}

export function StoryForm({ story }: { story?: AdminStory }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: toDefaultValues(story),
  });

  async function onSubmit(values: FormValues) {
    setFormError(null);

    const payload = {
      title: values.title,
      slug: values.slug,
      excerpt: values.excerpt,
      body: values.body,
      images: values.imagesText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      location: values.location || undefined,
      consentObtained: values.consentObtained,
      featured: values.featured,
      published: values.published,
    };

    const res = await apiFetch(
      story ? `/stories/admin/${story._id}` : "/stories/admin",
      {
        method: story ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setFormError(data?.error ?? "Could not save the story");
      return;
    }

    await fetch("/api/revalidate-stories", { method: "POST" }).catch(() => {});
    router.push("/admin/stories");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-5">
      {formError && (
        <Alert variant="destructive">
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <Field label="Title" error={errors.title?.message}>
        <Input {...register("title")} aria-invalid={!!errors.title} />
      </Field>

      <Field
        label="Slug"
        error={errors.slug?.message}
        hint="Used in the story's URL, e.g. pulicat-fishing-family"
      >
        <Input {...register("slug")} aria-invalid={!!errors.slug} />
      </Field>

      <Field label="Excerpt" error={errors.excerpt?.message}>
        <Textarea
          rows={2}
          {...register("excerpt")}
          aria-invalid={!!errors.excerpt}
        />
      </Field>

      <Field label="Body" error={errors.body?.message}>
        <Textarea rows={8} {...register("body")} aria-invalid={!!errors.body} />
      </Field>

      <Field label="Location" error={errors.location?.message}>
        <Input {...register("location")} placeholder="e.g. Pulicat" />
      </Field>

      <Field
        label="Image URLs"
        error={errors.imagesText?.message}
        hint="One URL per line"
      >
        <Textarea rows={4} {...register("imagesText")} />
      </Field>

      <div className="grid gap-3 sm:grid-cols-3">
        <Controller
          name="consentObtained"
          control={control}
          render={({ field }) => (
            <ToggleField
              label="Consent obtained"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <Controller
          name="featured"
          control={control}
          render={({ field }) => (
            <ToggleField
              label="Featured"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <Controller
          name="published"
          control={control}
          render={({ field }) => (
            <ToggleField
              label="Published"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : story ? "Save changes" : "Create story"}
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

function ToggleField({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
}) {
  return (
    <Label className="border-navy-900/10 flex items-center justify-between rounded-lg border px-3 py-2">
      {label}
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </Label>
  );
}
