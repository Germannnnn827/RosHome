
const SUPABASE_URL = 'https://ihycrrphqdzgtdizplqu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImloeWNycnBocWR6Z3RkaXpwbHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwNTQ3NTIsImV4cCI6MjA5MDYzMDc1Mn0.YcIEt2xYvy9GHwhca6BNS2h0F_oEVmcFToKA-tibp4o';


const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('✅ Supabase initialized');


async function testSupabase() {
    const { data, error } = await supabaseClient
        .from('users')
        .select('*')
        .limit(1);

    console.log('TEST:', data, error);
}


function openAuthModal(mode) {
    const old = document.getElementById('authModal');
    if (old) old.remove();

    let modal = document.createElement('div');
    modal.id = 'authModal';

    modal.style = `
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100%;
        background: linear-gradient(135deg, rgba(255,107,0,0.1) 0%, rgba(107,59,154,0.1) 100%);
        backdrop-filter: blur(10px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    `;

    let nameInput = '';
    if (mode === 'register') {
        nameInput = `
            <input id="authRegName" 
                   placeholder="Ваше имя" 
                   class="auth-input-minimal">
        `;
    }

    modal.innerHTML = `
        <div class="auth-modal-minimal">
            <div class="auth-header-minimal">
                <div class="auth-logo-minimal">
                    <img src="https://static.tildacdn.com/tild3438-3739-4436-b964-623532633233/__2026-04-02_111435_.png" style="width: 80px; height: 80px; border-radius: 16px; margin-bottom: 16px;">
                </div>
                <h2 class="auth-title-minimal">${mode === 'login' ? 'Вход в систему' : 'Создать аккаунт'}</h2>
                <p class="auth-subtitle-minimal">${mode === 'login' ? 'Добро пожаловать обратно!' : 'Присоединяйтесь к умному дому'}</p>
            </div>

            <div class="auth-form-minimal">
                ${nameInput}

                <input id="${mode === 'login' ? 'authLoginEmail' : 'authRegEmail'}"
                       placeholder="Email"
                       type="email"
                       class="auth-input-minimal">

                <input id="${mode === 'login' ? 'authLoginPassword' : 'authRegPassword'}"
                       type="password"
                       placeholder="Пароль"
                       class="auth-input-minimal">

                <button id="authSubmitBtn" class="auth-submit-btn-minimal">
                    ${mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
                </button>

                <div class="auth-switch-minimal">
                    ${mode === 'login' 
                        ? 'Нет аккаунта? <a onclick="openAuthModal(\'register\')" style="color: #6B3B9A; font-weight: 600; cursor: pointer;">Зарегистрироваться</a>'
                        : 'Уже есть аккаунт? <a onclick="openAuthModal(\'login\')" style="color: #FF6B00; font-weight: 600; cursor: pointer;">Войти</a>'
                    }
                </div>

                <button id="closeModal" class="auth-close-btn-minimal">
                    ✕
                </button>
            </div>
        </div>

        <style>
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes slideUp {
                from { 
                    transform: translateY(30px);
                    opacity: 0;
                }
                to { 
                    transform: translateY(0);
                    opacity: 1;
                }
            }

            .auth-modal-minimal {
                background: white;
                border-radius: 24px;
                padding: 40px;
                width: 90%;
                max-width: 420px;
                box-shadow: 
                    0 20px 40px rgba(0,0,0,0.1),
                    0 0 0 1px rgba(255,107,0,0.1);
                animation: slideUp 0.4s ease;
                position: relative;
                overflow: hidden;
            }

            .auth-header-minimal {
                text-align: center;
                margin-bottom: 32px;
            }

            .auth-logo-minimal {
                margin-bottom: 20px;
                display: flex;
                justify-content: center;
            }

            .auth-title-minimal {
                font-size: 24px;
                font-weight: 700;
                color: #1F2937;
                margin: 0 0 8px 0;
                line-height: 1.2;
            }

            .auth-subtitle-minimal {
                font-size: 14px;
                color: #6B7280;
                margin: 0;
                font-weight: 400;
            }

            .auth-form-minimal {
                display: flex;
                flex-direction: column;
                gap: 16px;
            }

            .auth-input-minimal {
                width: 100%;
                padding: 16px 20px;
                border: 2px solid #F3F4F6;
                border-radius: 16px;
                font-size: 16px;
                transition: all 0.3s ease;
                background: #FAFAFA;
                outline: none;
                box-sizing: border-box;
            }

            .auth-input-minimal:focus {
                border-color: #FF6B00;
                background: white;
                box-shadow: 0 0 0 4px rgba(255,107,0,0.1);
            }

            .auth-input-minimal::placeholder {
                color: #9CA3AF;
            }

            .auth-submit-btn-minimal {
                width: 100%;
                padding: 16px 24px;
                background: linear-gradient(135deg, #FF6B00, #E05D00);
                color: white;
                border: none;
                border-radius: 16px;
                font-size: 16px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                margin-top: 8px;
                box-shadow: 0 4px 12px rgba(255,107,0,0.3);
            }

            .auth-submit-btn-minimal:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(255,107,0,0.4);
            }

            .auth-submit-btn-minimal:active {
                transform: translateY(0);
            }

            .auth-switch-minimal {
                text-align: center;
                font-size: 14px;
                color: #6B7280;
                margin: 20px 0 0 0;
            }

            .auth-close-btn-minimal {
                position: absolute;
                top: 20px;
                right: 20px;
                width: 36px;
                height: 36px;
                border: none;
                background: #F3F4F6;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 18px;
                color: #6B7280;
                transition: all 0.3s ease;
            }

            .auth-close-btn-minimal:hover {
                background: #E5E7EB;
                color: #374151;
            }

            @media (max-width: 480px) {
                .auth-modal-minimal {
                    padding: 32px 24px;
                    margin: 20px;
                }

                .auth-title-minimal {
                    font-size: 20px;
                }

                .auth-input-minimal,
                .auth-submit-btn-minimal {
                    padding: 14px 18px;
                    font-size: 15px;
                }
            }
        </style>
    `;

    document.body.appendChild(modal);

    document.getElementById('closeModal').onclick = () => modal.remove();

    document.getElementById('authSubmitBtn').onclick = () => {
        if (mode === 'login') {
            submitLogin();
        } else {
            submitRegister();
        }
    };

    
    const inputs = modal.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('authSubmitBtn').click();
            }
        });
    });
}


window.openAuthModal = openAuthModal;



async function submitRegister() {
    let name = document.getElementById('authRegName')?.value.trim();
    let email = document.getElementById('authRegEmail')?.value.trim();
    let password = document.getElementById('authRegPassword')?.value;

    if (!name || !email || !password) {
        alert('Заполни все поля');
        return;
    }

    
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: { name }
        }
    });

    if (authError) {
        alert('Ошибка регистрации: ' + authError.message);
        return;
    }

    const user = authData.user;

   
    const { error: dbError } = await supabaseClient
        .from('users')
        .insert([{
            id: user.id,
            email: email,
            name: name,
            tariff: 'free'
        }]);

    if (dbError) {
        alert('Ошибка записи: ' + dbError.message);
        return;
    }

    
    const { data: loginData, error: loginError } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (loginError) {
        alert('Регистрация успешна, но вход не выполнен');
        return;
    }

    console.log('✅ Автологин:', loginData.user);

    alert('Регистрация и вход выполнены!');

    if (window.handleAuthSuccess) {
        await window.handleAuthSuccess(loginData.user);
    }

    
    const modal = document.getElementById('authModal');
    if (modal) modal.remove();
}


async function submitLogin() {
    console.log('=== LOGIN ===');

    let email = document.getElementById('authLoginEmail')?.value.trim();
    let password = document.getElementById('authLoginPassword')?.value;

    if (!email || !password) {
        alert('Заполни все поля');
        return;
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.error(error);
        alert('Ошибка входа: ' + error.message);
        return;
    }

    console.log('✅ Login success:', data.user);
    alert('Вход выполнен');

    if (window.handleAuthSuccess) {
        await window.handleAuthSuccess(data.user);
    }

    const modal = document.getElementById('authModal');
    if (modal) modal.remove();
}


async function logout() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        console.error(error);
        alert('Ошибка выхода');
        return;
    }

    console.log('👋 Logout');
    alert('Вы вышли');

    if (window.handleLogoutSuccess) {
        window.handleLogoutSuccess();
    }
}


async function getCurrentUser() {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error) {
        console.error(error);
        return null;
    }

    return data.user;
}


window.submitRegister = submitRegister;
window.submitLogin = submitLogin;
window.logout = logout;
window.testSupabase = testSupabase;
window.supabaseClient = supabaseClient;
