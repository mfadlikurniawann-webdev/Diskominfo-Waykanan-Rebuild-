import { useState } from 'react';
import Icon from './Icon';

// The player only loads after a click: no YouTube cookies or 1 MB of script until the visitor asks for it.
export default function YouTubeLite({ id, title }: { id: string; title: string }) {
    const [playing, setPlaying] = useState(false);

    if (playing) {
        return (
            <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full border-0 bg-black"
            />
        );
    }

    return (
        <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative block aspect-video w-full overflow-hidden bg-ink"
            aria-label={`Putar video: ${title}`}
        >
            <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="size-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full bg-ink/85 text-white ring-2 ring-white/80">
                    <Icon name="play" className="ml-1 size-6" />
                </span>
            </span>
        </button>
    );
}
