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
import type { AdminNewsItem } from "@/lib/admin-types";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(slugPattern, "Use lowercase letters, numbers and hyphens only"),
  date: z.string().min(1, "Date is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  body: z.string().min(1, "Body is required"),
  imagesText: z.string(),
  published: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

function toDefaultValues(news?: AdminNewsItem): FormValues {
  return {
    title: news?.title ?? "",
    slug: news?.slug ?? "",
    date: news ? news.date.slice(0, 10) : "",
    excerpt: news?.excerpt ?? "",
    body: news?.body ?? "",
    imagesText: news?.images.join("\n") ?? "",
    published: news?.published ?? false,
  };
}

export function NewsForm({ news }: { news?: AdminNewsItem }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: toDefaultValues(news),
  });

  async function onSubmit(values: FormValues) {
    setFormError(null);

    const payload = {
      title: values.title,
      slug: values.slug,
      date: values.date,
      excerpt: values.excerpt,
      body: values.body,
      images: values.imagesText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      published: values.published,
    };

    const res = await apiFetch(
      news ? `/news/admin/${news._id}` : "/news/admin",
      {
        method: news ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setFormError(data?.error ?? "Could not save the news item");
      return;
    }

    router.push("/admin/news");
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
        hint="Used in the news item's URL, e.g. vbs-2023"
      >
        <Input {...register("slug")} aria-invalid={!!errors.slug} />
      </Field>

      <Field label="Date" error={errors.date?.message}>
        <Input type="date" {...register("date")} aria-invalid={!!errors.date} />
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

      <Field
        label="Image URLs"
        error={errors.imagesText?.message}
        hint="One URL per line"
      >
        <Textarea rows={4} {...register("imagesText")} />
      </Field>

      <Controller
        name="published"
        control={control}
        render={({ field }) => (
          <Label className="border-navy-900/10 flex max-w-xs items-center justify-between rounded-lg border px-3 py-2">
            Published
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          </Label>
        )}
      />

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving…"
            : news
              ? "Save changes"
              : "Create news item"}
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
