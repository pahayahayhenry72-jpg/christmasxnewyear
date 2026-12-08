
(function () {

    // BACKGROUND ANIMATION

    const cv = document.getElementById('c');
    const ctx = cv.getContext('2d');

    let W, H;
    let items = [];

    const cols = [
        '#a855f7',
        '#c084fc',
        '#faf7ff',
        '#faf7ff',
        '#7c3aed',
        '#e9d5ff'
    ];

    function size() {
        W = cv.width = innerWidth;
        H = cv.height = innerHeight;
    }

    size();
    addEventListener('resize', size);

    function make(initial) {
        return {
            x: Math.random() * W,
            y: initial ? Math.random() * H : H + 20,
            s: 6 + Math.random() * 16,
            v: .3 + Math.random() * .9,
            d: Math.random() * 6,
            c: cols[Math.floor(Math.random() * cols.length)],
            heart: Math.random() < .4,
            a: .25 + Math.random() * .6
        };
    }

    for (let i = 0; i < 75; i++) {
        items.push(make(true));
    }

    function heart(x, y, s) {
        ctx.beginPath();
        ctx.moveTo(x, y + s / 4);

        ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s / 4);
        ctx.bezierCurveTo(x - s / 2, y + s / 2, x, y + s * .7, x, y + s);
        ctx.bezierCurveTo(x, y + s * .7, x + s / 2, y + s / 2, x + s / 2, y + s / 4);
        ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s / 4);

        ctx.fill();
    }

    function loop(t) {
        ctx.clearRect(0, 0, W, H);

        for (let i = 0; i < items.length; i++) {

            let p = items[i];

            p.y -= p.v;
            p.x += Math.sin(t / 900 + p.d) * .5;

            if (p.y < -30) {
                items[i] = make(false);
            }

            ctx.globalAlpha = p.a;
            ctx.fillStyle = p.c;
            ctx.shadowColor = p.c;
            ctx.shadowBlur = 12;

            if (p.heart) {
                heart(p.x, p.y, p.s);
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.s / 6, 0, 7);
                ctx.fill();
            }
        }

        ctx.globalAlpha = 1;
        requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);


    // LETTER ANIMATION

    const env = document.getElementById('env');
    const letter = document.getElementById('letter');
    const hint = document.getElementById('hint');
    const intro = document.getElementById('intro');
    const again = document.getElementById('again');

    const paras = letter.querySelectorAll('p');

    function reveal() {

        for (let i = 0; i < paras.length; i++) {
            paras[i].classList.remove('in');
        }

        again.style.display = 'none';

        for (let i = 0; i < paras.length; i++) {

            setTimeout(function () {
                paras[i].classList.add('in');
            }, 900 + i * 1700);

        }

        setTimeout(function () {
            again.style.display = 'inline-block';
        }, 900 + paras.length * 1700);

    }


    // OPEN ENVELOPE

    function openIt() {

        if (env.classList.contains('open')) return;

        env.classList.add('open');
        hint.style.display = 'none';

        setTimeout(function () {
            env.classList.add('gone');
            intro.style.display = 'none';
        }, 900);

        setTimeout(function () {
            letter.classList.add('show');
            reveal();
        }, 1200);

    }

    env.addEventListener('click', openIt);

    env.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openIt();
        }
    });

    again.addEventListener('click', reveal);

})();
