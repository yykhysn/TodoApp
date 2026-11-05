function getUserAccessToken() {
    const cookies = "; " + document.cookie;
    const cookies_part = cookies.split('; user_access_token=');
    if (cookies_part.length === 2){
        return cookies_part.pop().split(';').shift();
    }
    window.location.href = '/user/redirectToLogin.html'
}



function encodePlainHtml(str){
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}