
const profiles = [
    { name: "Аня", age: 19, direction: "Литература", role: "Пишу истории, которые слишком долго живут в голове", about: "Могу три часа придумывать имя персонажу, а потом написать целую главу за ночь. Люблю городское фэнтези, сложные отношения и неожиданные концовки. Ищу человека, с которым можно придумать историю с нуля." },
    { name: "moonchild", age: 21, direction: "Музыка", role: "Делаю музыку по настроению и времени суток", about: "Пишу биты, собираю странные звуки и иногда записываю вокал в три часа ночи. Люблю атмосферу bedroom pop и dream pop. Хочу найти человека для совместных треков." },
    { name: "Максим", age: 23, direction: "Кино и видео", role: "Монтажёр и человек с вечной папкой идей", about: "Обожаю короткометражки, клипы и необычную операторскую работу. Есть несколько сценариев, которые давно пора воплотить. Ищу команду для съёмок небольшого проекта." },
    { name: "pixelghost", age: 20, direction: "Игры", role: "Геймдизайн, пиксели и немного хаоса", about: "Хочу сделать маленькую игру, в которую люди будут играть до пяти утра. Люблю инди, атмосферные миры и необычные механики. Ищу программиста или художника." },
    { name: "София", age: 18, direction: "Искусство", role: "Рисую персонажей и выдуманные миры", about: "Люблю цифровую живопись, необычные цветовые сочетания и всякую красивую странность. Мечтаю однажды собрать собственный артбук. Буду рада творческим знакомствам." },
    { name: "неон", age: 22, direction: "Дизайн", role: "Визуал, типографика и эксперименты", about: "Люблю делать обложки, постеры и айдентику для проектов, которых пока не существует. Могу часами выбирать шрифт. Ищу людей с интересными идеями." },
    { name: "Дима", age: 24, direction: "Литература", role: "Фантастика, антиутопии и диалоги", about: "Пишу небыстрые истории с неоднозначными героями. Иногда получается мрачно, иногда смешно. Хочется найти соавтора, который не боится спорить о сюжете." },
    { name: "softstatic", age: 19, direction: "Музыка", role: "Вокал и домашние демки", about: "Записываю вокальные наброски, учусь работать со звуком и собираю плейлисты под каждое настроение. Ищу музыкантов, с которыми можно экспериментировать без страха ошибиться." },
    { name: "Мила", age: 20, direction: "Кино и видео", role: "Люблю снимать маленькие истории", about: "Снимаю на телефон всё, что кажется красивым: дождь, окна автобусов, случайных прохожих. Хочу попробовать снять настоящее короткое кино. Нужны идеи и единомышленники." },
    { name: "404dream", age: 25, direction: "Игры", role: "Придумываю игровые миры и персонажей", about: "У меня в заметках больше игровых концептов, чем законченных дел. Люблю сюжетные игры, загадки и миры с собственной историей. Ищу команду для небольшого инди-проекта." },
    { name: "Кира", age: 21, direction: "Дизайн", role: "Графический дизайн и визуальные истории", about: "Делаю постеры, обложки и экспериментирую с коллажами. Очень люблю проекты с характером, а не просто красивые картинки. Хочу поработать над чем-то необычным." },
    { name: "чайсосна", age: 18, direction: "Литература", role: "Пишу короткие тексты и странные заметки", about: "Мои заметки выглядят как разговор с самой собой в четыре утра. Люблю повседневность, иронию и немного абсурда. Хочу попробовать написать сборник рассказов вместе с кем-нибудь." },
    { name: "Артём", age: 22, direction: "Музыка", role: "Гитара, синты и поиск своего звучания", about: "Играю на гитаре, немного разбираюсь в сведении. Слушаю всё подряд, от постпанка до электронной музыки. Ищу вокалиста или человека, который тоже хочет создавать своё." },
    { name: "velvet.exe", age: 23, direction: "Искусство", role: "Цифровое искусство с немного сюрреалистичным настроением", about: "Рисую странные пространства, лица и сны, которые сложно объяснить словами. Люблю экспериментировать с текстурами. Хочу сделать совместный визуальный проект." },
    { name: "Лиза", age: 19, direction: "Кино и видео", role: "Сценарии и короткие зарисовки", about: "Люблю истории, где вроде бы ничего не происходит, но после просмотра остаётся чувство. Пишу сценарии и ищу людей для съёмок. Даже если у нас будет только камера и энтузиазм." },
    { name: "ctrlz", age: 20, direction: "Игры", role: "Любитель пиксельных игр и сложных сюжетов", about: "Хочу сделать игру с атмосферой старых консолей и неожиданной историей. Умею немного программировать. Ищу художника или сценариста, чтобы собрать что-то вместе." },
    { name: "Полина", age: 25, direction: "Литература", role: "Фанатка персонажей с сомнительными решениями", about: "Пишу прозу, люблю психологические истории и хорошие диалоги. Могу обсуждать мотивацию персонажа дольше, чем саму главу. Ищу соавтора для большой истории." },
    { name: "afterglow", age: 22, direction: "Музыка", role: "Электронная музыка и атмосферные композиции", about: "Создаю инструментальные треки, иногда добавляю полевые записи и шумы города. Хочу попробовать делать музыку для игр, видео или короткометражек." },
    { name: "Егор", age: 18, direction: "Дизайн", role: "Начинающий дизайнер с кучей идей", about: "Учусь делать сайты и интерфейсы. Люблю минимализм, яркие детали и необычную анимацию. Было бы круто найти человека, с которым можно придумать и собрать свой проект." },
    { name: "пыльца", age: 24, direction: "Искусство", role: "Иллюстрация и визуальные эксперименты", about: "Рисую традиционно и на планшете. Люблю ботанику, старые фотографии и сказочную эстетику. Хочу создать серию иллюстраций для чужой или собственной истории." },
    { name: "Настя", age: 20, direction: "Литература", role: "Пишу романтику, драму и диалоги", about: "Люблю медленное развитие отношений, эмоциональные сцены и персонажей, которые ошибаются. Ищу соавтора, с которым можно обмениваться идеями и не бояться критики." },
    { name: "glitchbaby", age: 21, direction: "Кино и видео", role: "Монтаж, визуальные эффекты и клипы", about: "Люблю быстрый монтаж, глитч-эффекты и клипы, которые хочется пересматривать. Хочу найти музыкантов и режиссёров для совместных экспериментов." },
    { name: "Марк", age: 25, direction: "Игры", role: "Сценарист игровых историй", about: "Придумываю диалоги, квесты и миры с собственной логикой. Люблю RPG и игры, где выбор действительно что-то меняет. Ищу разработчиков для совместной работы." },
    { name: "lilac", age: 19, direction: "Искусство", role: "Рисую всё, что не даёт покоя", about: "Могу нарисовать портрет, цветок или абсолютно непонятное существо. Люблю пастельные оттенки и немного сказочную атмосферу. Открыта к совместным арт-проектам." },
    { name: "Вика", age: 23, direction: "Музыка", role: "Пою и ищу людей для музыкального проекта", about: "Люблю инди-рок, альтернативу и акустические выступления. Есть тексты песен, которым не хватает музыки. Ищу композитора или человека с похожим музыкальным вкусом." },
    { name: "ночной автобус", age: 22, direction: "Литература", role: "Наблюдаю, записываю, превращаю в истории", about: "Люблю городские легенды, странные совпадения и истории незнакомцев. Пишу короткую прозу. Было бы интересно создать вместе сборник рассказов." },
    { name: "Рома", age: 21, direction: "Дизайн", role: "Веб-дизайн и интерактивные идеи", about: "Делаю макеты сайтов, экспериментирую с интерфейсами и учусь анимации. Хочу собрать небольшой необычный сайт или цифровой проект с интересной командой." },
    { name: "deadpixel", age: 24, direction: "Кино и видео", role: "Видеограф и любитель необычной картинки", about: "Снимаю короткие видео, люблю аналоговую эстетику и визуальные эксперименты. Хочу сделать небольшой авторский фильм. Ищу сценариста и актёров." },
    { name: "Алиса", age: 18, direction: "Игры", role: "Концепт-арт и персонажи", about: "Рисую героев, придумываю им характеры и истории. Очень люблю уютные игры, фэнтези и необычные вселенные. Мечтаю поработать над настоящей инди-игрой." },
    { name: "тишина", age: 23, direction: "Музыка", role: "Звуковые эксперименты и атмосферные треки", about: "Мне нравится создавать музыку, которая звучит как воспоминание. Работаю с синтезаторами и звуками окружающего мира. Ищу человека для совместного аудиовизуального проекта." }
];

let likedProfiles = [];
let hiddenProfiles = [];
let currentChatProfile = null;
let toastTimer = null;

// Защита текста при добавлении в HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return symbols[character];
    });
}

// Уведомления
function showToast(message, type = "success") {
    let toast = document.getElementById("site-toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "site-toast";

        Object.assign(toast.style, {
            position: "fixed",
            left: "50%",
            bottom: "30px",
            transform: "translate(-50%, 20px)",
            zIndex: "99999",
            padding: "15px 24px",
            borderRadius: "16px",
            background: "#ffffff",
            color: "#c52e78",
            fontSize: "14px",
            fontWeight: "700",
            textAlign: "center",
            boxShadow: "0 8px 30px rgba(100, 30, 70, 0.2)",
            opacity: "0",
            transition: "opacity 0.25s, transform 0.25s",
            maxWidth: "90%",
            width: "max-content",
            pointerEvents: "none"
        });

        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.color = type === "success" ? "#c52e78" : "#76566a";
    toast.style.opacity = "0";
    toast.style.transform = "translate(-50%, 20px)";

    clearTimeout(toastTimer);

    requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translate(-50%, 0)";
    });

    toastTimer = setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translate(-50%, 20px)";
    }, 2500);
}

// Поиск анкеты по имени
function getProfile(name) {
    return profiles.find(profile => profile.name === name);
}

// Получение списка с учётом поиска и фильтра
function getFilteredProfiles() {
    const searchInput = document.getElementById("search-input");
    const directionFilter = document.getElementById("direction-filter");

    const query = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const direction = directionFilter
        ? directionFilter.value
        : "";

    return profiles.filter(profile => {
        if (hiddenProfiles.includes(profile.name)) {
            return false;
        }

        const text = `
            ${profile.name}
            ${profile.age}
            ${profile.direction}
            ${profile.role}
            ${profile.about}
        `.toLowerCase();

        return text.includes(query) &&
            (!direction || profile.direction === direction);
    });
}

// Обновление каталога
function refreshProfiles() {
    displayProfiles(getFilteredProfiles());
}

// Отображение избранного
function displayLikedProfiles() {
    const container = document.getElementById("liked-profiles");

    if (!container) return;

    if (likedProfiles.length === 0) {
        container.innerHTML = `
            <p class="no-results">ПОКА НИКТО НЕ ПОНРАВИЛСЯ.</p>
        `;
        return;
    }

    container.innerHTML = likedProfiles.map(profile => `
        <article class="profile-card"
            data-profile-name="${escapeHTML(profile.name)}"
            tabindex="0">

            <span class="profile-direction">
                ${escapeHTML(profile.direction)}
            </span>

            <h3>${escapeHTML(profile.name)}</h3>

            <p class="profile-age">${profile.age} ЛЕТ</p>

            <p class="profile-role">
                ${escapeHTML(profile.role)}
            </p>

            <p>${escapeHTML(profile.about)}</p>

            <button class="remove-liked"
                type="button"
                data-profile-name="${escapeHTML(profile.name)}">
                Убрать из избранного
            </button>
        </article>
    `).join("");
}

// Отображение каталога
function displayProfiles(list) {
    const container = document.getElementById("profiles-grid");

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `
            <p class="no-results">
                ПОКА ЗДЕСЬ ТИХО. НИКОГО НЕ НАШЛИ.
            </p>
        `;

        displayLikedProfiles();
        return;
    }

    container.innerHTML = list.map(profile => `
        <article class="profile-card"
            data-profile-name="${escapeHTML(profile.name)}"
            tabindex="0"
            role="button"
            aria-label="Открыть анкету ${escapeHTML(profile.name)}">

            <span class="profile-direction">
                ${escapeHTML(profile.direction)}
            </span>

            <h3>${escapeHTML(profile.name)}</h3>

            <p class="profile-age">${profile.age} ЛЕТ</p>

            <p class="profile-role">
                ${escapeHTML(profile.role)}
            </p>

            <p>${escapeHTML(profile.about)}</p>

            <div class="profile-actions">
                <button class="profile-details" type="button">
                    Подробнее →
                </button>
            </div>
        </article>
    `).join("");

    displayLikedProfiles();
}

// Поиск и фильтрация
function searchProfiles() {
    refreshProfiles();
}

// Добавление или удаление из избранного
function toggleLike(profile) {
    const index = likedProfiles.findIndex(
        item => item.name === profile.name
    );

    if (index === -1) {
        likedProfiles.push(profile);

        showToast(
            "♥ Анкета добавлена в список понравившихся"
        );
    } else {
        likedProfiles.splice(index, 1);

        showToast(
            "Анкета удалена из списка понравившихся",
            "remove"
        );
    }

    displayLikedProfiles();
    refreshProfileModal(profile);
    refreshProfiles();
}

// Скрытие анкеты
function hideProfile(profile) {
    if (!hiddenProfiles.includes(profile.name)) {
        hiddenProfiles.push(profile.name);
    }

    likedProfiles = likedProfiles.filter(
        item => item.name !== profile.name
    );

    closeProfile();
    refreshProfiles();
}

// Создание и открытие подробной анкеты
function openProfile(profile) {
    let modal = document.getElementById("profile-modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "profile-modal";

        modal.innerHTML = `
            <div class="profile-modal-window">

                <button class="profile-modal-close"
                    type="button"
                    aria-label="Закрыть">
                    ×
                </button>

                <div class="profile-modal-content"></div>

            </div>
        `;

        document.body.appendChild(modal);

        modal.addEventListener("click", event => {
            if (
                event.target === modal ||
                event.target.closest(".profile-modal-close")
            ) {
                closeProfile();
                return;
            }

            const button = event.target.closest("button");

            if (!button) return;

            const name = modal.dataset.profileName;
            const currentProfile = getProfile(name);

            if (!currentProfile) return;

            if (button.classList.contains("modal-write")) {
                closeProfile();
                openChat(currentProfile);
            }

            if (button.classList.contains("modal-like")) {
                toggleLike(currentProfile);
            }

            if (button.classList.contains("modal-dislike")) {
                hideProfile(currentProfile);
            }
        });
    }

    modal.dataset.profileName = profile.name;

    refreshProfileModal(profile);

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// Обновление содержимого подробной анкеты
function refreshProfileModal(profile) {
    const modal = document.getElementById("profile-modal");

    if (!modal || modal.dataset.profileName !== profile.name) {
        return;
    }

    const isLiked = likedProfiles.some(
        item => item.name === profile.name
    );

    const content = modal.querySelector(".profile-modal-content");

    content.innerHTML = `
        <span class="profile-modal-direction">
            ${escapeHTML(profile.direction)}
        </span>

        <h2 class="profile-modal-name">
            ${escapeHTML(profile.name)}
        </h2>

        <p class="profile-modal-age">
            ${profile.age} ЛЕТ
        </p>

        <div class="profile-modal-section">
            <span class="profile-modal-label">
                В ЧЁМ ВАША СИЛА
            </span>

            <p class="profile-modal-role">
                ${escapeHTML(profile.role)}
            </p>
        </div>

        <div class="profile-modal-section">
            <span class="profile-modal-label">
                С КЕМ ХОТЕЛОСЬ БЫ СОЗДАТЬ ЧТО-ТО ВМЕСТЕ?
            </span>

            <p class="profile-modal-about">
                ${escapeHTML(profile.about)}
            </p>
        </div>

        <div class="profile-modal-actions">

            <button class="modal-write" type="button">
                Написать
            </button>

            <button class="modal-like" type="button">
                ${isLiked ? "♥ В избранном" : "♥ В избранное"}
            </button>

            <button class="modal-dislike" type="button">
                Не нравится
            </button>

        </div>
    `;
}

// Закрытие подробной анкеты
function closeProfile() {
    const modal = document.getElementById("profile-modal");

    if (modal) {
        modal.style.display = "none";
    }

    document.body.style.overflow = "";
}

// Открытие чата
function openChat(profile) {
    currentChatProfile = profile;

    closeProfile();

    let chat = document.getElementById("demo-chat");

    if (!chat) {
        chat = document.createElement("div");
        chat.id = "demo-chat";

        chat.innerHTML = `
            <div class="demo-chat-window">

                <button class="chat-close"
                    type="button">
                    ×
                </button>

                <h2 class="chat-title"></h2>

                <p class="chat-notice">
                    ДЕМО-ЧАТ: сообщения остаются только на этой странице
                    и никуда не отправляются.
                </p>

                <div class="chat-tips">
                    <p><strong>С чего начать?</strong></p>

                    <button type="button" class="chat-tip">
                        Привет! Мне понравилась твоя анкета.
                    </button>

                    <button type="button" class="chat-tip">
                        Расскажи подробнее о своём проекте!
                    </button>

                    <button type="button" class="chat-tip">
                        Давай придумаем что-нибудь вместе?
                    </button>
                </div>

                <div class="chat-messages"></div>

                <form class="chat-form">
                    <input class="chat-input"
                        type="text"
                        placeholder="Напиши сообщение..."
                        required>

                    <button type="submit">
                        Отправить
                    </button>
                </form>

            </div>
        `;

        document.body.appendChild(chat);

        chat.addEventListener("click", event => {
            if (
                event.target === chat ||
                event.target.closest(".chat-close")
            ) {
                closeChat();
            }
        });

        chat.querySelectorAll(".chat-tip").forEach(button => {
            button.addEventListener("click", () => {
                chat.querySelector(".chat-input").value =
                    button.textContent.trim();
            });
        });

        chat.querySelector(".chat-form").addEventListener("submit", event => {
            event.preventDefault();

            const input = chat.querySelector(".chat-input");
            const message = input.value.trim();

            if (!message) return;

            const bubble = document.createElement("div");
            bubble.className = "chat-message";
            bubble.textContent = message;

            chat.querySelector(".chat-messages").appendChild(bubble);

            input.value = "";
        });
    }

    chat.querySelector(".chat-title").textContent =
        "Чат с " + profile.name;

    chat.querySelector(".chat-messages").innerHTML = "";

    chat.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// Закрытие чата
function closeChat() {
    const chat = document.getElementById("demo-chat");

    if (chat) {
        chat.style.display = "none";
    }

    document.body.style.overflow = "";
}

// Запуск сайта
document.addEventListener("DOMContentLoaded", () => {

    displayProfiles(profiles);

    // Нажатие на карточку в основном каталоге
    const profilesGrid = document.getElementById("profiles-grid");

    if (profilesGrid) {
        profilesGrid.addEventListener("click", event => {
            const card = event.target.closest(".profile-card");

            if (!card) return;

            const profile = getProfile(card.dataset.profileName);

            if (!profile) return;

            openProfile(profile);
        });

        // Открытие анкеты с клавиатуры
        profilesGrid.addEventListener("keydown", event => {
            if (
                event.key !== "Enter" &&
                event.key !== " "
            ) {
                return;
            }

            const card = event.target.closest(".profile-card");

            if (!card) return;

            event.preventDefault();

            const profile = getProfile(card.dataset.profileName);

            if (profile) {
                openProfile(profile);
            }
        });
    }

    // Действия в избранном
    const likedContainer = document.getElementById("liked-profiles");

    if (likedContainer) {
        likedContainer.addEventListener("click", event => {

            const removeButton = event.target.closest(".remove-liked");

            if (removeButton) {
                const name = removeButton.dataset.profileName;

                likedProfiles = likedProfiles.filter(
                    profile => profile.name !== name
                );

                displayLikedProfiles();

                showToast(
                    "Анкета удалена из списка понравившихся",
                    "remove"
                );

                return;
            }

            const card = event.target.closest(".profile-card");

            if (!card) return;

            const profile = getProfile(card.dataset.profileName);

            if (profile) {
                openProfile(profile);
            }
        });
    }

    // Поиск
    const searchInput = document.getElementById("search-input");

    if (searchInput) {
        searchInput.addEventListener("input", searchProfiles);
    }

    // Фильтр направлений
    const directionFilter = document.getElementById("direction-filter");

    if (directionFilter) {
        directionFilter.addEventListener("change", searchProfiles);
    }

    // Закрытие окон клавишей Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeProfile();
            closeChat();
        }
    });

});
