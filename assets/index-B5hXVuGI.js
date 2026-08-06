(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=e(r);fetch(r.href,o)}})();const f={пузырьковая:"Пузырьковая сортировка",быстрая:"Быстрая сортировка",дейкстра:"Поиск пути (Дейкстра)"},S={алгоритм:"пузырьковая",скорость:50,звукВключён:!0,массив:[64,34,25,12,22,11,90,45,78,33,56,19],размерСетки:20};class at{контекст=null;включён=!0;последнийТик=0;установитьВключён(t){this.включён=t}async разблокировать(){const t=this.получитьКонтекст();t.state==="suspended"&&await t.resume()}получитьКонтекст(){return this.контекст||(this.контекст=new AudioContext),this.контекст}воспроизвести(t){if(this.включён)try{const e=this.получитьКонтекст();e.state==="suspended"&&e.resume();const s=e.currentTime;if(t==="тик"&&s-this.последнийТик<.03)return;switch(t==="тик"&&(this.последнийТик=s),t){case"тик":this.тон(e,880,.025,.03,"square");break;case"свист":this.свист(e);break;case"динь":this.победный(e);break;case"ошибка":this.тон(e,180,.08,.12,"sawtooth");break}}catch{}}тон(t,e,s,r,o){const n=t.createOscillator(),a=t.createGain();n.type=o,n.frequency.value=e,a.gain.setValueAtTime(r,t.currentTime),a.gain.exponentialRampToValueAtTime(.001,t.currentTime+s),n.connect(a),a.connect(t.destination),n.start(),n.stop(t.currentTime+s)}свист(t){const e=t.createOscillator(),s=t.createGain();e.type="sine",e.frequency.setValueAtTime(420,t.currentTime),e.frequency.exponentialRampToValueAtTime(920,t.currentTime+.08),s.gain.setValueAtTime(.06,t.currentTime),s.gain.exponentialRampToValueAtTime(.001,t.currentTime+.1),e.connect(s),s.connect(t.destination),e.start(),e.stop(t.currentTime+.1)}победный(t){[523.25,659.25,783.99].forEach((s,r)=>{const o=t.currentTime+r*.09,n=t.createOscillator(),a=t.createGain();n.type="triangle",n.frequency.value=s,a.gain.setValueAtTime(.001,o),a.gain.exponentialRampToValueAtTime(.1,o+.02),a.gain.exponentialRampToValueAtTime(.001,o+.18),n.connect(a),a.connect(t.destination),n.start(o),n.stop(o+.2)})}}const m=new at,J={отладка:0,инфо:1,предупреждение:2,ошибка:3},ot="предупреждение";function O(i,t,e){if(J[i]<J[ot])return;const s=`[Визуализатор:${i}] ${t}`,r=i==="ошибка"?console.error:i==="предупреждение"?console.warn:console.info;e!==void 0?r(s,e):r(s)}const k={отладка:(i,t)=>O("отладка",i,t),инфо:(i,t)=>O("инфо",i,t),предупреждение:(i,t)=>O("предупреждение",i,t),ошибка:(i,t)=>O("ошибка",i,t)},K=["пузырьковая","быстрая","дейкстра"];function lt(i=[...K]){return{элементы:[...i],текущийИндекс:-1,активен:!1}}function ht(i){return i.элементы.length===0?{состояние:{...i,активен:!1,текущийИндекс:-1},алгоритм:null,ошибка:"Плейлист пуст. Добавьте хотя бы один алгоритм."}:{состояние:{...i,активен:!0,текущийИндекс:0},алгоритм:i.элементы[0]}}function ct(i){if(!i.активен)return{состояние:i,алгоритм:null,завершён:!1};const t=i.текущийИндекс+1;return t>=i.элементы.length?{состояние:{...i,активен:!1,текущийИндекс:-1},алгоритм:null,завершён:!0}:{состояние:{...i,текущийИндекс:t,активен:!0},алгоритм:i.элементы[t],завершён:!1}}function P(i){return{...i,активен:!1,текущийИндекс:-1}}function z(i){return i.length===0?"Плейлист пуст":i.map(t=>f[t]).join(" → ")}const I=64,U=1,D=999,ut=50*1024;function L(i){const t=i.trim();if(!t)return{успешно:!1,ошибка:"Введите хотя бы одно число."};if(t.length>500)return{успешно:!1,ошибка:"Слишком длинная строка. Сократите список чисел."};const e=t.split(/[\s,;]+/).filter(Boolean);if(e.length===0)return{успешно:!1,ошибка:"Не удалось распознать числа."};if(e.length>I)return{успешно:!1,ошибка:`Максимум ${I} чисел.`};const s=[];for(const r of e){if(!/^-?\d+(\.\d+)?$/.test(r))return{успешно:!1,ошибка:`«${r}» не является числом.`};const o=Number(r);if(!Number.isFinite(o))return{успешно:!1,ошибка:`Число «${r}» недопустимо.`};if(!Number.isInteger(o))return{успешно:!1,ошибка:"Допускаются только целые числа."};if(o<U||o>D)return{успешно:!1,ошибка:`Числа должны быть от ${U} до ${D}.`};s.push(o)}return{успешно:!0,значение:s}}async function dt(i){if(!i)return{успешно:!1,ошибка:"Файл не выбран."};if(i.size>ut)return{успешно:!1,ошибка:"Файл слишком большой (макс. 50 КБ)."};const t=i.name.toLowerCase();if(!t.endsWith(".json")&&!t.endsWith(".txt")&&i.type!=="application/json"&&i.type!=="text/plain")return{успешно:!1,ошибка:"Поддерживаются файлы .json и .txt."};try{const e=await i.text();if(t.endsWith(".json")||i.type==="application/json"){let s;try{s=JSON.parse(e)}catch{return{успешно:!1,ошибка:"Файл повреждён или содержит некорректный JSON."}}return Array.isArray(s)?L(s.join(",")):s&&typeof s=="object"&&"массив"in s&&Array.isArray(s.массив)?L(s.массив.join(",")):{успешно:!1,ошибка:"JSON должен содержать массив чисел или поле «массив»."}}return L(e)}catch{return{успешно:!1,ошибка:"Не удалось прочитать файл."}}}function B(i){return Number.isFinite(i)?Math.min(100,Math.max(1,Math.round(i))):50}function X(i){return Number.isFinite(i)?Math.min(40,Math.max(8,Math.round(i))):20}const Z="adv-настройки-v1";function ft(){try{const i=localStorage.getItem(Z);if(!i)return{...S,массив:[...S.массив]};const t=JSON.parse(i),e=t.алгоритм==="пузырьковая"||t.алгоритм==="быстрая"||t.алгоритм==="дейкстра"?t.алгоритм:S.алгоритм;let s=[...S.массив];if(Array.isArray(t.массив)){const r=L(t.массив.join(","));r.успешно&&r.значение&&(s=r.значение)}return{алгоритм:e,скорость:B(t.скорость??S.скорость),звукВключён:typeof t.звукВключён=="boolean"?t.звукВключён:S.звукВключён,массив:s,размерСетки:X(t.размерСетки??S.размерСетки)}}catch(i){return k.предупреждение("Не удалось загрузить настройки",i),{...S,массив:[...S.массив]}}}function pt(i){try{localStorage.setItem(Z,JSON.stringify(i))}catch(t){k.предупреждение("Не удалось сохранить настройки",t)}}function mt(){const i=window.location.hash.replace(/^#/,"");if(!i)return{};const t=new URLSearchParams(i),e={},s=t.get("алгоритм");(s==="пузырьковая"||s==="быстрая"||s==="дейкстра")&&(e.алгоритм=s);const r=t.get("скорость");r&&(e.скорость=B(Number(r)));const o=t.get("массив");if(o){const a=L(o);a.успешно&&a.значение&&(e.массив=a.значение)}(t.get("встройка")==="1"||t.get("embed")==="1")&&(e.встройка=!0);const n=t.get("страница");return(n==="теория"||n==="визуализация")&&(e.страница=n),e}function bt(i,t,e="визуализация"){const s=new URLSearchParams;s.set("алгоритм",i.алгоритм),s.set("скорость",String(i.скорость)),i.алгоритм!=="дейкстра"&&s.set("массив",i.массив.join(",")),t&&s.set("встройка","1"),e==="теория"&&s.set("страница","теория");const r=`#${s.toString()}`;window.location.hash!==r&&history.replaceState(null,"",r)}const N={пузырьковая:{алгоритм:"пузырьковая",заголовок:f.пузырьковая,сложность:"Время O(n²), память O(1)",кратко:"Простой алгоритм сортировки: соседние элементы сравниваются и меняются местами, пока массив не станет упорядоченным. «Тяжёлые» значения всплывают к концу — отсюда название.",какРаботает:["Проходим по массиву слева направо.","Сравниваем пару соседних элементов.","Если порядок нарушен — меняем их местами.","После каждого прохода наибольший из оставшихся оказывается на своём месте.","Если за проход не было обменов — массив уже отсортирован (ранний выход)."],когдаПрименять:"Удобна для обучения и крошечных массивов. На практике почти не используют из‑за квадратичной сложности.",визуализация:"Жёлтые столбцы — текущее сравнение, свист звучит при перестановке, зелёный ряд — финал."},быстрая:{алгоритм:"быстрая",заголовок:f.быстрая,сложность:"В среднем O(n log n), худший случай O(n²), память O(log n)",кратко:"Алгоритм «разделяй и властвуй»: выбирается опорный элемент (опора), массив делится на части «не больше опоры» и «больше опоры», затем части сортируются рекурсивно.",какРаботает:["Выбираем опору (в этой реализации — последний элемент отрезка, схема Ломуто).","Переставляем элементы так, чтобы слева от опоры были меньшие или равные, справа — большие.","Рекурсивно сортируем левую и правую части.","База рекурсии — отрезок длины 0 или 1."],когдаПрименять:"Один из самых быстрых на практике алгоритмов сортировки. Чувствителен к выбору опоры на уже отсортированных данных.",визуализация:"Оранжевый столбец — опора, жёлтые — сравнение с опорой, перестановки сопровождаются свистом."},дейкстра:{алгоритм:"дейкстра",заголовок:f.дейкстра,сложность:"На сетке с равными рёбрами — O(V²) в учебной реализации с сортировкой очереди",кратко:"Алгоритм поиска кратчайшего пути в графе с неотрицательными весами. На сетке каждая клетка — вершина, ход вверх/вниз/влево/вправо — ребро единичной длины.",какРаботает:["Старт получает расстояние 0, остальные — «бесконечность».","Пока есть непосещённые клетки, берём клетку с минимальным расстоянием.","Для каждого свободного соседа обновляем расстояние, если нашли более короткий путь.","Повторяем, пока не дойдём до финиша или очередь не опустеет.","Путь восстанавливается по ссылкам «откуда пришли»."],когдаПрименять:"Навигация, маршруты, игры на клеточной карте. Не подходит для отрицательных весов рёбер.",визуализация:"Синие клетки — посещённые, жёлтая линия — найденный путь, зелёная и красная точки — старт и финиш. Стены рисуются кликом."}};function yt(){return[N.пузырьковая,N.быстрая,N.дейкстра]}function vt(i=yt()){return i.map(t=>`
      <article class="теория__карточка" id="теория-${t.алгоритм}" aria-labelledby="теория-заголовок-${t.алгоритм}">
        <h3 id="теория-заголовок-${t.алгоритм}">${t.заголовок}</h3>
        <p class="теория__сложность"><strong>Сложность:</strong> ${t.сложность}</p>
        <p>${t.кратко}</p>
        <h4>Как работает</h4>
        <ol>
          ${t.какРаботает.map(e=>`<li>${e}</li>`).join("")}
        </ol>
        <h4>Когда применять</h4>
        <p>${t.когдаПрименять}</p>
        <h4>Что видно на визуализации</h4>
        <p>${t.визуализация}</p>
      </article>
    `).join("")}function G(i){return["пузырьковая","быстрая","дейкстра"].map(e=>{const s=i.includes(e),r=i.indexOf(e);return`
        <label class="плейлист__пункт">
          <input
            type="checkbox"
            class="плейлист__чекбокс"
            data-алгоритм="${e}"
            ${s?"checked":""}
            aria-label="Включить в плейлист: ${f[e]}"
          />
          <span>
            ${s?`<strong class="плейлист__номер">${r+1}.</strong> `:""}
            ${f[e]}
          </span>
        </label>
      `}).join("")}function gt(i,t,e,s,r=[...K]){i.innerHTML=`
    <div class="оболочка ${e?"оболочка--встройка":""}">
      <header class="шапка" ${e?"hidden":""}>
        <div class="шапка__бренд">
          <span class="логотип">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="44" height="44" role="img" aria-label="Логотип визуализатора алгоритмов">
              <rect width="64" height="64" rx="12" fill="#0b3d2e"/>
              <rect x="10" y="36" width="8" height="18" fill="#7dcea0"/>
              <rect x="22" y="24" width="8" height="30" fill="#52b788"/>
              <rect x="34" y="16" width="8" height="38" fill="#40916c"/>
              <rect x="46" y="28" width="8" height="26" fill="#95d5b2"/>
              <path d="M12 14h40" stroke="#d8f3dc" stroke-width="3" stroke-linecap="round"/>
              <circle cx="48" cy="14" r="4" fill="#ffe66d"/>
            </svg>
          </span>
          <div>
            <p class="шапка__метка">Алгоритмы и потоки данных</p>
            <h1>Визуализатор алгоритмов</h1>
          </div>
        </div>
        <p class="шапка__описание">
          Оживите компьютерные науки: сортировки и поиск пути с звуком и пошаговой анимацией.
        </p>
        <nav class="навигация" aria-label="Разделы приложения">
          <button type="button" id="нав-визуализация" class="навигация__кнопка навигация__кнопка--активна" aria-current="page" aria-label="Открыть визуализацию">
            Визуализация
          </button>
          <button type="button" id="нав-теория" class="навигация__кнопка" aria-label="Открыть теорию и описание">
            Теория / Описание
          </button>
        </nav>
      </header>

      <div id="страница-визуализация" class="страница">
        <main id="основной-контент" class="основное основное--с-плейлистом">
          <aside class="панель" aria-label="Панель управления">
            <section class="блок" aria-labelledby="заголовок-алгоритм">
              <h2 id="заголовок-алгоритм">Алгоритм</h2>
              <label class="поле">
                <span class="поле__метка">Выберите алгоритм</span>
                <select id="выбор-алгоритма" aria-label="Выбор алгоритма">
                  <option value="пузырьковая">${f.пузырьковая}</option>
                  <option value="быстрая">${f.быстрая}</option>
                  <option value="дейкстра">${f.дейкстра}</option>
                </select>
              </label>
            </section>

            <section class="блок" aria-labelledby="заголовок-скорость">
              <h2 id="заголовок-скорость">Скорость</h2>
              <label class="поле">
                <span class="поле__метка">
                  Скорость анимации:
                  <strong id="значение-скорости">${t.скорость}</strong>
                </span>
                <input
                  id="ползунок-скорости"
                  type="range"
                  min="1"
                  max="100"
                  value="${t.скорость}"
                  aria-label="Ползунок скорости анимации"
                />
              </label>
              <label class="переключатель">
                <input
                  id="переключатель-звука"
                  type="checkbox"
                  ${t.звукВключён?"checked":""}
                  aria-label="Включить звуковые эффекты"
                />
                <span>Звуковые эффекты</span>
              </label>
            </section>

            <section class="блок блок--сортировка" aria-labelledby="заголовок-массив">
              <h2 id="заголовок-массив">Массив</h2>
              <label class="поле">
                <span class="поле__метка">Свои числа (через запятую)</span>
                <input
                  id="поле-массива"
                  type="text"
                  value="${t.массив.join(", ")}"
                  placeholder="Например: 5, 3, 8, 1, 2"
                  aria-label="Ввод пользовательского массива"
                  autocomplete="off"
                />
              </label>
              <div class="ряд-кнопок">
                <button type="button" id="кнопка-применить-массив" class="кнопка кнопка--вторичная" aria-label="Применить массив">
                  Применить
                </button>
                <button type="button" id="кнопка-случайный" class="кнопка кнопка--вторичная" aria-label="Сгенерировать случайный массив">
                  Случайный
                </button>
              </div>
              <label class="поле поле--файл">
                <span class="поле__метка">Загрузить из файла (.json / .txt)</span>
                <input
                  id="поле-файла"
                  type="file"
                  accept=".json,.txt,application/json,text/plain"
                  aria-label="Загрузить массив из файла"
                />
              </label>
            </section>

            <section class="блок блок--сетка" hidden aria-labelledby="заголовок-сетка">
              <h2 id="заголовок-сетка">Сетка</h2>
              <p class="подсказка">Кликайте по клеткам, чтобы ставить стены. Перетаскивание рисует стену.</p>
              <div class="ряд-кнопок" role="group" aria-label="Режим редактирования сетки">
                <button type="button" id="режим-стена" class="кнопка кнопка--вторичная кнопка--активна" aria-pressed="true" aria-label="Режим стены">
                  Стены
                </button>
                <button type="button" id="режим-старт" class="кнопка кнопка--вторичная" aria-pressed="false" aria-label="Поставить старт">
                  Старт
                </button>
                <button type="button" id="режим-финиш" class="кнопка кнопка--вторичная" aria-pressed="false" aria-label="Поставить финиш">
                  Финиш
                </button>
              </div>
              <label class="поле">
                <span class="поле__метка">Размер сетки: <strong id="значение-сетки">${t.размерСетки}</strong></span>
                <input
                  id="ползунок-сетки"
                  type="range"
                  min="8"
                  max="40"
                  value="${t.размерСетки}"
                  aria-label="Размер сетки"
                />
              </label>
              <button type="button" id="кнопка-очистить-сетку" class="кнопка кнопка--вторичная" aria-label="Очистить сетку">
                Очистить сетку
              </button>
            </section>

            <section class="блок" aria-labelledby="заголовок-управление">
              <h2 id="заголовок-управление">Управление</h2>
              <div class="ряд-кнопок ряд-кнопок--основное">
                <button type="button" id="кнопка-старт" class="кнопка кнопка--основная" aria-label="Запустить визуализацию">
                  Запустить
                </button>
                <button type="button" id="кнопка-пауза" class="кнопка кнопка--вторичная" aria-label="Пауза" disabled>
                  Пауза
                </button>
                <button type="button" id="кнопка-шаг" class="кнопка кнопка--вторичная" aria-label="Один шаг">
                  Шаг
                </button>
                <button type="button" id="кнопка-сброс" class="кнопка кнопка--вторичная" aria-label="Сбросить">
                  Сброс
                </button>
              </div>
            </section>

            <section class="блок" aria-labelledby="заголовок-встройка">
              <h2 id="заголовок-встройка">Встраивание</h2>
              <p class="подсказка">Скопируйте код виджета для образовательной платформы.</p>
              <button type="button" id="кнопка-встройка" class="кнопка кнопка--вторичная" aria-label="Скопировать код встраивания">
                Скопировать код виджета
              </button>
            </section>
          </aside>

          <section class="сцена" aria-label="Область визуализации">
            <div class="счётчики" role="status" aria-live="polite">
              <div class="счётчик">
                <span class="счётчик__метка">Шаги</span>
                <strong id="счётчик-шаги">0</strong>
              </div>
              <div class="счётчик">
                <span class="счётчик__метка">Сравнения</span>
                <strong id="счётчик-сравнения">0</strong>
              </div>
              <div class="счётчик">
                <span class="счётчик__метка">Перестановки</span>
                <strong id="счётчик-перестановки">0</strong>
              </div>
            </div>
            <p id="статус" class="статус" role="status" aria-live="polite">Готов к запуску</p>
            <div class="холст-обёртка">
              <canvas id="холст" role="img" aria-label="Холст визуализации алгоритма"></canvas>
            </div>
            <div class="легенда" id="легенда-сортировка">
              <span><i class="лег лег--столб"></i> Элемент</span>
              <span><i class="лег лег--активный"></i> Сравнение</span>
              <span><i class="лег лег--опора"></i> Опора (быстрая)</span>
              <span><i class="лег лег--готово"></i> Уже на месте</span>
            </div>
            <div class="легенда" id="легенда-сетка" hidden>
              <span><i class="лег лег--старт"></i> Старт</span>
              <span><i class="лег лег--финиш"></i> Финиш</span>
              <span><i class="лег лег--стена"></i> Стена</span>
              <span><i class="лег лег--посещение"></i> Посещено</span>
              <span><i class="лег лег--путь"></i> Путь</span>
              <span>Цифры — расстояние от старта</span>
            </div>
          </section>

          <aside class="плейлист" aria-label="Плейлист алгоритмов" ${e?"hidden":""}>
            <h2 id="заголовок-плейлист">Плейлист алгоритмов</h2>
            <p class="подсказка">Отметьте алгоритмы — они прогонятся подряд автоматически.</p>
            <div id="плейлист-список" class="плейлист__список" role="group" aria-labelledby="заголовок-плейлист">
              ${G(r)}
            </div>
            <p id="плейлист-порядок" class="плейлист__порядок" aria-live="polite">
              ${z(r)}
            </p>
            <p id="плейлист-статус" class="плейлист__статус" role="status" aria-live="polite">
              Плейлист готов
            </p>
            <div class="ряд-кнопок">
              <button type="button" id="кнопка-плейлист-старт" class="кнопка кнопка--основная" aria-label="Запустить плейлист">
                Запустить плейлист
              </button>
              <button type="button" id="кнопка-плейлист-стоп" class="кнопка кнопка--вторичная" aria-label="Остановить плейлист" disabled>
                Остановить
              </button>
            </div>
          </aside>
        </main>
      </div>

      <div id="страница-теория" class="страница" hidden>
        <main class="теория" aria-label="Теория и описание алгоритмов">
          <h2>Теория / Описание</h2>
          <p class="теория__вводная">
            Краткие объяснения алгоритмов визуализатора: идея, шаги, сложность и что смотреть на анимации.
          </p>
          <div class="теория__содержание">
            ${vt()}
          </div>
          <button type="button" id="кнопка-к-визуализации" class="кнопка кнопка--основная" aria-label="Вернуться к визуализации">
            К визуализации
          </button>
        </main>
      </div>

      <div id="уведомления" class="уведомления" aria-live="polite"></div>
    </div>
  `;const o=i.querySelector("#выбор-алгоритма"),n=i.querySelector("#ползунок-скорости"),a=i.querySelector("#значение-скорости"),l=i.querySelector("#переключатель-звука"),u=i.querySelector("#поле-массива"),p=i.querySelector("#поле-файла"),v=i.querySelector("#ползунок-сетки"),b=i.querySelector("#значение-сетки"),d=i.querySelector("#холст"),$=i.querySelector("#страница-визуализация"),C=i.querySelector("#страница-теория"),w=i.querySelector("#нав-визуализация"),T=i.querySelector("#нав-теория");o.value=t.алгоритм,o.addEventListener("change",()=>{s.наСменуАлгоритма(o.value)}),n.addEventListener("input",()=>{a.textContent=n.value,s.наСменуСкорости(Number(n.value))}),l.addEventListener("change",()=>{s.наПереключениеЗвука(l.checked)}),i.querySelector("#кнопка-применить-массив").addEventListener("click",()=>{s.наПрименитьМассив(u.value)}),i.querySelector("#кнопка-случайный").addEventListener("click",()=>{s.наСлучайныйМассив()}),p.addEventListener("change",()=>{const h=p.files?.[0];h&&(s.наЗагрузитьФайл(h),p.value="")}),u.addEventListener("keydown",h=>{h.key==="Enter"&&s.наПрименитьМассив(u.value)});const x=[["режим-стена","стена"],["режим-старт","старт"],["режим-финиш","финиш"]];x.forEach(([h,c])=>{i.querySelector(`#${h}`).addEventListener("click",()=>{x.forEach(([y])=>{const A=i.querySelector(`#${y}`),M=y===h;A.classList.toggle("кнопка--активна",M),A.setAttribute("aria-pressed",M?"true":"false")}),s.наРежимСетки(c)})}),i.querySelector("#кнопка-очистить-сетку").addEventListener("click",()=>{s.наОчиститьСетку()}),v.addEventListener("input",()=>{b.textContent=v.value,s.наСменитьРазмерСетки(Number(v.value))}),i.querySelector("#кнопка-старт").addEventListener("click",()=>{s.наСтарт()}),i.querySelector("#кнопка-пауза").addEventListener("click",()=>{s.наПауза()}),i.querySelector("#кнопка-шаг").addEventListener("click",()=>{s.наШаг()}),i.querySelector("#кнопка-сброс").addEventListener("click",()=>{s.наСброс()}),i.querySelector("#кнопка-встройка").addEventListener("click",()=>{s.наКопироватьВстройку()});const q=()=>["пузырьковая","быстрая","дейкстра"].filter(c=>!!i.querySelector(`.плейлист__чекбокс[data-алгоритм="${c}"]`)?.checked),_=()=>{i.querySelectorAll(".плейлист__чекбокс").forEach(h=>{h.addEventListener("change",()=>{s.наИзменениеПлейлиста(q())})})};_(),i.querySelector("#кнопка-плейлист-старт").addEventListener("click",()=>{s.наЗапускПлейлиста()}),i.querySelector("#кнопка-плейлист-стоп").addEventListener("click",()=>{s.наОстановкуПлейлиста()});const R=h=>{const c=h==="теория";$.hidden=c,C.hidden=!c,w.classList.toggle("навигация__кнопка--активна",!c),T.classList.toggle("навигация__кнопка--активна",c),w.setAttribute("aria-current",c?"false":"page"),T.setAttribute("aria-current",c?"page":"false")};w.addEventListener("click",()=>s.наСменуСтраницы("визуализация")),T.addEventListener("click",()=>s.наСменуСтраницы("теория")),i.querySelector("#кнопка-к-визуализации").addEventListener("click",()=>{s.наСменуСтраницы("визуализация")});const j=(h,c,y)=>{i.querySelector("#счётчик-шаги").textContent=String(h),i.querySelector("#счётчик-сравнения").textContent=String(c),i.querySelector("#счётчик-перестановки").textContent=String(y)},Q=h=>{i.querySelector("#статус").textContent=h},V=h=>{const c=h!=="дейкстра";i.querySelector(".блок--сортировка").hidden=!c,i.querySelector(".блок--сетка").hidden=c,i.querySelector("#легенда-сортировка").hidden=!c,i.querySelector("#легенда-сетка").hidden=c},tt=h=>{const c=i.querySelector("#кнопка-старт"),y=i.querySelector("#кнопка-пауза");c.disabled=h.идёт&&!h.пауза,y.disabled=!h.идёт,y.textContent=h.пауза?"Продолжить":"Пауза",c.textContent=h.идёт&&h.пауза?"Продолжить":"Запустить"},et=(h,c,y)=>{const A=i.querySelector("#плейлист-список");A.innerHTML=G(h),_(),i.querySelector("#плейлист-порядок").textContent=z(h);const M=i.querySelector("#плейлист-статус");y&&c>=0&&h[c]?M.textContent=`Сейчас: ${f[h[c]]} (${c+1}/${h.length})`:y?M.textContent="Плейлист воспроизводится…":M.textContent="Плейлист готов";const st=i.querySelector("#кнопка-плейлист-старт"),nt=i.querySelector("#кнопка-плейлист-стоп");st.disabled=y,nt.disabled=!y,A.querySelectorAll(".плейлист__пункт").forEach(H=>{const F=H.querySelector(".плейлист__чекбокс").dataset.алгоритм;if(!F)return;const rt=h.indexOf(F);H.classList.toggle("плейлист__пункт--текущий",y&&rt===c)})},it=h=>{o.value=h};return V(t.алгоритм),{холст:d,обновитьСчётчики:j,обновитьСтатус:Q,обновитьВидимостьПанелей:V,установитьСостояниеКнопок:tt,получитьПолеМассива:()=>u,показатьСтраницу:R,обновитьПлейлист:et,синхронизироватьВыборАлгоритма:it}}function wt(i){return`<iframe src="${`${i}#встройка=1`}" title="Визуализатор алгоритмов" width="100%" height="640" style="border:0;border-radius:16px;overflow:hidden" loading="lazy" allow="autoplay"></iframe>`}class St{контейнер;constructor(t){this.контейнер=t}показать(t,e="инфо",s=4e3){const r=document.createElement("div");r.className=`уведомление уведомление--${e}`,r.setAttribute("role",e==="ошибка"?"alert":"status"),r.textContent=t,this.контейнер.appendChild(r),requestAnimationFrame(()=>{r.classList.add("уведомление--видимо")}),window.setTimeout(()=>{r.classList.remove("уведомление--видимо"),window.setTimeout(()=>r.remove(),280)},s)}}const xt={пузырьковая:{фон:"#071a14",столб:"#1b6b5a",активный:"#ffe66d",опора:"#ffe66d",наМесте:"#7dcea0",готово:"#95d5b2",текст:"#d8f3dc",акцентПодписи:"#7dcea0"},быстрая:{фон:"#140f0a",столб:"#6b4f2a",активный:"#ffd166",опора:"#e76f51",наМесте:"#2a9d8f",готово:"#95d5b2",текст:"#f4e9d8",акцентПодписи:"#e76f51"}};class _t{холст;контекст;алгоритм="пузырьковая";состояние={массив:[],активные:[],опоры:[],наМесте:[],завершено:!1,подпись:""};constructor(t,e="пузырьковая"){const s=t.getContext("2d");if(!s)throw new Error("Не удалось получить контекст холста");this.холст=t,this.контекст=s,this.установитьАлгоритм(e)}установитьАлгоритм(t){this.алгоритм=t,this.состояние.подпись=f[t]}установитьМассив(t){this.состояние={массив:[...t],активные:[],опоры:[],наМесте:[],завершено:!1,подпись:f[this.алгоритм]},this.отрисовка()}применитьСобытие(t){if(this.состояние.массив=[...t.массив],this.состояние.активные=t.тип==="сравнение"||t.тип==="перестановка"?[...t.индексы]:[],t.опора!==void 0?this.состояние.опоры=[t.опора]:t.тип==="разделитель"?this.состояние.опоры=[...t.индексы]:t.тип==="готово"&&(this.состояние.опоры=[]),t.наМесте&&(this.состояние.наМесте=[...new Set([...this.состояние.наМесте,...t.наМесте])]),t.тип==="готово")this.состояние.завершено=!0,this.состояние.наМесте=this.состояние.массив.map((e,s)=>s),this.состояние.подпись=`${f[this.алгоритм]} — готово`;else if(t.сообщение)this.состояние.подпись=`${f[this.алгоритм]} · ${t.сообщение}`;else if(this.алгоритм==="быстрая"&&this.состояние.опоры.length>0){const e=this.состояние.опоры[0],s=this.состояние.массив[e];this.состояние.подпись=`${f.быстрая} · опора [${e}]=${s}`}else this.алгоритм==="пузырьковая"&&(this.состояние.подпись=`${f.пузырьковая} · соседние сравнения`);this.состояние.завершено=t.тип==="готово",this.отрисовка()}изменитьРазмер(t,e){const s=Math.min(window.devicePixelRatio||1,2);this.холст.width=Math.floor(t*s),this.холст.height=Math.floor(e*s),this.холст.style.width=`${t}px`,this.холст.style.height=`${e}px`,this.контекст.setTransform(s,0,0,s,0,0),this.отрисовка()}отрисовка(){const{width:t,height:e}=this.холст,s=Math.min(window.devicePixelRatio||1,2),r=t/s,o=e/s,n=this.контекст,a=this.состояние.массив,l=xt[this.алгоритм];if(n.clearRect(0,0,r,o),n.fillStyle=l.фон,n.fillRect(0,0,r,o),n.fillStyle=l.акцентПодписи,n.font="700 14px Manrope, sans-serif",n.textAlign="left",n.fillText(this.состояние.подпись||f[this.алгоритм],12,22),this.алгоритм==="быстрая"?(n.fillStyle=l.текст,n.font="12px Manrope, sans-serif",n.fillText("Оранжевый столбец — опора раздела",12,40)):(n.fillStyle=l.текст,n.font="12px Manrope, sans-serif",n.fillText("Светлые справа — уже «всплыли» на место",12,40)),a.length===0){n.fillStyle=l.текст,n.font="16px Manrope, sans-serif",n.textAlign="center",n.fillText("Массив пуст",r/2,o/2);return}const u=52,p=12,v=r-p*2,b=o-u-p-22,d=v/a.length,$=Math.max(...a,1);a.forEach((C,w)=>{const T=Math.max(C/$*b,4),x=p+w*d,q=u+(b-T);let _=l.столб;this.состояние.завершено?_=l.готово:this.состояние.опоры.includes(w)?_=l.опора:this.состояние.активные.includes(w)?_=l.активный:this.состояние.наМесте.includes(w)&&(_=l.наМесте);const R=Math.min(6,d/4);this.скруглённыйПрямоугольник(x+2,q,Math.max(d-4,2),T,R,_),this.состояние.опоры.includes(w)&&!this.состояние.завершено&&(n.fillStyle=l.опора,n.beginPath(),n.moveTo(x+d/2,q-10),n.lineTo(x+d/2-6,q-2),n.lineTo(x+d/2+6,q-2),n.closePath(),n.fill());const j=Math.min(13,Math.max(9,d-6));d>14&&(n.fillStyle=l.текст,n.font=`600 ${j}px JetBrains Mono, monospace`,n.textAlign="center",n.fillText(String(C),x+d/2,o-8))})}скруглённыйПрямоугольник(t,e,s,r,o,n){const a=this.контекст,l=Math.min(o,s/2,r/2);a.beginPath(),a.moveTo(t+l,e),a.arcTo(t+s,e,t+s,e+r,l),a.arcTo(t+s,e+r,t,e+r,l),a.arcTo(t,e+r,t,e,l),a.arcTo(t,e,t+s,e,l),a.closePath(),a.fillStyle=n,a.fill()}}function Y(i){return Array.from({length:i},()=>Array.from({length:i},()=>!1))}const g={фон:"#071a14",сетка:"#1b4332",стена:"#081c15",стенаОбводка:"#2d6a4f",старт:"#52b788",финиш:"#e76f51",посещённая:"#1d3557",рассмотрение:"#457b9d",путь:"#ffe66d",текущая:"#f4a261"};function E(i){return`${i.строка},${i.столбец}`}class $t{холст;контекст;состояние;режим="стена";рисование=!1;значениеРисования=!0;слушатели=[];constructor(t,e){const s=t.getContext("2d");if(!s)throw new Error("Не удалось получить контекст холста");this.холст=t,this.контекст=s,this.состояние={стены:Y(e),старт:{строка:1,столбец:1},финиш:{строка:e-2,столбец:e-2},посещённые:new Set,рассмотренные:new Set,путь:new Set,текущая:null,расстояния:new Map},this.привязатьСобытия()}уничтожить(){this.слушатели.forEach(t=>t()),this.слушатели=[]}установитьРежим(t){this.режим=t}сброситьСетку(t){const e=t??this.состояние.стены.length;this.состояние={стены:Y(e),старт:{строка:1,столбец:1},финиш:{строка:e-2,столбец:e-2},посещённые:new Set,рассмотренные:new Set,путь:new Set,текущая:null,расстояния:new Map},this.отрисовка()}очиститьПоиск(){this.состояние.посещённые.clear(),this.состояние.рассмотренные.clear(),this.состояние.путь.clear(),this.состояние.текущая=null,this.состояние.расстояния.clear(),this.отрисовка()}получитьСтены(){return this.состояние.стены.map(t=>[...t])}получитьСтарт(){return{...this.состояние.старт}}получитьФиниш(){return{...this.состояние.финиш}}отметитьПосещение(t,e){this.состояние.текущая=t,this.состояние.посещённые.add(E(t)),e!==void 0&&Number.isFinite(e)&&this.состояние.расстояния.set(E(t),e),this.отрисовка()}отметитьРассмотрение(t,e){this.состояние.рассмотренные.add(E(t)),e!==void 0&&Number.isFinite(e)&&!this.состояние.расстояния.has(E(t))&&this.состояние.расстояния.set(E(t),e),this.отрисовка()}показатьПуть(t){this.состояние.путь=new Set(t.map(E)),this.состояние.текущая=null,this.отрисовка()}изменитьРазмер(t,e){const s=Math.min(window.devicePixelRatio||1,2);this.холст.width=Math.floor(t*s),this.холст.height=Math.floor(e*s),this.холст.style.width=`${t}px`,this.холст.style.height=`${e}px`,this.контекст.setTransform(s,0,0,s,0,0),this.отрисовка()}отрисовка(){const t=Math.min(window.devicePixelRatio||1,2),e=this.холст.width/t,s=this.холст.height/t,r=this.состояние.стены.length,o=e/r,n=s/r,a=this.контекст;a.clearRect(0,0,e,s),a.fillStyle=g.фон,a.fillRect(0,0,e,s);for(let l=0;l<r;l++)for(let u=0;u<r;u++){const p=u*o,v=l*n,b=`${l},${u}`;let d=g.фон;this.состояние.стены[l][u]?d=g.стена:this.состояние.путь.has(b)?d=g.путь:this.состояние.текущая?.строка===l&&this.состояние.текущая?.столбец===u?d=g.текущая:this.состояние.посещённые.has(b)?d=g.посещённая:this.состояние.рассмотренные.has(b)&&(d=g.рассмотрение),a.fillStyle=d,a.fillRect(p,v,o+.5,n+.5),this.состояние.стены[l][u]&&(a.strokeStyle=g.стенаОбводка,a.strokeRect(p+1,v+1,o-2,n-2));const $=this.состояние.расстояния.get(b);$!==void 0&&!this.состояние.стены[l][u]&&o>=16&&n>=16&&(a.fillStyle=this.состояние.путь.has(b)?"#04110c":"#e9f5ef",a.font=`600 ${Math.min(12,o*.42)}px JetBrains Mono, monospace`,a.textAlign="center",a.textBaseline="middle",a.fillText(String($),p+o/2,v+n/2))}this.нарисоватьМаркер(this.состояние.старт,g.старт,o,n,"С"),this.нарисоватьМаркер(this.состояние.финиш,g.финиш,o,n,"Ф"),a.strokeStyle=g.сетка,a.lineWidth=1;for(let l=0;l<=r;l++)a.beginPath(),a.moveTo(l*o,0),a.lineTo(l*o,s),a.stroke(),a.beginPath(),a.moveTo(0,l*n),a.lineTo(e,l*n),a.stroke();a.fillStyle="#95d5b2",a.font="700 13px Manrope, sans-serif",a.textAlign="left",a.textBaseline="alphabetic",a.fillText("Поиск пути (Дейкстра) · цифры = расстояние от старта",8,16)}нарисоватьМаркер(t,e,s,r,o){const n=this.контекст,a=t.столбец*s+s/2,l=t.строка*r+r/2,u=Math.min(s,r)*.28;n.beginPath(),n.fillStyle=e,n.arc(a,l,u,0,Math.PI*2),n.fill(),s>=18&&(n.fillStyle="#04110c",n.font=`700 ${Math.min(11,u)}px Manrope, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(o,a,l))}привязатьСобытия(){const t=n=>{const a=this.холст.getBoundingClientRect(),l=n.clientX-a.left,u=n.clientY-a.top,p=this.состояние.стены.length,v=Math.floor(l/a.width*p),b=Math.floor(u/a.height*p);return b<0||v<0||b>=p||v>=p?null:{строка:b,столбец:v}},e=n=>{if(this.режим==="старт"){if(n.строка===this.состояние.финиш.строка&&n.столбец===this.состояние.финиш.столбец)return;this.состояние.стены[n.строка][n.столбец]=!1,this.состояние.старт=n,this.очиститьПоиск();return}if(this.режим==="финиш"){if(n.строка===this.состояние.старт.строка&&n.столбец===this.состояние.старт.столбец)return;this.состояние.стены[n.строка][n.столбец]=!1,this.состояние.финиш=n,this.очиститьПоиск();return}n.строка===this.состояние.старт.строка&&n.столбец===this.состояние.старт.столбец||n.строка===this.состояние.финиш.строка&&n.столбец===this.состояние.финиш.столбец||(this.состояние.стены[n.строка][n.столбец]=this.значениеРисования,this.очиститьПоиск())},s=n=>{n.preventDefault(),this.холст.setPointerCapture(n.pointerId);const a=t(n);a&&(this.рисование=!0,this.режим==="стена"&&(this.значениеРисования=!this.состояние.стены[a.строка][a.столбец]),e(a))},r=n=>{if(!this.рисование||this.режим!=="стена")return;const a=t(n);a&&e(a)},o=()=>{this.рисование=!1};this.холст.addEventListener("pointerdown",s),this.холст.addEventListener("pointermove",r),this.холст.addEventListener("pointerup",o),this.холст.addEventListener("pointercancel",o),this.холст.addEventListener("pointerleave",o),this.слушатели.push(()=>{this.холст.removeEventListener("pointerdown",s),this.холст.removeEventListener("pointermove",r),this.холст.removeEventListener("pointerup",o),this.холст.removeEventListener("pointercancel",o),this.холст.removeEventListener("pointerleave",o)})}}function Tt(i){return new Worker(""+new URL("sortWorker-DHCFoYkf.js",import.meta.url).href,{type:"module",name:i?.name})}function qt(i){return new Worker(""+new URL("pathWorker-DZmYbrKb.js",import.meta.url).href,{type:"module",name:i?.name})}function Mt(i){return Math.round(700-(i-1)*(692/99))}function Et(i=12){return Array.from({length:i},()=>Math.floor(Math.random()*99)+1)}class Lt{constructor(t){this.корень=t;const e=ft(),s=mt();this.встройка=!!s.встройка,this.настройки={...e,...s,массив:s.массив??e.массив},this.исходныйМассив=[...this.настройки.массив],s.страница==="теория"&&(this.страница="теория")}настройки;встройка;ui;уведомления;сортировкаВизуал=null;сеткаВизуал=null;очередь=[];индекс=0;счётчики={шаги:0,сравнения:0,перестановки:0};таймер=null;идёт=!1;наПаузе=!1;исходныйМассив=[];наблюдательРазмера=null;плейлист=lt();страница="визуализация";паузаМеждуТреками=null;запустить(){this.ui=gt(this.корень,this.настройки,this.встройка,{наСменуАлгоритма:e=>void this.сменитьАлгоритм(e),наСменуСкорости:e=>this.сменитьСкорость(e),наПереключениеЗвука:e=>this.переключитьЗвук(e),наПрименитьМассив:e=>this.применитьМассив(e),наЗагрузитьФайл:e=>void this.загрузитьФайл(e),наСлучайныйМассив:()=>this.сделатьСлучайныйМассив(),наСтарт:()=>void this.старт(),наПауза:()=>this.паузаИлиПродолжить(),наСброс:()=>this.сброс(),наШаг:()=>void this.одинШаг(),наРежимСетки:e=>this.сеткаВизуал?.установитьРежим(e),наОчиститьСетку:()=>this.очиститьСетку(),наСменитьРазмерСетки:e=>this.сменитьРазмерСетки(e),наКопироватьВстройку:()=>void this.копироватьВстройку(),наСменуСтраницы:e=>this.сменитьСтраницу(e),наИзменениеПлейлиста:e=>this.изменитьПлейлист(e),наЗапускПлейлиста:()=>void this.запуститьПлейлист(),наОстановкуПлейлиста:()=>this.остановитьПлейлистПользователем()},this.плейлист.элементы);const t=this.корень.querySelector("#уведомления");this.уведомления=new St(t),m.установитьВключён(this.настройки.звукВключён),this.подготовитьВизуализатор(),this.подключитьРесайз(),this.сохранить(),this.ui.обновитьПлейлист(this.плейлист.элементы,this.плейлист.текущийИндекс,this.плейлист.активен),this.ui.показатьСтраницу(this.страница),this.ui.обновитьСтатус("Готов к запуску"),k.инфо("Приложение запущено",{алгоритм:this.настройки.алгоритм})}подключитьРесайз(){const t=this.корень.querySelector(".холст-обёртка");if(!t)return;const e=()=>{if(this.страница!=="визуализация")return;const s=Math.max(t.clientWidth,280),r=Math.max(Math.min(window.innerHeight*.55,520),this.настройки.алгоритм==="дейкстра"?s*.85:280);this.сортировкаВизуал?.изменитьРазмер(s,r),this.сеткаВизуал?.изменитьРазмер(s,Math.min(s,r))};this.наблюдательРазмера=new ResizeObserver(e),this.наблюдательРазмера.observe(t),window.addEventListener("resize",e),e()}обновитьОтображениеПлейлиста(){this.ui.обновитьПлейлист(this.плейлист.элементы,this.плейлист.текущийИндекс,this.плейлист.активен)}сменитьСтраницу(t){this.страница=t,this.ui.показатьСтраницу(t),this.сохранить(),t==="визуализация"&&window.dispatchEvent(new Event("resize"))}изменитьПлейлист(t){if(this.плейлист.активен){this.уведомления.показать("Остановите плейлист, чтобы изменить состав.","ошибка"),this.обновитьОтображениеПлейлиста();return}this.плейлист={...this.плейлист,элементы:[...t],текущийИндекс:-1,активен:!1},this.обновитьОтображениеПлейлиста()}async запуститьПлейлист(){const t=ht(this.плейлист);if(this.плейлист=t.состояние,this.обновитьОтображениеПлейлиста(),t.ошибка||!t.алгоритм){m.воспроизвести("ошибка"),this.уведомления.показать(t.ошибка??"Не удалось запустить плейлист","ошибка");return}this.сменитьСтраницу("визуализация"),this.уведомления.показать("Плейлист запущен","успех"),await this.запуститьТрекПлейлиста(t.алгоритм)}остановитьПлейлистПользователем(){this.очиститьПаузуМеждуТреками(),this.плейлист=P(this.плейлист),this.обновитьОтображениеПлейлиста(),this.остановитьТаймер(),this.идёт=!1,this.наПаузе=!1,this.ui.установитьСостояниеКнопок({идёт:!1,пауза:!1}),this.ui.обновитьСтатус("Плейлист остановлен"),this.уведомления.показать("Плейлист остановлен","инфо")}async запуститьТрекПлейлиста(t){this.настройки.массив=[...this.исходныйМассив],this.сменитьАлгоритм(t,!1),this.ui.синхронизироватьВыборАлгоритма(t),this.обновитьОтображениеПлейлиста(),this.ui.обновитьСтатус(`Плейлист: ${f[t]}`),await this.старт()}очиститьПаузуМеждуТреками(){this.паузаМеждуТреками!==null&&(window.clearTimeout(this.паузаМеждуТреками),this.паузаМеждуТреками=null)}продолжитьПлейлистПослеТрека(){if(!this.плейлист.активен)return;const t=ct(this.плейлист);if(this.плейлист=t.состояние,this.обновитьОтображениеПлейлиста(),t.завершён){this.уведомления.показать("Плейлист завершён","успех"),this.ui.обновитьСтатус("Плейлист завершён");return}t.алгоритм&&(this.очиститьПаузуМеждуТреками(),this.паузаМеждуТреками=window.setTimeout(()=>{this.паузаМеждуТреками=null,this.запуститьТрекПлейлиста(t.алгоритм)},900))}подготовитьВизуализатор(){if(this.остановитьТаймер(),this.идёт=!1,this.наПаузе=!1,this.очередь=[],this.индекс=0,this.счётчики={шаги:0,сравнения:0,перестановки:0},this.ui.обновитьСчётчики(0,0,0),this.ui.установитьСостояниеКнопок({идёт:!1,пауза:!1}),this.ui.обновитьВидимостьПанелей(this.настройки.алгоритм),this.сеткаВизуал?.уничтожить(),this.сеткаВизуал=null,this.сортировкаВизуал=null,this.настройки.алгоритм==="дейкстра")this.сеткаВизуал=new $t(this.ui.холст,this.настройки.размерСетки),this.сеткаВизуал.отрисовка();else{const t=this.настройки.алгоритм==="быстрая"?"быстрая":"пузырьковая";this.сортировкаВизуал=new _t(this.ui.холст,t),this.сортировкаВизуал.установитьМассив(this.настройки.массив)}}сохранить(){pt(this.настройки),bt(this.настройки,this.встройка,this.страница)}сменитьАлгоритм(t,e=!0){e&&this.плейлист.активен&&(this.очиститьПаузуМеждуТреками(),this.плейлист=P(this.плейлист),this.обновитьОтображениеПлейлиста()),this.настройки.алгоритм=t,this.сохранить(),this.подготовитьВизуализатор();const s=this.корень.querySelector(".холст-обёртка");if(s){const r=Math.max(s.clientWidth,280),o=Math.max(Math.min(window.innerHeight*.55,520),280);this.сортировкаВизуал?.изменитьРазмер(r,o),this.сеткаВизуал?.изменитьРазмер(r,Math.min(r,o))}this.ui.синхронизироватьВыборАлгоритма(t),this.плейлист.активен||this.ui.обновитьСтатус("Алгоритм изменён. Готов к запуску")}сменитьСкорость(t){this.настройки.скорость=B(t),this.сохранить()}переключитьЗвук(t){this.настройки.звукВключён=t,m.установитьВключён(t),t&&m.разблокировать(),this.сохранить()}применитьМассив(t){const e=L(t);if(!e.успешно||!e.значение){m.воспроизвести("ошибка"),this.уведомления.показать(e.ошибка??"Некорректный массив","ошибка");return}this.настройки.массив=e.значение,this.исходныйМассив=[...e.значение],this.ui.получитьПолеМассива().value=e.значение.join(", "),this.сохранить(),this.подготовитьВизуализатор();const s=this.корень.querySelector(".холст-обёртка");this.сортировкаВизуал?.изменитьРазмер(Math.max(s.clientWidth,280),320),this.уведомления.показать("Массив применён","успех"),this.ui.обновитьСтатус("Массив обновлён")}async загрузитьФайл(t){const e=await dt(t);if(!e.успешно||!e.значение){m.воспроизвести("ошибка"),this.уведомления.показать(e.ошибка??"Не удалось загрузить файл","ошибка");return}this.применитьМассив(e.значение.join(", "))}сделатьСлучайныйМассив(){const t=Et();this.применитьМассив(t.join(", "))}очиститьСетку(){this.остановитьТаймер(),this.идёт=!1,this.наПаузе=!1,this.сеткаВизуал?.сброситьСетку(this.настройки.размерСетки),this.счётчики={шаги:0,сравнения:0,перестановки:0},this.ui.обновитьСчётчики(0,0,0),this.ui.установитьСостояниеКнопок({идёт:!1,пауза:!1}),this.ui.обновитьСтатус("Сетка очищена")}сменитьРазмерСетки(t){if(this.настройки.размерСетки=X(t),this.сохранить(),this.настройки.алгоритм==="дейкстра"){this.подготовитьВизуализатор();const e=this.корень.querySelector(".холст-обёртка"),s=Math.max(e.clientWidth,280);this.сеткаВизуал?.изменитьРазмер(s,s)}}async копироватьВстройку(){try{const t=wt(window.location.href.split("#")[0]??window.location.href);await navigator.clipboard.writeText(t),this.уведомления.показать("Код виджета скопирован в буфер обмена","успех")}catch{this.уведомления.показать("Не удалось скопировать. Разрешите доступ к буферу обмена.","ошибка")}}async старт(){if(await m.разблокировать(),this.идёт&&this.наПаузе){this.наПаузе=!1,this.ui.установитьСостояниеКнопок({идёт:!0,пауза:!1}),this.ui.обновитьСтатус("Воспроизведение…"),this.запланироватьШаг();return}if(!this.идёт)try{if(this.ui.обновитьСтатус("Вычисление шагов…"),await this.подготовитьОчередь(),this.очередь.length===0){this.уведомления.показать("Нет шагов для визуализации","ошибка");return}this.идёт=!0,this.наПаузе=!1,this.индекс=0,this.счётчики={шаги:0,сравнения:0,перестановки:0},this.ui.обновитьСчётчики(0,0,0),this.ui.установитьСостояниеКнопок({идёт:!0,пауза:!1}),this.ui.обновитьСтатус("Воспроизведение…"),this.запланироватьШаг()}catch(t){k.ошибка("Ошибка запуска",t),m.воспроизвести("ошибка"),this.уведомления.показать(t instanceof Error?t.message:"Не удалось запустить визуализацию","ошибка"),this.ui.обновитьСтатус("Ошибка запуска"),this.плейлист.активен&&(this.плейлист=P(this.плейлист),this.обновитьОтображениеПлейлиста())}}паузаИлиПродолжить(){this.идёт&&(this.наПаузе?(this.наПаузе=!1,this.ui.установитьСостояниеКнопок({идёт:!0,пауза:!1}),this.ui.обновитьСтатус("Воспроизведение…"),this.запланироватьШаг()):(this.наПаузе=!0,this.остановитьТаймер(),this.ui.установитьСостояниеКнопок({идёт:!0,пауза:!0}),this.ui.обновитьСтатус("Пауза")))}async одинШаг(){if(await m.разблокировать(),!this.идёт&&this.очередь.length===0)try{await this.подготовитьОчередь(),this.индекс=0,this.счётчики={шаги:0,сравнения:0,перестановки:0}}catch(t){this.уведомления.показать(t instanceof Error?t.message:"Ошибка подготовки шагов","ошибка");return}this.остановитьТаймер(),this.идёт=!0,this.наПаузе=!0,this.ui.установитьСостояниеКнопок({идёт:!0,пауза:!0}),this.выполнитьТекущийШаг()}сброс(){this.очиститьПаузуМеждуТреками(),this.плейлист.активен&&(this.плейлист=P(this.плейлист),this.обновитьОтображениеПлейлиста()),this.остановитьТаймер(),this.идёт=!1,this.наПаузе=!1,this.очередь=[],this.индекс=0,this.настройки.массив=[...this.исходныйМассив],this.подготовитьВизуализатор();const t=this.корень.querySelector(".холст-обёртка");if(t){const e=Math.max(t.clientWidth,280);this.сортировкаВизуал?.изменитьРазмер(e,320),this.сеткаВизуал?.изменитьРазмер(e,e)}this.ui.обновитьСтатус("Сброшено. Готов к запуску")}async подготовитьОчередь(){if(this.настройки.алгоритм==="дейкстра"){if(!this.сеткаВизуал)throw new Error("Сетка не инициализирована");this.сеткаВизуал.очиститьПоиск();const s=await this.вычислитьПутьВВоркере(this.сеткаВизуал.получитьСтены(),this.сеткаВизуал.получитьСтарт(),this.сеткаВизуал.получитьФиниш());this.очередь=s;return}const t=[...this.настройки.массив];this.сортировкаВизуал?.установитьМассив(t);const e=await this.вычислитьСортировкуВВоркере(this.настройки.алгоритм,t);this.очередь=e}вычислитьСортировкуВВоркере(t,e){return new Promise((s,r)=>{const o=new Tt,n=window.setTimeout(()=>{o.terminate(),r(new Error("Вычисление сортировки заняло слишком много времени"))},15e3);o.onmessage=a=>{window.clearTimeout(n),o.terminate();const l=a.data;if(l.тип==="ошибка"){r(new Error(l.сообщение));return}s(l.события)},o.onerror=()=>{window.clearTimeout(n),o.terminate(),r(new Error("Сбой фонового вычисления сортировки"))},o.postMessage({тип:t,массив:e})})}вычислитьПутьВВоркере(t,e,s){return new Promise((r,o)=>{const n=new qt,a=window.setTimeout(()=>{n.terminate(),o(new Error("Поиск пути занял слишком много времени"))},15e3);n.onmessage=l=>{window.clearTimeout(a),n.terminate();const u=l.data;if(u.тип==="ошибка"){o(new Error(u.сообщение));return}r(u.события)},n.onerror=()=>{window.clearTimeout(a),n.terminate(),o(new Error("Сбой фонового поиска пути"))},n.postMessage({стены:t,старт:e,финиш:s})})}запланироватьШаг(){this.остановитьТаймер(),!(!this.идёт||this.наПаузе)&&(this.таймер=window.setTimeout(()=>{this.выполнитьТекущийШаг(),this.идёт&&!this.наПаузе&&this.запланироватьШаг()},Mt(this.настройки.скорость)))}выполнитьТекущийШаг(){if(this.индекс>=this.очередь.length){this.завершитьВоспроизведение();return}const t=this.очередь[this.индекс];this.индекс+=1,this.счётчики.шаги+=1,this.настройки.алгоритм==="дейкстра"?this.обработатьСобытиеПути(t):this.обработатьСобытиеСортировки(t),this.ui.обновитьСчётчики(this.счётчики.шаги,this.счётчики.сравнения,this.счётчики.перестановки),this.индекс>=this.очередь.length&&this.завершитьВоспроизведение()}обработатьСобытиеСортировки(t){this.сортировкаВизуал?.применитьСобытие(t),t.тип==="сравнение"?(this.счётчики.сравнения+=1,m.воспроизвести("тик"),this.ui.обновитьСтатус("Сравнение элементов…")):t.тип==="перестановка"?(this.счётчики.перестановки+=1,m.воспроизвести("свист"),this.ui.обновитьСтатус("Перестановка…")):t.тип==="разделитель"?this.ui.обновитьСтатус("Выбрана опора"):t.тип==="готово"&&(m.воспроизвести("динь"),this.ui.обновитьСтатус("Сортировка завершена"))}обработатьСобытиеПути(t){t.тип==="посещение"&&t.ячейка?(this.счётчики.сравнения+=1,this.сеткаВизуал?.отметитьПосещение(t.ячейка,t.расстояние),m.воспроизвести("тик"),this.ui.обновитьСтатус(t.расстояние!==void 0?`Обход · расстояние ${t.расстояние}`:"Обход клетки…")):t.тип==="рассмотрение"&&t.ячейка?this.сеткаВизуал?.отметитьРассмотрение(t.ячейка,t.расстояние):t.тип==="путь"&&t.путь?(this.сеткаВизуал?.показатьПуть(t.путь),this.счётчики.перестановки=t.путь.length,m.воспроизвести("динь"),this.ui.обновитьСтатус(`Путь найден (${t.путь.length} клеток)`)):t.тип==="готово"?t.путь&&(this.сеткаВизуал?.показатьПуть(t.путь),m.воспроизвести("динь"),this.ui.обновитьСтатус("Путь найден")):t.тип==="нет_пути"&&(m.воспроизвести("ошибка"),this.ui.обновитьСтатус(t.сообщение??"Путь не найден"),this.уведомления.показать(t.сообщение??"Путь не найден","ошибка"))}завершитьВоспроизведение(){if(this.остановитьТаймер(),this.идёт=!1,this.наПаузе=!1,this.ui.установитьСостояниеКнопок({идёт:!1,пауза:!1}),!this.ui)return;const t=this.корень.querySelector("#статус")?.textContent??"";!t.includes("не найден")&&!t.includes("завершена")&&!t.includes("найден")&&this.ui.обновитьСтатус("Готово"),this.плейлист.активен&&this.продолжитьПлейлистПослеТрека()}остановитьТаймер(){this.таймер!==null&&(window.clearTimeout(this.таймер),this.таймер=null)}}const W=document.querySelector("#приложение");if(!W)k.ошибка("Корневой элемент #приложение не найден");else try{new Lt(W).запустить()}catch(i){k.ошибка("Критическая ошибка запуска",i),W.innerHTML=`
      <div class="критическая-ошибка" role="alert">
        <h1>Не удалось запустить приложение</h1>
        <p>Обновите страницу. Если ошибка повторяется, проверьте поддержку браузером Canvas и Web Workers.</p>
      </div>
    `}
//# sourceMappingURL=index-B5hXVuGI.js.map
