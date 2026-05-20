'use client'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <main className="px-6 py-20">
            <h1 className="text-2xl font-semibold">Có lỗi xảy ra</h1>
            <p className="mt-2 text-zinc-600">{error.message || 'Vui lòng thử lại.'}</p>
            <button className="mt-4 rounded border px-4 py-2" type="button" onClick={reset}>
                Thử lại
            </button>
        </main>
    )
}
