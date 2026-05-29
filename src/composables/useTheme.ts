export function useTheme() {
    function toggleTheme() {
        const currentTheme = document.documentElement.dataset.theme;
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.dataset.theme = newTheme
        localStorage.setItem('theme', newTheme)
    }

    return { toggleTheme }
}