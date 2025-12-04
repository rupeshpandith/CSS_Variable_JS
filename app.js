document.addEventListener('DOMContentLoaded', () => {
    const ranges = document.querySelectorAll('.controls input[type="range"]');
    const color = document.querySelector('.controls input[type="color"][name="base"]');

    function handleUpdate() {
        const suffix = this.dataset.sizing || '';
        document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
    }

    ranges.forEach(input => {
        input.addEventListener('input', handleUpdate);
        input.addEventListener('change', handleUpdate);
        handleUpdate.call(input);
    });

    if (color) {
        color.addEventListener('input', handleUpdate);
        color.addEventListener('change', handleUpdate);
        handleUpdate.call(color);
    }
});