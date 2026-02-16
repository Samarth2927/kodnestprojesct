type PlaceholderPageProps = { title: string }

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="font-serif text-4xl font-normal tracking-tight text-gray-900 md:text-5xl">
        {title}
      </h1>
      <p className="mt-6 font-sans text-base text-kodnest-muted">
        This section will be built in the next step.
      </p>
    </main>
  )
}
