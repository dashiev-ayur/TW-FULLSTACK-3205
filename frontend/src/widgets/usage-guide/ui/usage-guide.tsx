export type UsageGuideVariant = 'job-list' | 'job-detail'

const usageGuideContent: Record<
  UsageGuideVariant,
  { title: string; items: string[] }
> = {
  'job-list': {
    title: 'Как пользоваться',
    items: [
      'Введите URL или несколько в поле выше — по одному на строку.',
      'Нажмите «Запустить проверку», чтобы создать задание.',
      'После запуска задания, оно появится в списке и станет активным.',
      'Кнопкой «Отменить» можно отменить задание.',

      'Можно сменить активное задание с помощью чекбокса.',
      'Дважды кликните по строке, чтобы открыть детальный просмотр.',
      'Строка активного задания обновляется автоматически.',
    ],
  },
  'job-detail': {
    title: 'Как пользоваться',
    items: [
      'Здесь показан прогресс проверки каждого URL из задания.',
      'Статус, HTTP-код и текст ошибки обновляются автоматически.',
      'Вернитесь на главную через хлебные крошки «Главная».',
      'Чтобы запустить новое задание, заполните форму вверху страницы.',
    ],
  },
}

type UsageGuideProps = {
  variant: UsageGuideVariant
}

export function UsageGuide({ variant }: UsageGuideProps) {
  const { title, items } = usageGuideContent[variant]

  return (
    <section className="rounded-md border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-medium text-slate-800">PS. {title}</h3>
      <ol className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </section>
  )
}
