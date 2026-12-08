import type { FormDataConvertible } from '@inertiajs/core';

type Data = Record<string, FormDataConvertible>;

// The <Form> component reads values straight from the DOM, so every value arrives as a string.
// This turns them back into what the Go structs expect and drops file inputs left empty.
export function typed({ numbers = [], booleans = [] }: { numbers?: string[]; booleans?: string[] } = {}) {
    return (data: Data): Data => {
        const out: Data = {};
        for (const [key, value] of Object.entries(data)) {
            if (typeof File !== 'undefined' && value instanceof File && value.size === 0 && value.name === '') continue;
            out[key] = value;
        }
        for (const key of booleans) {
            out[key] = out[key] === '1' || out[key] === 'on' || out[key] === true;
        }
        for (const key of numbers) {
            const value = out[key];
            out[key] = value === '' || value === undefined || value === null ? null : Number(value);
        }
        return out;
    };
}
