window.onload = function() {
    alert("★환영합니다!★");
    alert("이 사이트는 가끔 고장난 척을 하지만 기분 탓입니다.");
};

const runawayBtn = document.getElementById('runaway-btn');
let escapeCount = 0; 

// 검색 버튼 도망치기 (3번 제한)
runawayBtn.addEventListener('mouseover', function() {
    if (escapeCount < 3) {
        const randomX = Math.floor(Math.random() * (window.innerWidth - 100));
        const randomY = Math.floor(Math.random() * (window.innerHeight - 50));
        
        this.style.position = 'fixed';
        this.style.left = randomX + 'px';
        this.style.top = randomY + 'px';
        
        escapeCount++; 
    } else {
        this.style.cursor = 'pointer';
        this.style.backgroundColor = 'lime'; 
        this.innerText = '날 잡아봐라(항복)';
    }
});

// 검색 버튼 클릭 시 (고장난 척 밀당)
runawayBtn.addEventListener('click', function() {
    const searchWord = document.getElementById('search-input').value;
    
    if (searchWord.trim() === "" || searchWord === "검색어 입력하든가 말든가") {
        alert("검색어를 제대로 입력하고 누르세요!");
        return;
    }

    // 1단계: 가짜 에러 화면 띄우기
    const errorScreen = document.getElementById('fake-error');
    const progressBar = document.getElementById('fake-progress');
    errorScreen.classList.remove('hidden');

    // 2단계: 프로그레스 바가 미친듯이 느리게 올라감 (99%에서 멈춤)
    let progress = 0;
    let loadingInterval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress > 99) {
            progress = 99.9; // 99.9%에서 안 올라가서 킹받게 만듦
        }
        progressBar.value = progress;
    }, 300);

    // 3단계: 4초 뒤에 갑자기 에러가 풀리면서 정상 작동
    setTimeout(() => {
        clearInterval(loadingInterval);
        errorScreen.classList.add('hidden'); // 에러 화면 숨김
        progressBar.value = 0; // 초기화
        
        alert(`검색어: [${searchWord}]\n\n"앗, 서버가 터진 줄 아셨나요?"\n\n다행히(안타깝게도) 아주 정상 작동 중입니다!`);
    }, 4000); // 4초 동안 희망고문
});

// 링크 클릭 시 (고장난 척 밀당)
const trollLinks = document.querySelectorAll('.troll-link');

trollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // 기본 이동 기능 강제 정지 (안 눌리는 척)
        const targetHref = this.getAttribute('href');

        // 연달아 뜨는 킹받는 경고창
        alert("페이지를 찾을 수 없습니다. (Error 404)");
        alert("인터넷 연결이 불안정합니다.");
        alert("브라우저를 종료하시겠습니까?");
        alert("...라고 할 줄 알았죠? 3초 뒤에 이동합니다 ㅋㅋㅋ");

        // 3초 뒤에 진짜로 링크 이동시킴
        setTimeout(() => {
            window.location.href = targetHref;
        }, 3000);
    });
});

// 하단의 가짜 링크 클릭 시 발생하는 대참사 (기존 유지)
// (기존의 onload, runawayBtn 이벤트 코드는 그대로 두시면 됩니다.)

// 폭주 단계를 기억할 변수
let madnessLevel = 0;
let colorInterval;

// 하단의 가짜 링크 클릭 시 발생하는 대참사 (업그레이드 버전)
function triggerMadness() {
    const btn = document.querySelector('.fake-link');

    if (madnessLevel === 0) {
        // --- 1단계 폭주 (기존) ---
        alert("그러게 누르지 말라고 했을 텐데?");
        document.body.style.transition = "transform 2s";
        document.body.style.transform = "rotate(180deg) scale(-1, 1)";
        
        colorInterval = setInterval(() => {
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
            document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        }, 100);

        setInterval(() => { window.scrollTo(0, 0); }, 10);

        // 버튼 텍스트 변경
        btn.innerText = "[☠️최종 폭주: 2단계 (진짜 안됨. 누르지 마시오)☠️]";
        btn.style.color = "red";
        btn.style.backgroundColor = "black";
        
        madnessLevel = 1;

    } else if (madnessLevel === 1) {
        // --- 2단계 폭주 (파멸) ---
        alert("SYSTEM FAILURE_ 경고를 무시한 대가입니다.");
        
        // 1단계의 단순 색상 변경 중지 후 글리치 모드 ON
        clearInterval(colorInterval);
        document.body.classList.add('glitch-mode');

        // 브라운관 스캔라인 오버레이 추가
        const scanlines = document.createElement('div');
        scanlines.className = 'scanlines';
        document.body.appendChild(scanlines);

        // 화면의 모든 텍스트를 무작위로 파괴 (0xDEADBEEF, 특수문자 등)
        const allElements = document.querySelectorAll('h1, h2, h3, p, span, a, button, input');
        setInterval(() => {
            const garbageChars = "▓▒░!@#$%^&*()_+0xDEADBEEF_SYSTEM_FAILURE_ㅗㅠ";
            allElements.forEach(el => {
                if (Math.random() > 0.5 && el.innerText && el.children.length === 0) {
                    let newText = "";
                    for(let i = 0; i < el.innerText.length; i++) {
                        // 30% 확률로 글자를 깨진 문자로 바꿈
                        newText += Math.random() > 0.7 ? garbageChars[Math.floor(Math.random() * garbageChars.length)] : el.innerText[i];
                    }
                    el.innerText = newText;
                }
            });
        }, 150); // 아주 빠른 속도로 텍스트 붕괴

        // 무한 증식하는 빨간색 에러 창 팝업
        setInterval(() => {
            const errorBox = document.createElement('div');
            errorBox.className = 'fatal-error-box';
            
            // 랜덤 위치
            errorBox.style.left = Math.random() * 80 + 'vw';
            errorBox.style.top = Math.random() * 80 + 'vh';

             document.body.style.transition = "transform 2s";
        document.body.style.transform = "rotate(180deg) scale(-1, 1)";
        
        colorInterval = setInterval(() => {
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
            document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        }, 100);

        setInterval(() => { window.scrollTo(0, 0); }, 10);

            
            // 에러 메시지
            errorBox.innerHTML = `
                <span style="font-size:24px;">[X]</span><br>
                <b>CRITICAL FAILURE!</b><br>
                0x7F_UNSTABLE_STATE<br>
                KERNEL PANIC -> _0xDEADBEEF_
            `;
            
            document.body.appendChild(errorBox);
        }, 300); // 0.3초마다 1개씩 복제

        madnessLevel = 2; // 돌아갈 수 없는 강을 건넘
    }
}