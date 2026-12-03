
document.addEventListener('DOMContentLoaded', async () => {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const headerActions = document.querySelector('.header-actions');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(open));
        });
    }

    if (nav && !nav.querySelector('a[href="account.html"]')) {
        const accountLink = document.createElement('a');
        accountLink.href = 'account.html';
        accountLink.textContent = 'Личный кабинет';
        nav.appendChild(accountLink);
    }

    if (headerActions) {
        headerActions.innerHTML = '';
    }

    const currentPage =
        location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.main-nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    const year = document.querySelector('[data-year]');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = () => reject(
                new Error('Не удалось загрузить ' + src)
            );
            document.head.appendChild(script);
        });
    }

    async function getSupabaseClient() {
        if (typeof supabaseClient !== 'undefined') {
            return supabaseClient;
        }

        if (!window.supabase) {
            await loadScript(
                'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
            );
        }

        await loadScript('supabase.js');

        if (typeof supabaseClient === 'undefined') {
            throw new Error('Supabase client не найден.');
        }

        return supabaseClient;
    }

    function updateAuthButton(isLoggedIn) {
        if (!headerActions) return;

        headerActions.innerHTML = '';

        if (isLoggedIn) {
            return;
        }

        const authButton = document.createElement('a');

        authButton.href = 'auth.html';
        authButton.textContent = 'Sign in';
        authButton.className = 'btn';

        authButton.style.padding = '7px 13px';
        authButton.style.fontSize = '12px';
        authButton.style.minHeight = 'auto';
        authButton.style.whiteSpace = 'nowrap';

        headerActions.appendChild(authButton);
    }

    try {
        const client = await getSupabaseClient();

        const { data, error } = await client.auth.getSession();

        if (error) throw error;

        updateAuthButton(Boolean(data.session));

        client.auth.onAuthStateChange((_event, session) => {
            updateAuthButton(Boolean(session));
        });

    } catch (error) {
        console.error('Ошибка проверки авторизации:', error);
        updateAuthButton(false);
    }
});
