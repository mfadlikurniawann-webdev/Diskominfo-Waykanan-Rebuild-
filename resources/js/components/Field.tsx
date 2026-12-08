import { useFormContext } from '@inertiajs/react';
import {
    cloneElement,
    isValidElement,
    useEffect,
    useId,
    useRef,
    useState,
    type ReactElement,
    type ReactNode,
} from 'react';

type ControlProps = { id?: string; name?: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string };

export default function Field({
    name,
    label,
    hint,
    optional,
    children,
}: {
    name: string;
    label: string;
    hint?: ReactNode;
    optional?: boolean;
    children: ReactElement<ControlProps>;
}) {
    const id = useId();
    const form = useFormContext();
    const error = (form?.errors as Record<string, string> | undefined)?.[name];
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;

    const control = isValidElement(children)
        ? cloneElement(children, {
              id,
              name,
              'aria-invalid': error ? true : undefined,
              'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
          })
        : children;

    return (
        <div className={error ? 'border-l-4 border-danger pl-4' : undefined}>
            <label htmlFor={id} className="block font-semibold">
                {label}
                {optional && <span className="font-normal text-muted"> (opsional)</span>}
            </label>
            {hint && (
                <div id={hintId} className="mt-1 text-sm text-muted">
                    {hint}
                </div>
            )}
            {error && (
                <p id={errorId} className="mt-1 text-sm font-semibold text-danger">
                    {error}
                </p>
            )}
            <div className="mt-2">{control}</div>
        </div>
    );
}

export function ErrorSummary() {
    const form = useFormContext();
    const ref = useRef<HTMLDivElement>(null);
    const [order, setOrder] = useState<string[]>([]);
    const errors = Object.entries((form?.errors ?? {}) as Record<string, string>);
    const key = errors.map(([field]) => field).join();

    // Errors arrive keyed alphabetically; list them in the order the fields appear on the page.
    useEffect(() => {
        if (!key || !ref.current) return;
        const element = ref.current.closest('form');
        setOrder(element ? Array.from(element.elements, (control) => (control as HTMLInputElement).name) : []);
        ref.current.focus();
    }, [key]);

    if (errors.length === 0) return null;

    const position = (field: string) => {
        const index = order.indexOf(field);
        return index === -1 ? Number.MAX_SAFE_INTEGER : index;
    };
    const sorted = [...errors].sort(([a], [b]) => position(a) - position(b));

    const focusField = (field: string) => {
        const control = ref.current?.closest('form')?.querySelector<HTMLElement>(`[name="${field}"]`);
        control?.focus();
        control?.scrollIntoView({ block: 'center' });
    };

    return (
        <div
            ref={ref}
            tabIndex={-1}
            role="alert"
            className="rounded-xl border-2 border-danger bg-surface p-5 shadow-soft"
        >
            <p className="text-lg font-bold">Ada {errors.length} isian yang perlu diperbaiki</p>
            <ul className="mt-2 space-y-1 text-sm">
                {sorted.map(([field, message]) => (
                    <li key={field}>
                        <button
                            type="button"
                            onClick={() => focusField(field)}
                            className="text-left font-semibold text-danger underline underline-offset-2"
                        >
                            {message}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function SubmitButton({ children, processing }: { children: ReactNode; processing: boolean }) {
    return (
        <button type="submit" className="btn btn-primary" disabled={processing}>
            {processing ? 'Mengirim…' : children}
        </button>
    );
}

export function ChoiceField({
    name,
    legend,
    hint,
    options,
    defaultValue,
    inline = false,
}: {
    name: string;
    legend: string;
    hint?: ReactNode;
    options: { value: string; label: string; note?: string }[];
    defaultValue?: string;
    inline?: boolean;
}) {
    const id = useId();
    const form = useFormContext();
    const error = (form?.errors as Record<string, string> | undefined)?.[name];

    return (
        <fieldset
            className={error ? 'border-l-4 border-danger pl-4' : undefined}
            aria-describedby={
                [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined
            }
        >
            <legend className="font-semibold">{legend}</legend>
            {hint && (
                <div id={`${id}-hint`} className="mt-1 text-sm text-muted">
                    {hint}
                </div>
            )}
            {error && (
                <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-danger">
                    {error}
                </p>
            )}
            <div className={`mt-2 ${inline ? 'flex flex-wrap gap-x-6 gap-y-2' : 'space-y-2'}`}>
                {options.map((option) => (
                    <label key={option.value} className="flex cursor-pointer items-start gap-3">
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            defaultChecked={defaultValue === option.value}
                            className="mt-1 size-5 shrink-0 accent-brand"
                        />
                        <span>
                            <span className="block">{option.label}</span>
                            {option.note && <span className="block text-sm text-muted">{option.note}</span>}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export function Checkbox({
    name,
    label,
    hint,
    defaultChecked,
}: {
    name: string;
    label: ReactNode;
    hint?: ReactNode;
    defaultChecked?: boolean;
}) {
    const id = useId();
    const form = useFormContext();
    const error = (form?.errors as Record<string, string> | undefined)?.[name];

    return (
        <div className={error ? 'border-l-4 border-danger pl-4' : undefined}>
            {error && (
                <p id={`${id}-error`} className="mb-2 text-sm font-semibold text-danger">
                    {error}
                </p>
            )}
            <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
                <input
                    id={id}
                    type="checkbox"
                    name={name}
                    value="1"
                    defaultChecked={defaultChecked}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className="mt-0.5 size-5 shrink-0 accent-brand"
                />
                <span>
                    <span className="block">{label}</span>
                    {hint && <span className="block text-sm text-muted">{hint}</span>}
                </span>
            </label>
        </div>
    );
}
