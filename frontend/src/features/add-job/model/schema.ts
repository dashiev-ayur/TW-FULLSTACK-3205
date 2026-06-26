import { z } from 'zod'

export function parseUrls(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

function isValidUrl(value: string): boolean {
  return z.string().url().safeParse(value).success
}

export const addJobFormSchema = z.object({
  urlsText: z
    .string()
    .trim()
    .min(1, 'Введите хотя бы один URL')
    .refine((text) => parseUrls(text).length > 0, 'Введите хотя бы один URL')
    .refine(
      (text) => parseUrls(text).every(isValidUrl),
      'Каждая строка должна быть валидным URL',
    ),
})

export type AddJobFormValues = z.infer<typeof addJobFormSchema>
