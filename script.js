function showTab(tabId) {
    // 1. Hide all tab content sections
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });

    // 2. Remove active state from all nav buttons
    const buttons = document.querySelectorAll('nav button');
    buttons.forEach(button => {
        button.classList.remove('active-btn');
    });

    // 3. Show the selected tab section
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        activeTab.classList.add('active');
    }

    // 4. Highlight the button that was clicked
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('active-btn');
    }
}