/* ===================================
   로그인 및 관리자 페이지 전환
=================================== */
let playerName = '';

let loginPage = document.getElementById('login-page');
let loadingPage = document.getElementById('loading-page');
let adminPage = document.getElementById('admin-page');
let usernameInput = document.getElementById('username');
let passwordInput = document.getElementById('password');
let loginError = document.getElementById('login-error');

/* 로그인: 비밀번호는 입력 여부만 확인 */
function login() {
    if (usernameInput.value == '') {
        loginError.textContent = '사원ID를 입력해주세요.';
    } else if (passwordInput.value == '') {
        loginError.textContent = '비밀번호를 입력해주세요.';
    } else {
        playerName = usernameInput.value;
        loginError.textContent = '';
        loginPage.style.display = 'none';
        loadingPage.style.display = 'block';
        document.getElementById('loading-welcome').textContent = playerName + '님 환영합니다.';
        startLoading();
    }
}

/* 점을 . .. ... 순서로 반복하다가 약 4초 뒤 이동 */
function startLoading() {
    let message = document.getElementById('loading-message');
    let dots = '.';
    let count = 0;
    message.textContent = '관리자 페이지 접속중' + dots;

    let timer = setInterval(function () {
        count++;
        if (count == 10) {
            clearInterval(timer);
            enterAdmin();
        } else {
            if (dots == '...') {
                dots = '.';
            } else {
                dots += '.';
            }
            message.textContent = '관리자 페이지 접속중' + dots;
        }
    }, 400);
}

/* 관리자 페이지로 이동 */
function enterAdmin() {
    loadingPage.style.display = 'none';
    adminPage.style.display = 'block';
    document.getElementById('welcome-message').textContent = playerName + ' 관리자님, 첫 출근을 환영합니다.';
    document.getElementById('side-name').textContent = playerName;
    document.getElementById('task-message').textContent = playerName + '님, 먼저 직원 데이터베이스를 확인해 주세요.';
    showPage('dashboard');
}

/* 로그아웃 */
function logout() {
    resetEmployees();
    resetAccess();
    resetSecurity();
    resetChat();
    resetReport();
    usernameInput.value = '';
    passwordInput.value = '';
    playerName = '';
    adminPage.style.display = 'none';
    loginPage.style.display = 'block';
}

/* ===================================
   관리자 메뉴 전환
=================================== */
let menuButtons = document.querySelectorAll('.menu-btn');
let contentPages = document.querySelectorAll('.content-page');

function showPage(pageName) {
    for (let i = 0; i < contentPages.length; i++) {
        contentPages[i].style.display = 'none';
    }
    document.getElementById(pageName + '-page').style.display = 'block';

    for (let i = 0; i < menuButtons.length; i++) {
        if (menuButtons[i].getAttribute('data-page') == pageName) {
            menuButtons[i].setAttribute('class', 'menu-btn active');
        } else {
            menuButtons[i].setAttribute('class', 'menu-btn');
        }
    }
}

for (let i = 0; i < menuButtons.length; i++) {
    menuButtons[i].onclick = function () {
        showPage(this.getAttribute('data-page'));
    };
}

/* 사번으로 직원 정보 찾기 */
function getEmployee(employeeId) {
    let result;
    for (let i = 0; i < employees.length; i++) {
        if (employees[i].id == employeeId) {
            result = employees[i];
        }
    }
    return result;
}

/* ===================================
   직원 관리: 검색, 필터, 상세 조회
=================================== */
let employeeSearch = document.getElementById('employee-search-input');
let departmentFilter = document.getElementById('department-filter');
let employeeDetail = document.getElementById('employee-detail');

function showEmployees() {
    let keyword = employeeSearch.value;
    let department = departmentFilter.value;
    let output = '';
    let count = 0;

    for (let i = 0; i < employees.length; i++) {
        let employee = employees[i];
        let matchKeyword = keyword == '' || employee.name == keyword || employee.id == keyword;
        let matchDepartment = department == '전체' || employee.department == department;

        if (matchKeyword && matchDepartment) {
            let statusClass = 'status-inactive';
            if (employee.status == '재직') {
                statusClass = 'status-active';
            }
            output += '<tr>';
            output += '<td>' + employee.id + '</td>';
            output += '<td>' + employee.name + '</td>';
            output += '<td>' + employee.department + '</td>';
            output += '<td>' + employee.position + '</td>';
            output += '<td class="' + statusClass + '">' + employee.status + '</td>';
            output += '<td><button class="detail-btn employee-btn" data-id="' + employee.id + '">조회</button></td>';
            output += '</tr>';
            count++;
        }
    }

    if (count == 0) {
        output = '<tr><td colspan="6">검색 결과가 없습니다.</td></tr>';
    }
    document.getElementById('employee-list').innerHTML = output;
    document.getElementById('employee-count').textContent = '검색 결과: ' + count + '명';

    /* 새로 만든 버튼에 클릭 이벤트 연결 */
    let buttons = document.querySelectorAll('.employee-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            showEmployeeDetail(this.getAttribute('data-id'));
        };
    }
}

function showEmployeeDetail(employeeId) {
    let employee = getEmployee(employeeId);
    let output = '';
    output += '<p>사번 : ' + employee.id + '</p>';
    output += '<p>이름 : ' + employee.name + '</p>';
    output += '<p>부서 : ' + employee.department + '</p>';
    output += '<p>직급 : ' + employee.position + '</p>';
    output += '<p>재직 상태 : ' + employee.status + '</p>';
    output += '<p>이메일 : ' + employee.email + '</p>';
    output += '<p>입사일 : ' + employee.joinDate + '</p>';
    output += '<p>지급 장비 : ' + employee.device + '</p>';
    output += '<p>출입카드 : ' + employee.card + '</p>';
    document.getElementById('employee-detail-content').innerHTML = output;
    employeeDetail.style.display = 'block';
}

function searchEmployees() {
    employeeDetail.style.display = 'none';
    showEmployees();
}

function resetEmployees() {
    employeeSearch.value = '';
    departmentFilter.value = '전체';
    searchEmployees();
}

/* ===================================
   출입 기록: 검색, 날짜, 유형
=================================== */
let accessSearch = document.getElementById('access-search-input');
let accessDate = document.getElementById('access-date');
let accessType = document.getElementById('access-type');
let accessWarning = document.getElementById('access-warning');

function showAccessRecords() {
    let keyword = accessSearch.value;
    let output = '';
    let count = 0;

    for (let i = 0; i < accessRecords.length; i++) {
        let record = accessRecords[i];
        let employee = getEmployee(record.employeeId);
        let matchKeyword = keyword == '' || employee.name == keyword || record.employeeId == keyword;
        let matchDate = accessDate.value == '' || record.date == accessDate.value;
        let matchType = accessType.value == '전체' || record.type == accessType.value;

        if (matchKeyword && matchDate && matchType) {
            if (employee.status == '비활성') {
                output += '<tr class="access-suspicious">';
            } else {
                output += '<tr>';
            }
            output += '<td>' + record.id + '</td>';
            output += '<td>' + record.date + '</td>';
            output += '<td>' + record.time + '</td>';
            output += '<td>' + record.employeeId + '</td>';
            output += '<td>' + employee.name + '</td>';
            output += '<td>' + record.location + '</td>';
            output += '<td>' + record.type + '</td>';
            if (employee.status == '비활성') {
                output += '<td><button class="detail-btn access-btn" data-id="' + record.id + '">확인</button></td>';
            } else {
                output += '<td>-</td>';
            }
            output += '</tr>';
            count++;
        }
    }

    if (count == 0) {
        output = '<tr><td colspan="8">검색 결과가 없습니다.</td></tr>';
    }
    document.getElementById('access-list').innerHTML = output;
    document.getElementById('access-count').textContent = '검색 결과: ' + count + '건';

    let buttons = document.querySelectorAll('.access-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            showAccessWarning(this.getAttribute('data-id'));
        };
    }
}

function showAccessWarning(recordId) {
    for (let i = 0; i < accessRecords.length; i++) {
        let record = accessRecords[i];
        if (record.id == recordId) {
            let employee = getEmployee(record.employeeId);
            document.getElementById('access-warning-message').textContent =
                employee.name + ' (' + employee.id + ') 계정은 현재 비활성 상태입니다. 그러나 ' +
                record.date + ' ' + record.time + '에 ' + record.location +
                ' ' + record.type + ' 기록이 남아 있습니다. 추가 확인이 필요합니다.';
            accessWarning.style.display = 'block';
        }
    }
}

function searchAccess() {
    accessWarning.style.display = 'none';
    showAccessRecords();
}

function resetAccess() {
    accessSearch.value = '';
    accessDate.value = '';
    accessType.value = '전체';
    searchAccess();
}

/* ===================================
   사내 메신저: 대화방 검색 및 열람
=================================== */
let chatSearch = document.getElementById('chat-search');
let selectedChat = '';

function showChatList() {
    let keyword = chatSearch.value;
    let output = '';

    for (let i = 0; i < conversations.length; i++) {
        let chat = conversations[i];
        if (keyword == '' || chat.title == keyword) {
            let chatClass = 'chat-item';
            if (chat.id == selectedChat) {
                chatClass = 'chat-item active';
            }
            output += '<button class="' + chatClass + '" data-id="' + chat.id + '">';
            output += '<h4>' + chat.title + '</h4>';
            output += '<p>' + chat.preview + '</p>';
            output += '</button>';
        }
    }

    if (output == '') {
        output = '<p class="chat-none">검색 결과가 없습니다.</p>';
    }
    document.getElementById('chat-list').innerHTML = output;

    let buttons = document.querySelectorAll('.chat-item');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            selectedChat = this.getAttribute('data-id');
            showChatList();
            showChatMessages(selectedChat);
        };
    }
}

function showChatMessages(chatId) {
    for (let i = 0; i < conversations.length; i++) {
        let chat = conversations[i];
        if (chat.id == chatId) {
            let output = '';
            for (let j = 0; j < chat.messages.length; j++) {
                let message = chat.messages[j];
                output += '<div class="chat-message">';
                output += '<div class="chat-info">';
                output += '<p class="chat-sender">' + message.sender + '</p>';
                output += '<p class="chat-time">' + message.time + '</p>';
                output += '</div>';
                output += '<p class="chat-text">' + message.text + '</p>';
                output += '</div>';
            }
            document.getElementById('chat-title').textContent = chat.title;
            document.getElementById('chat-messages').innerHTML = output;
        }
    }
}

function resetChat() {
    selectedChat = '';
    chatSearch.value = '';
    document.getElementById('chat-title').textContent = '대화방을 선택하세요';
    document.getElementById('chat-messages').innerHTML = '<p class="chat-empty">왼쪽에서 대화방을 선택하세요.</p>';
    showChatList();
}

/* ===================================
   보안 로그 관리
=================================== */
let securitySearch = document.getElementById('security-search-input');
let securityType = document.getElementById('security-type');
let securityDetail = document.getElementById('security-detail');

function showSecurityLogs() {
    let keyword = securitySearch.value;
    let output = '';
    let count = 0;

    for (let i = 0; i < securityLogs.length; i++) {
        let log = securityLogs[i];
        let matchUser = keyword == '' || log.user == keyword;
        let matchType = securityType.value == '전체' || log.type == securityType.value;

        if (matchUser && matchType) {
            output += '<tr>';
            output += '<td>' + log.id + '</td>';
            output += '<td>' + log.date + '</td>';
            output += '<td>' + log.time + '</td>';
            output += '<td>' + log.user + '</td>';
            output += '<td>' + log.type + '</td>';
            output += '<td>' + log.result + '</td>';
            output += '<td><button class="detail-btn security-btn" data-id="' + log.id + '">조회</button></td>';
            output += '</tr>';
            count++;
        }
    }

    if (count == 0) {
        output = '<tr><td colspan="7">검색 결과가 없습니다.</td></tr>';
    }
    document.getElementById('security-list').innerHTML = output;
    document.getElementById('security-count').textContent = '검색 결과: ' + count + '건';

    let buttons = document.querySelectorAll('.security-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            showSecurityDetail(this.getAttribute('data-id'));
        };
    }
}

function showSecurityDetail(logId) {
    for (let i = 0; i < securityLogs.length; i++) {
        let log = securityLogs[i];
        if (log.id == logId) {
            let output = '기록번호: ' + log.id + '<br>';
            output += '사용자: ' + log.user + '<br>';
            output += '발생 시간: ' + log.date + ' ' + log.time + '<br>';
            output += '작업 유형: ' + log.type + '<br>';
            output += '처리 결과: ' + log.result + '<br>';
            output += '접속 단말: ' + log.device + '<br>';
            output += '상세 내용: ' + log.detail;
            if (getEmployee(log.user).status == '비활성') {
                output += '<br><br>[확인 필요] 비활성 계정에서 발생한 작업입니다.';
            }
            document.getElementById('security-detail-text').innerHTML = output;
            securityDetail.style.display = 'block';
        }
    }
}

function searchSecurity() {
    securityDetail.style.display = 'none';
    showSecurityLogs();
}

function resetSecurity() {
    securitySearch.value = '';
    securityType.value = '전체';
    searchSecurity();
}

/* ===================================
   추리 보고서: 제출과 엔딩
=================================== */
let reportCulprit = document.getElementById('report-culprit');
let reportEvidence = document.getElementById('report-evidence');
let reportError = document.getElementById('report-error');
let reportSuccess = document.getElementById('report-success');
let reportFail = document.getElementById('report-fail');

function hideReportResult() {
    reportError.textContent = '';
    reportSuccess.style.display = 'none';
    reportFail.style.display = 'none';
}

/* 두 항목이 모두 맞아야 정답 */
function submitReport() {
    hideReportResult();
    if (reportCulprit.value == '' || reportEvidence.value == '') {
        reportError.textContent = '계정 사용자와 결정적 증거를 모두 선택해주세요.';
    } else if (reportCulprit.value == 'EMP-003' && reportEvidence.value == 'SEC-003') {
        reportSuccess.style.display = 'block';
    } else {
        reportFail.style.display = 'block';
    }
}

function resetReport() {
    reportCulprit.value = '';
    reportEvidence.value = '';
    hideReportResult();
}

/* ===================================
   버튼과 입력창 이벤트 연결
=================================== */
document.getElementById('login-button').onclick = login;
document.getElementById('logout-button').onclick = logout;

employeeSearch.onkeyup = searchEmployees;
departmentFilter.onchange = searchEmployees;
document.getElementById('employee-reset').onclick = resetEmployees;
document.getElementById('detail-close').onclick = function () {
    employeeDetail.style.display = 'none';
};

accessSearch.onkeyup = searchAccess;
accessDate.onchange = searchAccess;
accessType.onchange = searchAccess;
document.getElementById('access-reset').onclick = resetAccess;
document.getElementById('access-warning-close').onclick = function () {
    accessWarning.style.display = 'none';
};

chatSearch.onkeyup = showChatList;

securitySearch.onkeyup = searchSecurity;
securityType.onchange = searchSecurity;
document.getElementById('security-reset').onclick = resetSecurity;
document.getElementById('security-close').onclick = function () {
    securityDetail.style.display = 'none';
};

reportCulprit.onchange = hideReportResult;
reportEvidence.onchange = hideReportResult;
document.getElementById('report-submit').onclick = submitReport;
document.getElementById('report-finish').onclick = logout;
document.getElementById('report-retry').onclick = function () {
    resetReport();
    showPage('dashboard');
};

/* 초기 화면 데이터 출력 */
showEmployees();
showAccessRecords();
showChatList();
showSecurityLogs();

let activeCount = 0;
for (let i = 0; i < employees.length; i++) {
    if (employees[i].status == '재직') {
        activeCount++;
    }
}
document.getElementById('total-employees').textContent = employees.length + '명';
document.getElementById('active-employees').textContent = activeCount + '명';
