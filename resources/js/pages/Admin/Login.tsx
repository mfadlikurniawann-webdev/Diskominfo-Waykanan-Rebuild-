import { Form, Link, usePage } from '@inertiajs/react';
import Field, { Checkbox, SubmitButton } from '@/components/Field';
import Toast from '@/components/Toast';
import { typed } from '@/lib/form';

export default function Login() {
    const { site } = usePage().props;

    return (
        <div className="flex min-h-screen flex-col bg-paper">
            <div className="tapis-band h-3" aria-hidden="true" />
            <main className="flex flex-1 items-start justify-center px-4 py-16 md:items-center">
                <div className="w-full max-w-sm">
                    <p className="kicker">Panel admin</p>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight">{site.short_name}</h1>
                    <p className="mt-1 text-muted">Masuk untuk mengelola isi situs.</p>

                    <Form
                        action="/admin/masuk"
                        method="post"
                        transform={typed({ booleans: ['remember'] })}
                        resetOnError={['password']}
                        className="mt-8 space-y-5 border-t-4 border-ink bg-surface p-6"
                    >
                        {({ processing }) => (
                            <>
                                <Field name="email" label="Email">
                                    <input
                                        type="email"
                                        autoComplete="username"
                                        autoFocus
                                        required
                                        className="field-input"
                                    />
                                </Field>
                                <Field name="password" label="Kata sandi">
                                    <input
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        className="field-input"
                                    />
                                </Field>
                                <Checkbox name="remember" label="Ingat saya di perangkat ini" />
                                <SubmitButton processing={processing}>Masuk</SubmitButton>
                            </>
                        )}
                    </Form>

                    <p className="mt-6 text-sm text-muted">
                        Bukan petugas?{' '}
                        <Link href="/" className="link">
                            Kembali ke situs
                        </Link>
                    </p>
                </div>
            </main>
            <Toast />
        </div>
    );
}
