{{--
    Page loader: the Prestiva logo for 5 seconds, once per browser session.
    The timing lives in public/js/prestiva.js (LOADER_MS) and tailwind.prestiva.config.js (loadbar).
--}}
<div id="page-loader" class="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-bg text-brand transition-opacity duration-300" role="status" aria-live="polite">
    <x-logo-mark class="h-24 w-auto sm:h-28" />
    <x-logo-word class="h-6 w-auto text-ink sm:h-7" />
    <div class="h-1 w-48 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div class="h-full origin-left animate-loadbar rounded-full bg-brand"></div>
    </div>
    <span class="sr-only">Loading Prestiva</span>
</div>
<noscript><style>#page-loader { display: none; }</style></noscript>
