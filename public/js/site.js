document.addEventListener('DOMContentLoaded', () => {
    // Filter featured hotels by country
    const filters = document.querySelectorAll('[data-country-filter]');
    const hotels = document.querySelectorAll('[data-country]');
    const emptyMessage = document.querySelector('[data-country-empty]');

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            const selected = filter.dataset.countryFilter;
            let visible = 0;

            filters.forEach((item) => {
                item.classList.toggle('active', item === filter);
                item.setAttribute('aria-pressed', item === filter);
            });

            hotels.forEach((hotel) => {
                const matches = selected === 'all' || hotel.dataset.country === selected;
                hotel.classList.toggle('d-none', !matches);
                visible += matches ? 1 : 0;
            });

            emptyMessage.classList.toggle('d-none', visible > 0);
        });
    });

    // Save a hotel
    document.querySelectorAll('[data-wish]').forEach((button) => {
        button.addEventListener('click', () => {
            const saved = button.getAttribute('aria-pressed') !== 'true';
            const icon = button.querySelector('i');

            button.setAttribute('aria-pressed', saved);
            icon.classList.toggle('bi-heart', !saved);
            icon.classList.toggle('bi-heart-fill', saved);
        });
    });

    // Search type tabs
    const searchTabs = document.querySelectorAll('[data-search-tab]');

    searchTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            searchTabs.forEach((item) => {
                item.classList.toggle('active', item === tab);
                item.setAttribute('aria-pressed', item === tab);
            });
        });
    });

    // Keep check out on or after check in
    const checkIn = document.getElementById('searchCheckIn');
    const checkOut = document.getElementById('searchCheckOut');

    checkIn.addEventListener('change', () => {
        checkOut.min = checkIn.value;

        if (checkOut.value < checkIn.value) {
            checkOut.value = checkIn.value;
        }
    });

    // These forms have no backend yet
    document.querySelectorAll('[data-demo-form]').forEach((form) => {
        form.addEventListener('submit', (event) => event.preventDefault());
    });
});
