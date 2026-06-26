export const jobKeys = {
  all: ['jobs'] as const,
  list: () => [...jobKeys.all, 'list'] as const,
  active: (id: string) => [...jobKeys.all, 'active', id] as const,
  detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
}
