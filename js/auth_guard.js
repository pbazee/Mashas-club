(function () {
    const session = localStorage.getItem('masha_session');
    const path = window.location.pathname;
    const page = path.split("/").pop();

    if (!session) {
        if (page === 'admin.html' || page === 'dashboard.html') {
            window.location.href = 'login.html?msg=Please log in to continue';
        }
    } else {
        const auth = JSON.parse(session);
        if (page === 'admin.html' && auth.role !== 'admin') {
            window.location.href = 'dashboard.html';
        }
    }
})();
