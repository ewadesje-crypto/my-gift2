const paths = document.querySelectorAll('path');
paths.forEach(path => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
});

async function animate() {
    for (let path of paths) {
        path.style.transition = "stroke-dashoffset 2s linear";
        path.style.strokeDashoffset = "0";
        await new Promise(r => setTimeout(r, 50));
    }
    setTimeout(() => {
        document.getElementById('svg-wrapper').style.opacity = "0";
        setTimeout(showText, 1000);
    }, 1000);
}

function showText() {
    const text = "أفضل يوم في حياتي هو اليوم الذي تعرفت فيه على فتاة، جمالها يفوق الوصف، ولها عينان تجعلاني أسهر طوال الليل أفكر بهما. ولها خدود أنسى كل شيء عندما أراهما. أنتِ لستِ شيئاً في حياتي... أنتِ كل حياتي. ❤️";
    const container = document.getElementById('text-container');
    container.style.opacity = "1";
    let i = 0;
    function type() {
        if (i < text.length) {
            container.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}
window.onload = animate;
