(function() {
    /**
     * Desmos Reverse Contrast Default
     * This script runs in the page context to access window.Calc
     */
    function enableReverseContrast() {
        if (window.Calc) {
            window.Calc.updateSettings({
                invertedColors: true
            });
            console.log('Desmos Reverse Contrast: Enabled');
        } else {
            // If Calc isn't ready yet, wait a bit
            setTimeout(enableReverseContrast, 100);
        }
    }

    // Inject the function into the page
    const script = document.createElement('script');
    script.textContent = `(${enableReverseContrast.toString()})();`;
    (document.head || document.documentElement).appendChild(script);
    script.remove();
})();
