/*
 * The stepped rounded squares of the Way Kanan logo, used as decoration. The big blue and cyan
 * blocks step diagonally like the logo's two halves; red and gold stay small, as in the mark.
 * `mono` paints every block in the current text color, for use on coloured panels.
 */
export default function Blocks({ className = '', mono = false }: { className?: string; mono?: boolean }) {
    const fill = (color: string) => (mono ? 'currentColor' : `var(--color-${color})`);

    return (
        <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
            <rect x="0" y="0" width="22" height="22" rx="4" fill={fill('red')} />
            <rect x="0" y="26" width="34" height="34" rx="10" fill={fill('brand')} />
            <rect x="26" y="52" width="34" height="34" rx="10" fill={fill('brand')} />
            <rect x="60" y="0" width="34" height="34" rx="10" fill={fill('cyan')} />
            <rect x="86" y="26" width="34" height="34" rx="10" fill={fill('cyan')} />
            <rect x="98" y="98" width="22" height="22" rx="4" fill={fill('gold')} />
        </svg>
    );
}
