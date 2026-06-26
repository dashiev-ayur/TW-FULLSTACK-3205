import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useCreateJobMutation } from "@/entities/job";
import { Button } from "@/shared/ui";
import {
  addJobFormSchema,
  parseUrls,
  type AddJobFormValues,
} from "../model/schema";

interface AddJobFormProps {
  onSuccess?: (jobId: string) => void
}

export function AddJobForm({ onSuccess }: AddJobFormProps) {
  const createJobMutation = useCreateJobMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddJobFormValues>({
    resolver: zodResolver(addJobFormSchema),
    defaultValues: {
      urlsText: "",
    },
  });

  const onSubmit = (data: AddJobFormValues) => {
    const urls = parseUrls(data.urlsText)
    createJobMutation.mutate(urls, {
      onSuccess: (data) => {
        reset()
        onSuccess?.(data.id)
      },
    })
  }

  const isPending = isSubmitting || createJobMutation.isPending;

  return (
    <form className="" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-2 ">
        <label
          htmlFor="urlsText"
          className="block text-sm font-medium text-slate-700"
        >
          Список URL для проверки
        </label>
        <textarea
          id="urlsText"
          rows={6}
          placeholder={"https://example.com\nhttps://google.com"}
          className="w-full border border-gray-300 rounded-md p-2"
          {...register("urlsText")}
        />
        {errors.urlsText?.message && (
          <p className="text-sm text-red-600">{errors.urlsText.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isPending} className="mt-2">
        {isPending ? "Запуск..." : "Запустить проверку"}
      </Button>
    </form>
  );
}
