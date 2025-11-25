const buttons = document.querySelectorAll('.tabButton, .tabButtonActive');
const contents = document.querySelectorAll('.tabContent, .tabContentActive');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        buttons.forEach(btn => btn.classList.remove('tabButtonActive'));
        contents.forEach(content => content.classList.remove('tabContentActive'));
        button.classList.add('tabButtonActive');
        const tabId = button.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('tabContentActive');
    });
});