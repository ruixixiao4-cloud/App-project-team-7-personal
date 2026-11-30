import * as React from "react";
import { createRoot } from "react-dom/client";

// ==========================================
// 1. 데이터 및 설정
// ==========================================

const ICONS = {
    nav: {
        home: "images/home.svg",
        search: "images/search.svg",
        fav: "images/star.svg",
        history: "images/file.svg"
    },
    header: {
        menu: "images/filter.svg",
        search: "images/search.svg",
        bell: "images/bell.svg",
        user: "images/user.svg",
        back: "images/back.svg",
        logo: "images/logo.png",
        logowhite: "images/logo_white.png"
    },
    actions: {
        starOn: "images/star_yellow.png",
        starOff: "images/star_gray.png",
        share: "images/share.svg",
        check: "images/check.svg",
        cancel: "images/cancel.svg"
    }
};

const RECENT_ROOMS = [
    { 
        id: 101, title: "학생복지관 3층 Exchange Box", image: "images/example6.png", isFav: false, label: "최근 검색",
        capacity: "수용 인원: 최대 5명", timeRange: "이용 가능 시간대: 12:00 ~ 14:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O"
    },
    { 
        id: 102, title: "학술정보관 1층 커리어 룸", image: "images/example1.png", isFav: true, label: "최근 사용",
        capacity: "수용 인원: 최대 5명", timeRange: "이용 가능 시간대: 12:00 ~ 14:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O"
    },
    { 
        id: 103, title: "학술정보관 4층 그룹스터디룸", image: "images/example2.png", isFav: true,
        capacity: "수용 인원: 최대 8명", timeRange: "이용 가능 시간대: 12:00 ~ 16:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O"
    }
];

const HOME_LIST_ROOMS = [
    { 
        id: 201, title: "제1공학관 1층 해동스터디룸 4호", timeRange: "10:30 ~ 12:00", maxTime: "최대 2시간", extend: "불가", penalty: "있음", projector: "없음", image: "images/example5.png" 
    },
    { 
        id: 202, title: "ERICA학술정보관 1층 커리어홀", timeRange: "13:00 ~ 15:00", maxTime: "최대 3시간", extend: "가능", penalty: "없음", projector: "있음", image: "images/example1.png" 
    }
];

const SEARCH_ALT_ROOMS = [
    { id: 301, title: "학술정보관 1층 커리어 룸", capacity: "수용 인원: 최대 5명", time: "이용 가능 시간대: 12:00 ~ 14:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O", image: "images/example1.png", isFav: true },
    { id: 302, title: "학술정보관 4층 그룹스터디룸", capacity: "수용 인원: 최대 8명", time: "이용 가능 시간대: 12:00 ~ 16:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O", image: "images/example2.png", isFav: true }
];

const SEARCH_LIST_ROOMS = [
    { id: 401, title: "제1공학관 105호(PBL강의실)", capacity: "수용 인원: 최대 30명", time: "이용 가능 시간대: 13:00 ~ 18:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 X", image: "images/example3.png", isFav: false },
    { id: 402, title: "창업교육센터 Knowledge Bunker", capacity: "수용 인원: 최대 6명", time: "이용 가능 시간대: 09:00 ~ 18:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O", image: "images/example4.png", isFav: false }
];

const RECENT_USAGE_DATA = [
    { id: 901, title: "제1공학관 105호(PBL강의실)", capacity: "수용 인원: 최대 30명", time: "이용 가능 시간대: 13:00 ~ 18:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 X", image: "images/example3.png", isFav: false },
    { id: 902, title: "창업교육센터 Knowledge Bunker", capacity: "수용 인원: 최대 6명", time: "이용 가능 시간대: 09:00 ~ 18:00", equip: "장비: 빔프로젝터 O, 멀티콘센트 O", image: "images/example4.png", isFav: false }
];

const WEEKDAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DEFAULT_BOOKING_DURATION = 60;
const BOOKING_DURATIONS = new Map([[60, "1시간"], [90, "1시간 30분"], [120, "2시간"]]);
const BOOKING_STEP_MINUTES = 30;
const DEFAULT_SEARCH_BOOKING = { date: null, startTime: "", duration: DEFAULT_BOOKING_DURATION, people: 1 };

const TAGS_PURPOSE = ["전체", "팀 프로젝트", "개인 학습", "동아리 활동", "면접/발표 연습", "기타"];
const TAGS_EQUIP = ["화이트보드", "빔프로젝터", "모니터", "멀티 콘센트", "기타"];

const getKnownEquipmentStatus = (room, tag) => {
    if (tag === "빔프로젝터") {
        if (room.projector === "있음") return true;
        if (room.projector === "없음") return false;
    }

    const patterns = {
        "화이트보드": /화이트\s*보드\s*([ox])/i,
        "빔프로젝터": /빔\s*프로젝터\s*([ox])/i,
        "모니터": /모니터\s*([ox])/i,
        "멀티 콘센트": /멀티\s*콘센트\s*([ox])/i,
        "기타": /기타\s*([ox])/i
    };
    const match = (room.equip || "").match(patterns[tag]);
    if (!match) return null;
    return match[1].toLowerCase() === "o";
};

const ROOM_DEMO_META = {
    "제1공학관 1층 해동스터디룸 4호": { maxCapacity: 8, purposes: ["팀 프로젝트", "개인 학습"] },
    "ERICA학술정보관 1층 커리어홀": { maxCapacity: 5, purposes: ["개인 학습", "면접/발표 연습"] },
    "학생복지관 3층 Exchange Box": { maxCapacity: 5, purposes: ["팀 프로젝트", "동아리 활동"] },
    "학술정보관 1층 커리어 룸": { maxCapacity: 5, purposes: ["개인 학습", "면접/발표 연습"] },
    "학술정보관 4층 그룹스터디룸": { maxCapacity: 8, purposes: ["팀 프로젝트", "개인 학습"] },
    "제1공학관 105호(PBL강의실)": { maxCapacity: 30, purposes: ["팀 프로젝트", "면접/발표 연습"] },
    "창업교육센터 Knowledge Bunker": { maxCapacity: 6, purposes: ["팀 프로젝트", "동아리 활동"] }
};

const getBuildingName = (title) => {
    const match = title.match(/^.*?(?:관|센터|대학)/);
    return match ? match[0] : title.split(/[ (]/)[0];
};

const normalizeSearchText = (value) => (value || "").toLocaleLowerCase().replace(/[\s_.,:;()\-]+/g, "");

const ALL_ROOMS = (() => {
    const source = [...RECENT_ROOMS, ...HOME_LIST_ROOMS, ...SEARCH_ALT_ROOMS, ...SEARCH_LIST_ROOMS];
    const roomsByName = new Map();
    source.forEach((room) => {
        const key = normalizeSearchText(room.title);
        const existing = roomsByName.get(key);
        if (existing) {
            existing.isFav = existing.isFav || room.isFav || false;
            return;
        }

        const demoMeta = ROOM_DEMO_META[room.title] || {};
        const capacityMatch = (room.capacity || "").match(/(\d+)\s*명/);
        const timeRange = (room.timeRange || room.time || "").replace(/^이용 가능 시간대:\s*/, "");
        const maxCapacity = Number(capacityMatch ? capacityMatch[1] : demoMeta.maxCapacity) || 1;
        roomsByName.set(key, {
            ...room,
            building: getBuildingName(room.title),
            capacity: room.capacity || `수용 인원: 최대 ${maxCapacity}명`,
            time: undefined,
            timeRange,
            maxCapacity,
            purposes: demoMeta.purposes || [],
            equipmentAvailability: Object.fromEntries(
                TAGS_EQUIP.map((tag) => [tag, getKnownEquipmentStatus(room, tag)])
            )
        });
    });
    return Array.from(roomsByName.values());
})();

const STORAGE_KEYS = {
    activity: "where-hanyang-activity",
    reservations: "where-hanyang-reservations",
    favorites: "where-hanyang-favorites",
    notifications: "where-hanyang-notifications",
    recentSearches: "where-hanyang-recent-searches"
};

const DEMO_PROFILE = {
    displayName: "데모 사용자",
    userId: "DEMO-ERICA-001",
    campus: "ERICA 캠퍼스",
    accountType: "로그인 없는 시연용 프로필"
};

const ROOM_IDS = new Set(ALL_ROOMS.map((room) => room.id));
const DEFAULT_FAVORITES = ALL_ROOMS.filter((room) => room.isFav).map((room) => room.id);
const DEFAULT_SEARCHES = ["학생복지관", "학술정보관", "소프트웨어융합대학"];
const MAX_SEARCH_LENGTH = 200;
const ACTIVITY_READ_ERROR = "저장된 예약 기록을 읽을 수 없습니다. 원본 기록은 보존되며 예약 변경은 일시 중지됩니다.";
const STORAGE_LOCK_ERROR = "동시 사용을 보호할 수 없습니다. HTTPS 또는 localhost의 지원 브라우저에서 다시 시도해 주세요.";
const ACTIVITY_SYNC_ERROR = "다른 탭의 변경 사항이 아직 동기화되지 않았습니다. 잠시 후 다시 시도해 주세요.";
const ACTIVITY_REVISION_LOCK = `${STORAGE_KEYS.activity}:revision:`;
const supportsStorageLocks = () => typeof navigator.locks?.request === "function";

const readStoredArray = (key, fallback = []) => {
    try {
        const stored = window.localStorage.getItem(key);
        if (stored === null) return fallback;
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

const readFavorites = () => Array.from(new Set(
    readStoredArray(STORAGE_KEYS.favorites, DEFAULT_FAVORITES).filter((id) => ROOM_IDS.has(id))
));

const readRecentSearches = () => Array.from(new Set(
    readStoredArray(STORAGE_KEYS.recentSearches, DEFAULT_SEARCHES)
        .filter((term) => typeof term === "string" && term.trim())
        .map((term) => term.trim().slice(0, MAX_SEARCH_LENGTH))
)).slice(0, 8);

const normalizeReservation = (item) => {
    if (!item || typeof item.id !== "string" || !item.id || !parseLocalDate(item.date)) return null;
    const roomId = typeof item.roomId === "string" && /^\d+$/.test(item.roomId) ? Number(item.roomId) : item.roomId;
    const start = toMinutes(item.startTime);
    const end = toMinutes(item.endTime);
    if (!Number.isSafeInteger(roomId) || roomId < 1 || start === null || end === null || start >= end ||
        !["confirmed", "canceled"].includes(item.status)) return null;

    return {
        ...item,
        roomId,
        title: typeof item.title === "string" ? item.title : "",
        image: typeof item.image === "string" && /^images\/[\w .-]+\.png$/i.test(item.image) ? item.image : "",
        people: Number.isSafeInteger(item.people) && item.people > 0 ? item.people : null
    };
};

const readActivity = () => {
    const stored = window.localStorage.getItem(STORAGE_KEYS.activity);
    // 기존 브라우저의 기록은 첫 변경까지 원래 키에서 읽습니다.
    const activity = stored === null ? {
        reservations: JSON.parse(window.localStorage.getItem(STORAGE_KEYS.reservations) ?? "[]"),
        notifications: readStoredArray(STORAGE_KEYS.notifications)
    } : JSON.parse(stored);
    if (!Array.isArray(activity?.reservations)) throw new Error(ACTIVITY_READ_ERROR);
    const reservations = [];
    const invalidReservations = [];
    const seen = new Set();
    for (const item of activity.reservations) {
        const reservation = normalizeReservation(item);
        if (!reservation || seen.has(reservation.id)) {
            // 읽을 수 없는 레코드도 원본을 유지합니다.
            invalidReservations.push(item);
            continue;
        }
        seen.add(reservation.id);
        reservations.push(reservation);
    }
    const notifications = Array.isArray(activity.notifications) ? activity.notifications : [];
    return {
        revision: Number.isSafeInteger(activity.revision) && activity.revision > 0 ? activity.revision : 0,
        reservations,
        invalidReservations,
        issue: invalidReservations.length ? "일부 예약 기록을 표시할 수 없습니다. 원본 기록은 보존됩니다." : "",
        notifications: notifications.filter((item) => item && typeof item.id === "string" &&
            typeof item.title === "string" && typeof item.message === "string")
            .map((item) => ({ ...item, createdAt: typeof item.createdAt === "string" ? item.createdAt : "", isRead: item.isRead === true }))
    };
};

const readLatestActivity = async () => {
    // A lock can be granted before a different tab's localStorage cache has received the last write.
    const { held } = await navigator.locks.query();
    const latestRevision = Math.max(0, ...held.filter(({ name }) => name.startsWith(ACTIVITY_REVISION_LOCK))
        .map(({ name }) => Number(name.slice(ACTIVITY_REVISION_LOCK.length))).filter(Number.isSafeInteger));
    const current = readActivity();
    if (current.revision >= latestRevision) return current;

    return new Promise((resolve, reject) => {
        const finish = () => {
            clearTimeout(timeout);
            window.removeEventListener('storage', sync);
        };
        const sync = (event) => {
            if (event.key !== STORAGE_KEYS.activity && event.key !== null) return;
            try {
                const latest = readActivity();
                if (latest.revision < latestRevision) return;
                finish();
                resolve(latest);
            } catch (error) {
                finish();
                reject(error);
            }
        };
        const timeout = setTimeout(() => { finish(); reject(new Error(ACTIVITY_SYNC_ERROR)); }, 2000);
        window.addEventListener('storage', sync);
    });
};

const holdActivityRevision = (revision) => new Promise((acquired, reject) => {
    navigator.locks.request(`${ACTIVITY_REVISION_LOCK}${revision}`, () => new Promise((release) => acquired(release)))
        .catch(reject);
});

const loadActivity = () => {
    try {
        return readActivity();
    } catch {
        return { reservations: [], notifications: [], issue: ACTIVITY_READ_ERROR };
    }
};

const formatLocalDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const parseLocalDate = (value) => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return formatLocalDate(date) === value ? date : null;
};

const formatDisplayDate = (value) => value.replace(/-/g, ".");

const toMinutes = (value) => {
    if (typeof value !== "string") return null;
    const match = value.match(/^(\d{1,2}):(\d{2})$/);
    if (!match) return null;
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (hours > 24 || minutes > 59 || (hours === 24 && minutes !== 0)) return null;
    return hours * 60 + minutes;
};

const formatTime = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

const getRoomTimeWindow = (room) => {
    const match = (room.timeRange || "").match(/(\d{1,2}:\d{2})\s*[~\-]\s*(\d{1,2}:\d{2})/);
    if (!match) return null;
    const start = toMinutes(match[1]);
    const end = toMinutes(match[2]);
    return start !== null && end !== null && start < end ? { start, end } : null;
};

const getAvailableSlots = (room, date, duration, reservations, now) => {
    const hours = getRoomTimeWindow(room);
    if (!hours || !BOOKING_DURATIONS.has(duration)) return [];
    const today = formatLocalDate(now);
    if (!parseLocalDate(date) || date < today) return [];
    const isToday = date === today;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const occupied = reservations
        .filter((reservation) => reservation.status === "confirmed" && reservation.roomId === room.id && reservation.date === date)
        .map((reservation) => [toMinutes(reservation.startTime), toMinutes(reservation.endTime)]);
    const slots = [];
    for (let start = hours.start; start + duration <= hours.end; start += BOOKING_STEP_MINUTES) {
        if (isToday && start <= currentMinutes) continue;
        const end = start + duration;
        const hasConflict = occupied.some(([existingStart, existingEnd]) => existingStart < end && existingEnd > start);
        if (!hasConflict) slots.push({ startTime: formatTime(start), endTime: formatTime(end) });
    }
    return slots;
};

const BookingDurationField = ({ value, onChange, disabled }) => (
    <label>이용 시간
        <select name="duration" value={value} disabled={disabled} onChange={(event) => onChange(Number(event.target.value))}>
            {[...BOOKING_DURATIONS].map(([minutes, label]) => <option key={minutes} value={minutes}>{label}</option>)}
        </select>
    </label>
);

// ==========================================
// 2. 공통 공간 카드 컴포넌트 (검색/즐겨찾기/내역)
// ==========================================
const CommonRoomCard = ({ room, type = 'green', btn1 = '상세 보기', btn2 = '예약하기', onBtn1Click, onBtn2Click, isFavorite = room.isFav || false, onToggleFavorite, focusKey, availableSlot }) => {
    return (
        <div className={`search-card ${type}`}>
            {onToggleFavorite && <button type="button" className="plain-button star-img-btn"
                aria-label={`${room.title} 즐겨찾기`} aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(room)}>
                <img src={isFavorite ? ICONS.actions.starOn : ICONS.actions.starOff} alt="" />
            </button>}

            <div className="sc-top">
                {room.image && <img src={room.image} className="sc-img" alt={room.title} loading="lazy" />}
                <div className="sc-info">
                    <div className="sc-title">{room.title}</div>
                    {room.capacity && <div>👤 {room.capacity}</div>}
                    {room.time && <div>🕒 {room.time}</div>}
                    {room.timeRange && <div>🕒 운영 시간: {room.timeRange}</div>}
                    {availableSlot && <div className="search-card-slot">예약 가능: {availableSlot.startTime} ~ {availableSlot.endTime}</div>}
                    {room.equip && <div>💻 {room.equip}</div>}
                </div>
            </div>
            
            {btn1 && (
                <div className="sc-btns">
                    <button className="btn-slate" data-focus-key={focusKey || `room-${type}-${room.id}`} onClick={onBtn1Click}>{btn1}</button>
                    {btn2 && (
                        <button className="btn-mint" onClick={onBtn2Click}>{btn2}</button>
                    )}
                </div>
            )}
        </div>
    );
};

// ==========================================
// 3. 홈 화면 리스트 카드 컴포넌트
// ==========================================
const HomeListCard = ({ room, onClick }) => {
    return (
        <button type="button" className="plain-button home-room-card" data-focus-key={`home-room-${room.id}`} onClick={onClick}>
            <img src={room.image} className="home-room-img" alt="" loading="lazy" />
            <span className="home-room-content">
                <span className="home-room-title">{room.title}</span>
                <span className="home-room-time">{room.timeRange}</span>
                <span className="home-room-detail">1회 최대 2시간 (시연용)</span>
                <span className="home-room-detail">
                    빔프로젝터 여부: <span className={room.projector === '없음' ? 'text-red' : room.projector === '있음' ? 'text-blue' : ''}>({room.projector})</span>
                </span>
            </span>
        </button>
    );
};

// ==========================================
// 4. 상세 보기 컴포넌트
// ==========================================
const DetailView = ({ room, titleRef, onBack, onReserve, isFromHistory = false, activeTab, reservation, isFavorite, onToggleFavorite, onShare, onLocation }) => {
    const equipment = room.equipmentAvailability || {};
    const knownEquipment = TAGS_EQUIP.filter((tag) => typeof equipment[tag] === "boolean");
    return (
        <>
            <div className="fav-header-simple">
                <button type="button" className="plain-button back-icon-img" onClick={onBack} aria-label="뒤로 가기">
                    <img src={ICONS.header.back} alt="" />
                </button>
                <h1 ref={titleRef} className="detail-heading" tabIndex={-1}>공간 상세</h1>
            </div>

            <div className="content detail-content-wrapper">
                <div className="detail-top-row">
                    {room.image && <img src={room.image} className="detail-main-img" alt={room.title} />}
                    <div className="detail-header-info">
                        <div className="detail-room-name-badge">{room.title}</div>
                        {room.building && <button className="btn-location-detail" onClick={onLocation}>📍 상세 위치</button>}
                    </div>
                </div>

                {/* 즐겨찾기 탭에서는 예약 정보 숨김 */}
                {activeTab !== 'fav' && (
                    <>
                        <div className="detail-section-label">예약 정보</div>
                        <div className="detail-info-box">
                            {reservation ? (
                                <>
                                    <div>🕒 {formatDisplayDate(reservation.date)} {reservation.startTime} ~ {reservation.endTime}</div>
                                    <div className="detail-user-count">👤 사용 인원: {reservation.people ? `${reservation.people}명` : "정보 없음"}</div>
                                </>
                            ) : (
                                <>
                                <div>🕒 운영 시간: {room.timeRange || "시간 정보 없음"}</div>
                                    <div className="detail-user-count">👤 수용 인원: 최대 {room.maxCapacity}명</div>
                                </>
                            )}
                        </div>
                    </>
                )}

                <div className="detail-section-label">공간 설비/환경</div>
                <div className="detail-info-box">
                    <div className="fac-env-container">
                        <div className="fac-column">
                            <div className="fac-header">&lt;설비 항목&gt;</div>
                            <div className="fac-tag-wrapper">
                                {knownEquipment.length ? knownEquipment.map((tag) => (
                                    <div className="fac-tag" key={tag}>{tag}: {equipment[tag] ? "있음" : "없음"}</div>
                                )) : <div className="fac-tag">확인된 설비 정보 없음</div>}
                            </div>
                        </div>
                        <div className="env-column">
                            <div className="env-header">&lt;공간 환경&gt;</div>
                            <div className="env-bubble">"조용한 환경에서 집중할 수 있어요."</div>
                            <div className="env-bubble">"대화 가능한 협업형 공간이에요."</div>
                            <div className="env-bubble">"밝은 조명으로 학습에 적합해요."</div>
                        </div>
                    </div>
                </div>

                <div className="detail-section-label">예약 규정</div>
                <div className="detail-info-box">
                    <ul className="rules-list">
                        <li>1. 시연용 예약은 한 번에 최대 2시간까지 가능합니다.</li>
                        <li>2. 날짜를 선택하면 해당 공간에 예약 가능한 시간이 표시됩니다.</li>
                        <li>3. 예약 내역에서 확정된 예약을 취소할 수 있습니다.</li>
                    </ul>
                </div>

                <div className="detail-action-area">
                    <button
                        className={`btn-action-cancel ${isFromHistory ? 'btn-action-cancel-red' : 'btn-action-reserve'}`}
                        onClick={onReserve}
                        disabled={isFromHistory && reservation && reservation.status === "canceled"}
                    >
                        {isFromHistory ? (reservation && reservation.status === "canceled" ? '취소 완료' : '취소하기') : '예약하기'}
                    </button>
                    <div className="btn-action-row">
                        <button className="btn-action-sub" onClick={onShare}>
                            <img src={ICONS.actions.share} className="action-icon" alt="" /> 공유하기
                        </button>
                        {onToggleFavorite && <button className="btn-action-sub" onClick={() => onToggleFavorite(room)}>
                            <img src={isFavorite ? ICONS.actions.starOn : ICONS.actions.starOff} className="action-icon" alt="" />
                            {isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}
                        </button>}
                    </div>
                </div>
            </div>
        </>
    );
};

// ==========================================
// 5. 예약 성공/취소 화면 컴포넌트
// ==========================================
const ResultButton = ({ onConfirm, children }) => {
    const [canReturn, setCanReturn] = React.useState(false);
    React.useEffect(() => {
        // 확인 버튼의 연속 클릭이 새 화면의 버튼까지 누르지 않도록 합니다.
        const timeout = setTimeout(() => setCanReturn(true), 500);
        return () => clearTimeout(timeout);
    }, []);

    return <button className="btn-success-home" disabled={!canReturn}
        onClick={(event) => { if (event.detail < 2) onConfirm(); }}>{children}</button>;
};

const ReservationResult = ({ room, reservation, canceled, titleRef, onConfirm }) => {
    return (
        <div className="app-container">
            <div className="success-screen">
                <div className={`success-icon-wrapper${canceled ? " red-bg" : ""}`}>
                    <img src={canceled ? ICONS.actions.cancel : ICONS.actions.check} className="success-icon" alt="" />
                </div>
                <h1 ref={titleRef} className="success-title" tabIndex={-1}>
                    {canceled ? "예약이 취소되었습니다." : "예약이 확정되었습니다!"}
                </h1>
                <div className="success-room-card">
                    {room.image && <img src={room.image} className="success-room-img" alt={room.title} />}
                    <div className="success-room-info">
                        <div className="success-room-title">{room.title}</div>
                        <div className="success-room-time">
                            {formatDisplayDate(reservation.date)} {reservation.startTime} ~ {reservation.endTime} · {canceled ? "취소 완료" : `${reservation.people}명`}
                        </div>
                    </div>
                </div>
                {!canceled && <div className="success-message">
                    예약 내역은 [예약 내역] 탭에서<br />확인 가능합니다.
                </div>}
                <ResultButton onConfirm={onConfirm}>{canceled ? "예약 내역 확인하기" : "홈으로 돌아가기"}</ResultButton>
            </div>
        </div>
    );
};
// ==========================================
// 6. 헤더 및 필터 컴포넌트
// ==========================================
const CommonHeader = ({ searchQuery, onSearchChange, onSearchFocus, onSearch, filterButtonRef, showFilter, onToggleFilter, onNotifications, onProfile, unreadNotificationCount }) => (
    <div className="header-wrapper">
        <div className="top-row">
            <div className="brand-logo">
                <img src={ICONS.header.logo} className="icon-img logo-icon-margin"/> 
                어디서 하냥
            </div>
            <div className="header-icons">
                <button className="header-icon-button" data-focus-key="notifications" onClick={onNotifications}
                    aria-label={`알림${unreadNotificationCount ? `, 읽지 않은 알림 ${unreadNotificationCount}개` : ""}`}>
                    <img src={ICONS.header.bell} className="icon-img" alt="" />
                    {unreadNotificationCount > 0 && <span className="notification-count-badge">{unreadNotificationCount > 99 ? "99+" : unreadNotificationCount}</span>}
                </button>
                <button className="header-icon-button" data-focus-key="profile" onClick={onProfile} aria-label="개인 정보">
                    <img src={ICONS.header.user} className="icon-img" alt="" />
                </button>
            </div>
        </div>
        <div className="search-container">
            <button type="button" ref={filterButtonRef}
                className="plain-button search-icon-left menu-icon-pointer" onClick={onToggleFilter}
                aria-label="세부 필터" aria-expanded={showFilter} aria-controls="room-filters">
                <img src={ICONS.header.menu} className="icon-img" alt="" />
            </button>
            <input 
                type="text" 
                className="search-input-fancy" 
                placeholder="검색 내용" 
                maxLength={MAX_SEARCH_LENGTH}
                aria-label="공간 검색"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing) onSearch();
                }}
                onClick={onSearchFocus}
            />
            <button type="button" className="plain-button search-icon-right" onClick={onSearch} aria-label="검색">
                <img src={ICONS.header.search} className="icon-img" alt="" />
            </button>
        </div>
    </div>
);

const GlobalFilterOverlay = ({ selectedPurposeTags, selectedEquipmentTags, togglePurposeTag, toggleEquipmentTag, resetTags, closeFilter, applyFilters }) => (
    <section id="room-filters" className="filter-overlay" aria-labelledby="room-filters-title"
        onKeyDown={(event) => { if (event.key === 'Escape') closeFilter(); }}>
        <div className="filter-box">
            <div id="room-filters-title" className="filter-title-main">세부 필터</div>
            <div className="filter-category-title">사용 목적</div>
            <div className="filter-tags-grid">
                {TAGS_PURPOSE.map(tag => (
                    <button type="button" key={`purpose-${tag}`} autoFocus={tag === "전체"}
                        className={`filter-chip-btn ${selectedPurposeTags.includes(tag)?'active':''}`}
                        aria-pressed={selectedPurposeTags.includes(tag)} onClick={()=>togglePurposeTag(tag)}>{tag}</button>
                ))}
            </div>
            <div className="filter-category-title">설비 여부</div>
            <div className="filter-tags-grid">
                {TAGS_EQUIP.map(tag => (
                    <button type="button" key={`equipment-${tag}`}
                        className={`filter-chip-btn ${selectedEquipmentTags.includes(tag)?'active':''}`}
                        aria-pressed={selectedEquipmentTags.includes(tag)} onClick={()=>toggleEquipmentTag(tag)}>{tag}</button>
                ))}
            </div>
            <p className="filter-data-note">확인된 장비 정보가 있는 공간만 검색 결과에 표시됩니다.</p>
            <div className="filter-actions-row">
                <button className="btn-filter-reset" onClick={resetTags}>필터 초기화</button>
                <button className="btn-filter-apply" onClick={applyFilters}>적용하기</button>
            </div>
        </div>
    </section>
);

const formatNotificationTime = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("ko-KR", {
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit"
    });
};

const NotificationCenter = ({ notifications, unreadCount, error, canMarkRead, titleRef, onBack, onMarkRead, onMarkAllRead }) => (
    <>
        <div className="page-header">
            <button className="page-back-button" onClick={onBack} aria-label="뒤로 가기">‹</button>
            <h1 ref={titleRef} tabIndex={-1}>알림</h1>
            <button className="page-header-action" onClick={onMarkAllRead} disabled={!canMarkRead || !unreadCount}>모두 읽음</button>
        </div>
        <div className="content page-content">
            {error && <p className="reservation-error" role="alert">{error}</p>}
            {notifications.length ? (
                <div className="notification-list">
                    {notifications.map((notification, index) => (
                        <article key={notification.id} className={`notification-card ${notification.isRead ? "is-read" : "is-unread"}`}>
                            <button
                                className="notification-card-main"
                                onClick={() => onMarkRead(notification.id)}
                                disabled={!canMarkRead}
                                aria-label={`${notification.isRead ? "읽은" : "읽지 않은"} 알림: ${notification.title}`}
                                aria-describedby={`notification-message-${index} notification-time-${index}`}
                            >
                                <span className="notification-status-dot" aria-hidden="true" />
                                <span className="notification-card-copy">
                                    <strong>{notification.title}</strong>
                                    <span id={`notification-message-${index}`}>{notification.message}</span>
                                    <time id={`notification-time-${index}`} dateTime={notification.createdAt}>{formatNotificationTime(notification.createdAt)}</time>
                                </span>
                            </button>
                            <span className="notification-read-label">{notification.isRead ? "읽음" : "읽지 않음"}</span>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="empty-message notification-empty">새로운 알림이 없습니다.</div>
            )}
        </div>
    </>
);

const ProfileCenter = ({ reservationsCount, favoritesCount, titleRef, onBack, onOpenHistory, onOpenFavorites }) => (
    <>
        <div className="page-header">
            <button className="page-back-button" onClick={onBack} aria-label="뒤로 가기">‹</button>
            <h1 ref={titleRef} tabIndex={-1}>마이페이지</h1>
            <span className="page-header-spacer" />
        </div>
        <div className="content page-content profile-content">
            <section className="profile-card" aria-labelledby="demo-profile-name">
                <div className="profile-avatar" aria-hidden="true">D</div>
                <div className="profile-identity">
                    <span className="demo-profile-label">DEMO PROFILE</span>
                    <h2 id="demo-profile-name">{DEMO_PROFILE.displayName}</h2>
                    <p>{DEMO_PROFILE.accountType}</p>
                </div>
                <dl className="profile-details">
                    <div><dt>사용자 ID</dt><dd>{DEMO_PROFILE.userId}</dd></div>
                    <div><dt>캠퍼스</dt><dd>{DEMO_PROFILE.campus}</dd></div>
                </dl>
            </section>
            <section className="profile-stats" aria-label="이용 현황">
                <div className="profile-stat-card"><span>예약 기록</span><strong>{reservationsCount}</strong><small>건</small></div>
                <div className="profile-stat-card"><span>즐겨찾기</span><strong>{favoritesCount}</strong><small>개</small></div>
            </section>
            <section className="profile-menu" aria-label="바로 가기">
                <button onClick={onOpenHistory}><span>예약 내역 보기</span><span aria-hidden="true">›</span></button>
                <button onClick={onOpenFavorites}><span>즐겨찾기 목록 보기</span><span aria-hidden="true">›</span></button>
            </section>
        </div>
    </>
);

// ==========================================
// 7. 메인 앱 컴포넌트
// ==========================================
const NavBar = ({ activeTab, onNavigate }) => (
    <nav className="nav-bar" aria-label="주 메뉴">
        {[
            ["home", "홈", ICONS.nav.home],
            ["search", "공간 찾기", ICONS.nav.search],
            ["fav", "즐겨 찾기", ICONS.nav.fav],
            ["history", "예약 내역", ICONS.nav.history]
        ].map(([tab, label, icon]) => (
            <button type="button" key={tab} className={`plain-button nav-item${activeTab === tab ? " active" : ""}`}
                data-focus-key={`nav-${tab}`} aria-current={activeTab === tab ? "page" : undefined} onClick={() => onNavigate(tab)}>
                <img src={icon} className="nav-icon-img" alt="" /><span>{label}</span>
            </button>
        ))}
    </nav>
);

const App = () => {
    // 상태 관리
    const [screen, setScreen] = React.useState('SPLASH');
    const [activeTab, setActiveTab] = React.useState('home');
    const [viewMode, setViewMode] = React.useState('list');
    const viewTitleRef = React.useRef(null);
    const returnFocusKey = React.useRef(null);
    const [selectedRoom, setSelectedRoom] = React.useState(null);
    const [selectedReservation, setSelectedReservation] = React.useState(null);
    const [completedReservation, setCompletedReservation] = React.useState(null);
    const [showConfirmModal, setShowConfirmModal] = React.useState(false);
    const confirmationRef = React.useRef(null);
    const confirmationTriggerRef = React.useRef(null);
    const [isCancelMode, setIsCancelMode] = React.useState(false);
    const [filterDraft, setFilterDraft] = React.useState(null);
    const filterButtonRef = React.useRef(null);
    const [selectedPurposeTags, setSelectedPurposeTags] = React.useState(["전체"]);
    const [selectedEquipmentTags, setSelectedEquipmentTags] = React.useState([]);
    const [historyTab, setHistoryTab] = React.useState('confirmed');
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showAllRooms, setShowAllRooms] = React.useState(false);
    const [recentSearches, setRecentSearches] = React.useState(readRecentSearches);
    const [preferenceError, setPreferenceError] = React.useState("");
    const [now, setNow] = React.useState(() => new Date());
    const [sortByCapacity, setSortByCapacity] = React.useState(false);
    const [selectedDate, setSelectedDate] = React.useState(() => formatLocalDate(new Date()));
    const [searchBooking, setSearchBooking] = React.useState(DEFAULT_SEARCH_BOOKING);
    const [bookingDate, setBookingDate] = React.useState(() => formatLocalDate(new Date()));
    const [bookingDuration, setBookingDuration] = React.useState(DEFAULT_BOOKING_DURATION);
    const [bookingTime, setBookingTime] = React.useState('');
    const [bookingPeople, setBookingPeople] = React.useState(1);
    const [reservationError, setReservationError] = React.useState('');
    const [activity, setActivity] = React.useState(loadActivity);
    const savedActivityRevision = React.useRef(null);
    const { reservations, notifications } = activity;
    const [notificationError, setNotificationError] = React.useState('');
    const [savingReservation, setSavingReservation] = React.useState(false);
    const reservationPending = React.useRef(false);
    const [favoriteRoomIds, setFavoriteRoomIds] = React.useState(readFavorites);
    const unreadNotificationCount = notifications.filter((notification) => !notification.isRead).length;
    const todayDate = formatLocalDate(now);
    const calendarDate = selectedDate >= todayDate && parseLocalDate(selectedDate) ? selectedDate : todayDate;
    const searchDate = searchBooking.date ?? calendarDate;

    React.useEffect(() => {
        if (screen !== 'SPLASH') return;
        const timeout = setTimeout(() => setScreen('HOME'), 400);
        return () => clearTimeout(timeout);
    }, [screen]);

    React.useEffect(() => {
        if (!showConfirmModal) return;
        const trigger = confirmationTriggerRef.current;
        const dialog = confirmationRef.current;
        if (!dialog) return;
        const overlay = dialog.parentElement;
        const background = Array.from(overlay.parentElement.children).filter((element) => element !== overlay);
        background.forEach((element) => { element.inert = true; });
        dialog.focus();
        return () => {
            background.forEach((element) => { element.inert = false; });
            const focusTarget = trigger?.isConnected ? trigger : document.querySelector('.nav-item[aria-current="page"]');
            focusTarget?.focus();
        };
    }, [showConfirmModal]);

    React.useEffect(() => {
        if (viewMode !== 'list') {
            viewTitleRef.current?.focus();
            return;
        }
        const key = returnFocusKey.current;
        if (!key) return;
        returnFocusKey.current = null;
        const trigger = Array.from(document.querySelectorAll('[data-focus-key]')).find((element) => element.dataset.focusKey === key);
        (trigger ?? document.querySelector('.nav-item[aria-current="page"]'))?.focus();
    }, [viewMode]);

    React.useEffect(() => {
        let timer;
        const refreshClock = () => {
            clearTimeout(timer);
            const current = new Date();
            setNow(current);
            timer = setTimeout(refreshClock, 60_020 - current.getTime() % 60_000);
        };
        refreshClock();
        window.addEventListener('focus', refreshClock);
        document.addEventListener('visibilitychange', refreshClock);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('focus', refreshClock);
            document.removeEventListener('visibilitychange', refreshClock);
        };
    }, []);

    React.useEffect(() => {
        const syncStorage = (event) => {
            const key = event?.key ?? null;
            if (key === null || [STORAGE_KEYS.activity, STORAGE_KEYS.reservations, STORAGE_KEYS.notifications].includes(key)) {
                const latest = loadActivity();
                const saved = savedActivityRevision.current;
                const activityCleared = event?.type === 'storage' && event.newValue === null &&
                    (key === null || key === STORAGE_KEYS.activity);
                if (saved && (latest.revision > saved.number || activityCleared)) {
                    saved.release();
                    savedActivityRevision.current = null;
                }
                setActivity(latest);
            }
            if (key === null || key === STORAGE_KEYS.favorites) setFavoriteRoomIds(readFavorites());
            if (key === null || key === STORAGE_KEYS.recentSearches) setRecentSearches(readRecentSearches());
        };
        window.addEventListener('storage', syncStorage);
        window.addEventListener('pageshow', syncStorage);
        syncStorage();
        return () => {
            window.removeEventListener('storage', syncStorage);
            window.removeEventListener('pageshow', syncStorage);
        };
    }, []);

    const updatePreference = async (key, read, set, update) => {
        setPreferenceError("");
        const save = () => {
            const next = update(read());
            window.localStorage.setItem(key, JSON.stringify(next));
            set(next);
        };
        try {
            if (supportsStorageLocks()) await navigator.locks.request(key, save);
            else save();
        } catch {
            setPreferenceError("변경 사항을 저장할 수 없습니다. 브라우저 저장 공간을 확인해 주세요.");
        }
    };

    const updateActivity = async (update) => {
        if (!supportsStorageLocks()) throw new Error(STORAGE_LOCK_ERROR);
        let acquired = false;
        try {
            await navigator.locks.request(STORAGE_KEYS.activity, async () => {
                acquired = true;
                let current;
                try {
                    current = await readLatestActivity();
                } catch (error) {
                    if (error.message === ACTIVITY_SYNC_ERROR) throw error;
                    throw new Error(ACTIVITY_READ_ERROR);
                }
                const next = update(current);
                if (next === current) {
                    setActivity(current);
                    return;
                }
                const revision = current.revision + 1;
                const release = await holdActivityRevision(revision);
                try {
                    window.localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify({
                        revision,
                        reservations: [...next.reservations, ...current.invalidReservations],
                        notifications: next.notifications
                    }));
                } catch {
                    release();
                    throw new Error("예약 정보를 저장할 수 없습니다. 브라우저 저장 공간을 확인해 주세요.");
                }
                savedActivityRevision.current?.release();
                savedActivityRevision.current = { number: revision, release };
                setActivity({ ...current, ...next, revision });
            });
        } catch (error) {
            if (!acquired) throw new Error(STORAGE_LOCK_ERROR);
            throw error;
        }
    };

    // 헬퍼 함수들
    const switchTab = (tabName) => {
        if (reservationPending.current) return;
        if (viewMode !== 'list') returnFocusKey.current = `nav-${tabName}`;
        setActiveTab(tabName);
        setViewMode('list');
        setFilterDraft(null);
        setSelectedRoom(null);
        setSelectedReservation(null);
        setShowConfirmModal(false);
    };

    const resetFilters = () => {
        setSelectedPurposeTags(["전체"]);
        setSelectedEquipmentTags([]);
    };

    const openAllRooms = () => {
        switchTab('search');
        setSearchQuery('');
        resetFilters();
        setSearchBooking(DEFAULT_SEARCH_BOOKING);
        setShowAllRooms(true);
    };

    const closeFilter = () => {
        setFilterDraft(null);
        filterButtonRef.current?.focus();
    };

    const toggleFilter = () => {
        if (filterDraft) {
            closeFilter();
        } else {
            setFilterDraft({ purpose: selectedPurposeTags, equipment: selectedEquipmentTags });
        }
    };

    const applyFilters = () => {
        setSelectedPurposeTags(filterDraft.purpose);
        setSelectedEquipmentTags(filterDraft.equipment);
        const hasFilters = filterDraft.purpose.some((tag) => tag !== "전체") || filterDraft.equipment.length > 0;
        if (!searchQuery.trim() && !hasFilters) {
            setShowAllRooms(true);
        }
        switchTab('search');
        closeFilter();
    };

    const togglePurposeTag = (tag) => {
        setFilterDraft((draft) => ({ ...draft, purpose: draft.purpose.includes(tag) ? [] : [tag] }));
    };

    const toggleEquipmentTag = (tag) => {
        setFilterDraft((draft) => ({
            ...draft,
            equipment: draft.equipment.includes(tag)
                ? draft.equipment.filter((item) => item !== tag)
                : [...draft.equipment, tag]
        }));
    };

    const markNotificationsRead = async (matches) => {
        setNotificationError('');
        try {
            await updateActivity((current) => {
                const shouldMark = (item) => !item.isRead && matches(item);
                if (!current.notifications.some(shouldMark)) return current;
                return {
                    ...current,
                    notifications: current.notifications.map((item) => shouldMark(item) ? { ...item, isRead: true } : item)
                };
            });
        } catch (error) {
            setNotificationError(error.message);
        }
    };

    const makeReservationNotification = (type, reservation) => {
        const isCanceled = type === "canceled";
        const verb = isCanceled ? "취소" : "완료";
        const roomTitle = reservation.title || ALL_ROOMS.find((room) => room.id === reservation.roomId)?.title || "공간 정보 없음";
        return {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            type,
            title: isCanceled ? "예약이 취소되었습니다" : "예약이 완료되었습니다",
            message: `${roomTitle} · ${formatDisplayDate(reservation.date)} ${reservation.startTime}~${reservation.endTime} 예약이 ${verb}되었습니다.`,
            createdAt: new Date().toISOString(),
            isRead: false
        };
    };

    const recordSearch = (term) => {
        const trimmed = term.trim().slice(0, MAX_SEARCH_LENGTH);
        if (!trimmed) return;
        updatePreference(STORAGE_KEYS.recentSearches, readRecentSearches, setRecentSearches,
            (previous) => [trimmed, ...previous.filter((item) => item !== trimmed)].slice(0, 8));
    };

    const clearRecentSearches = () => {
        updatePreference(STORAGE_KEYS.recentSearches, readRecentSearches, setRecentSearches, () => []);
    };

    const toggleFavorite = (room) => {
        updatePreference(STORAGE_KEYS.favorites, readFavorites, setFavoriteRoomIds, (previous) =>
            previous.includes(room.id) ? previous.filter((id) => id !== room.id) : [...previous, room.id]);
    };

    const openSubview = (mode, trigger) => {
        returnFocusKey.current = trigger.dataset.focusKey;
        setViewMode(mode);
    };

    const goDetail = (room, trigger, reservation = null) => {
        setSelectedRoom(room);
        setSelectedReservation(reservation);
        openSubview('detail', trigger);
    };
    
    const clickReserveButton = (room, trigger) => {
        confirmationTriggerRef.current = trigger;
        setSelectedRoom(room);
        setSelectedReservation(null);
        setIsCancelMode(false);
        setReservationError('');
        const currentTime = new Date();
        setNow(currentTime);
        const today = formatLocalDate(currentTime);
        const fromSearch = activeTab === 'search';
        const date = fromSearch ? searchDate : calendarDate < today ? today : calendarDate;
        const duration = fromSearch ? searchBooking.duration : DEFAULT_BOOKING_DURATION;
        const slots = getAvailableSlots(room, date, duration, reservations, currentTime);
        setBookingDate(date);
        setBookingDuration(duration);
        setBookingTime((fromSearch && searchBooking.startTime) || slots[0]?.startTime || '');
        setBookingPeople(fromSearch ? searchBooking.people : 1);
        setShowConfirmModal(true);
    };

    const updateBookingPeriod = (date, duration) => {
        const currentTime = new Date();
        const slots = getAvailableSlots(selectedRoom, date, duration, reservations, currentTime);
        const selectedSlot = slots.find((slot) => slot.startTime === bookingTime) ?? slots[0];
        setNow(currentTime);
        setBookingDate(date);
        setBookingDuration(duration);
        if (parseLocalDate(date) && date >= formatLocalDate(currentTime)) setSelectedDate(date);
        setBookingTime(selectedSlot?.startTime ?? '');
        setReservationError('');
    };

    const handleCancelReservation = (event) => {
        confirmationTriggerRef.current = event.currentTarget;
        setReservationError('');
        setIsCancelMode(true);
        setShowConfirmModal(true);
    };

    const closeConfirmation = () => {
        if (reservationPending.current) return;
        setShowConfirmModal(false);
        setIsCancelMode(false);
        setReservationError('');
    };

    const handleConfirmationKeys = (event) => {
        if (event.key === 'Escape') closeConfirmation();
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll('button:enabled, input:enabled, select:enabled');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (!first || event.target === event.currentTarget || event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first)?.focus();
        }
    };

    const submitReservationChange = async (update, type) => {
        if (reservationPending.current) return;
        reservationPending.current = true;
        setSavingReservation(true);
        setReservationError('');
        try {
            let completed;
            await updateActivity((current) => {
                const result = update(current.reservations);
                if (!result.reservation) {
                    setReservationError(result.error);
                    return current;
                }
                completed = result.reservation;
                return {
                    reservations: result.reservations,
                    notifications: [makeReservationNotification(type, completed), ...current.notifications]
                };
            });
            if (completed) {
                setCompletedReservation(completed);
                setSelectedReservation(completed);
                setShowConfirmModal(false);
                setIsCancelMode(false);
                setViewMode(type === "confirmed" ? "success" : "canceled");
            }
        } catch (error) {
            setReservationError(error.message);
        } finally {
            reservationPending.current = false;
            setSavingReservation(false);
        }
    };

    const handleRealReservation = () => {
        if (!selectedRoom) return;
        const people = Number(bookingPeople);
        if (!parseLocalDate(bookingDate)) {
            setReservationError("예약 날짜를 선택해 주세요.");
            return;
        }
        if (bookingDate < formatLocalDate(new Date())) {
            setReservationError("오늘 또는 이후 날짜를 선택해 주세요.");
            return;
        }
        if (!Number.isInteger(people) || people < 1 || people > selectedRoom.maxCapacity) {
            setReservationError(`예약 인원은 1명부터 최대 ${selectedRoom.maxCapacity}명까지 가능합니다.`);
            return;
        }
        submitReservationChange((latest) => {
            const slot = getAvailableSlots(selectedRoom, bookingDate, bookingDuration, latest, new Date())
                .find((available) => available.startTime === bookingTime);
            if (!slot) return { error: "선택한 시간은 이용할 수 없습니다. 다른 시간을 선택해 주세요." };
            const reservation = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                roomId: selectedRoom.id,
                title: selectedRoom.title,
                image: selectedRoom.image,
                date: bookingDate,
                startTime: slot.startTime,
                endTime: slot.endTime,
                people,
                status: "confirmed"
            };
            return { reservation, reservations: [...latest, reservation] };
        }, "confirmed");
    };

    const handleRealCancel = () => {
        if (!selectedReservation) return;
        submitReservationChange((latest) => {
            const confirmed = latest.find((item) => item.id === selectedReservation.id && item.status === "confirmed");
            if (!confirmed) return { error: "이미 취소되었거나 존재하지 않는 예약입니다." };
            const reservation = { ...confirmed, status: "canceled" };
            return {
                reservation,
                reservations: latest.map((item) => item.id === reservation.id ? reservation : item)
            };
        }, "canceled");
    };

    const getFilteredRooms = () => {
        const purposeFilters = selectedPurposeTags.filter((tag) => tag !== "전체");
        const equipmentFilters = selectedEquipmentTags;
        return ALL_ROOMS.filter((room) => {
            if (purposeFilters.length && !purposeFilters.some((purpose) => room.purposes.includes(purpose))) return false;
            if (equipmentFilters.length && !equipmentFilters.every((tag) => room.equipmentAvailability[tag] === true)) return false;
            return true;
        });
    };

    const handleShare = async (room) => {
        const shareText = `어디서 하냥 - ${room.title}`;
        if (navigator.share) {
            try {
                await navigator.share({ title: "어디서 하냥", text: shareText });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(shareText);
                window.alert("공간 정보가 복사되었습니다.");
                return;
            } catch {
                // 클립보드 권한 없이도 공유 내용을 확인할 수 있습니다.
            }
        }
        window.alert(shareText);
    };

    const handleLocation = (room) => {
        const query = encodeURIComponent(`한양대학교 ERICA ${room.building}`);
        window.open(`https://map.naver.com/p/search/${query}`, "_blank", "noopener,noreferrer");
    };

    const getReservationRoom = (reservation) => {
        const room = ALL_ROOMS.find((item) => item.id === reservation.roomId);
        return {
            ...(room || {
                id: reservation.roomId,
                title: reservation.title || "공간 정보 없음",
                image: reservation.image
            }),
            time: `${formatDisplayDate(reservation.date)} ${reservation.startTime} ~ ${reservation.endTime}`,
            timeRange: ""
        };
    };

    const moveCalendarWeek = (days) => {
        const date = parseLocalDate(calendarDate);
        date.setDate(date.getDate() + days);
        const nextDate = formatLocalDate(date);
        if (parseLocalDate(nextDate)) {
            setSelectedDate(nextDate < todayDate ? todayDate : nextDate);
        }
    };

    const weekStart = parseLocalDate(calendarDate);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const visibleWeek = WEEKDAY_NAMES.map((day, index) => {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + index);
        return { day, date, value: formatLocalDate(date) };
    });

    // 앱 내부 컴포넌트
    const bookingSlots = showConfirmModal && selectedRoom && !isCancelMode
        ? getAvailableSlots(selectedRoom, bookingDate, bookingDuration, reservations, now)
        : [];
    const bookingTimeAvailable = bookingSlots.some((slot) => slot.startTime === bookingTime);
    const activityBlocked = activity.issue === ACTIVITY_READ_ERROR;
    const lockUnavailable = !supportsStorageLocks();
    const dataNotice = (activity.issue || preferenceError) && (
        <p className="data-notice" role="status">{activity.issue || preferenceError}</p>
    );
    const confirmationError = reservationError || (activityBlocked ? activity.issue : "") ||
        (lockUnavailable ? STORAGE_LOCK_ERROR : "") || (!isCancelMode && bookingTime && !bookingTimeAvailable
        ? "선택한 시간은 이용할 수 없습니다. 다른 시간을 선택해 주세요."
        : "");
    const confirmationModal = selectedRoom && (
            <div className="modal-overlay">
                <div className="modal-box" ref={confirmationRef} tabIndex={-1} role="dialog"
                    aria-modal="true" aria-labelledby="confirmation-title" aria-busy={savingReservation}
                    onKeyDown={handleConfirmationKeys}>
                    <div className="modal-title" id="confirmation-title">{isCancelMode ? '예약을 취소하시겠습니까?' : '예약 하시겠습니까?'}</div>
                    <div className="modal-sub">{isCancelMode ? '취소된 예약은 예약 취소 내역에서 확인할 수 있습니다.' : '시연용 예약은 한 번에 최대 2시간까지 가능합니다.'}</div>
                    <div className="modal-info">
                        {isCancelMode && selectedReservation ? (
                            <>
                                {formatDisplayDate(selectedReservation.date)} / {selectedReservation.startTime} ~ {selectedReservation.endTime}
                                {selectedReservation.people ? ` / ${selectedReservation.people}명` : ""}<br/>
                                {selectedRoom.title}
                            </>
                        ) : (
                            <>
                                운영 시간: {selectedRoom.timeRange || "정보 없음"}<br/>
                                최대 수용 인원: {selectedRoom.maxCapacity}명<br/>
                                {selectedRoom.title}
                            </>
                        )}
                    </div>
                    {!isCancelMode && (
                        <div className="booking-fields">
                            <label>예약 날짜
                                <input
                                    type="date"
                                    disabled={savingReservation}
                                    min={todayDate}
                                    value={bookingDate}
                                    onChange={(event) => updateBookingPeriod(event.target.value, bookingDuration)}
                                />
                            </label>
                            <BookingDurationField value={bookingDuration} onChange={(duration) => updateBookingPeriod(bookingDate, duration)} disabled={savingReservation} />
                            <label>예약 시간
                                <select name="slot" value={bookingTimeAvailable ? bookingTime : ''} disabled={savingReservation}
                                    onChange={(event) => { setBookingTime(event.target.value); setReservationError(''); }}>
                                    {!!bookingSlots.length && !bookingTimeAvailable && <option value="" disabled>예약 시간을 선택해 주세요</option>}
                                    {bookingSlots.length ? bookingSlots.map((slot) => (
                                        <option key={slot.startTime} value={slot.startTime}>{slot.startTime} ~ {slot.endTime}</option>
                                    )) : <option value="">예약 가능한 시간이 없습니다</option>}
                                </select>
                            </label>
                            <label>사용 인원 (최대 {selectedRoom.maxCapacity}명)
                                <input
                                    type="number"
                                    disabled={savingReservation}
                                    min="1"
                                    max={selectedRoom.maxCapacity}
                                    step="1"
                                    value={bookingPeople}
                                    onChange={(event) => { setBookingPeople(event.target.value); setReservationError(''); }}
                                />
                            </label>
                        </div>
                    )}
                    {confirmationError && <div className="reservation-error" role="alert">{confirmationError}</div>}
                    <div className="modal-btn-row">
                        <button className="btn-modal-cancel" disabled={savingReservation} onClick={closeConfirmation}>취소</button>
                        <button className="btn-modal-confirm" disabled={savingReservation || activityBlocked || lockUnavailable || (!isCancelMode && !bookingTimeAvailable)}
                            onClick={isCancelMode ? handleRealCancel : handleRealReservation}>확인</button>
                    </div>
                </div>
            </div>
    );

    // 렌더링 로직

    if(screen === 'SPLASH') {
        return <div className="app-container"><div className="splash-screen"><img src={ICONS.header.logowhite} className="splash-logo" /></div></div>
    }

    if ((viewMode === 'success' || viewMode === 'canceled') && selectedRoom && completedReservation) {
        const canceled = viewMode === 'canceled';
        return <ReservationResult room={selectedRoom} reservation={completedReservation} canceled={canceled} titleRef={viewTitleRef}
            onConfirm={() => {
                if (canceled) setHistoryTab('canceled');
                switchTab(canceled ? 'history' : 'home');
            }} />;
    }

    if (viewMode === 'notifications') {
        return (
            <div className="app-container">
                <NotificationCenter
                    notifications={notifications}
                    unreadCount={unreadNotificationCount}
                    error={notificationError || activity.issue || (lockUnavailable && unreadNotificationCount ? STORAGE_LOCK_ERROR : "")}
                    canMarkRead={!lockUnavailable && !activityBlocked}
                    titleRef={viewTitleRef}
                    onBack={() => setViewMode('list')}
                    onMarkRead={(id) => markNotificationsRead((item) => item.id === id)}
                    onMarkAllRead={() => markNotificationsRead(() => true)}
                />
                <NavBar activeTab={activeTab} onNavigate={switchTab} />
            </div>
        );
    }

    if (viewMode === 'profile') {
        return (
            <div className="app-container">
                <ProfileCenter
                    reservationsCount={reservations.length}
                    favoritesCount={favoriteRoomIds.length}
                    titleRef={viewTitleRef}
                    onBack={() => setViewMode('list')}
                    onOpenHistory={() => { setHistoryTab('confirmed'); switchTab('history'); }}
                    onOpenFavorites={() => switchTab('fav')}
                />
                {dataNotice}
                <NavBar activeTab={activeTab} onNavigate={switchTab} />
            </div>
        );
    }
    
    if (viewMode === 'detail' && selectedRoom) {
        const reservation = reservations.find((item) => item.id === selectedReservation?.id) ?? selectedReservation;
        const canCancel = activeTab === 'history' && reservation?.status === "confirmed";
        return (
            <div className="app-container">
                <DetailView 
                    room={selectedRoom} 
                    titleRef={viewTitleRef}
                    onBack={() => setViewMode('list')} 
                    onReserve={canCancel ? handleCancelReservation : (event) => clickReserveButton(selectedRoom, event.currentTarget)}
                    isFromHistory={activeTab === 'history'}
                    activeTab={activeTab}
                    reservation={reservation}
                    isFavorite={favoriteRoomIds.includes(selectedRoom.id)}
                    onToggleFavorite={ROOM_IDS.has(selectedRoom.id) ? toggleFavorite : undefined}
                    onShare={() => handleShare(selectedRoom)}
                    onLocation={() => handleLocation(selectedRoom)}
                />
                {dataNotice}
                <NavBar activeTab={activeTab} onNavigate={switchTab} />
                {showConfirmModal && confirmationModal}
            </div>
        );
    }

    let tabContent;
    const hasActiveFilters = selectedPurposeTags.some((tag) => tag !== "전체") || selectedEquipmentTags.length > 0;
    const searchTerm = searchQuery.trim();
    const isUnfilteredList = showAllRooms && !searchTerm && !hasActiveFilters;

    if (activeTab === 'search') {
        if (!searchTerm && !hasActiveFilters && !showAllRooms) {
            tabContent = (
                <>
                    <div className="recent-search-header">
                        <div className="recent-search-title">최근 검색 장소</div>
                        <button type="button" className="plain-button recent-search-delete-all" onClick={clearRecentSearches}>전체 삭제</button>
                    </div>
                    <div className="recent-search-list">
                        {recentSearches.length ? recentSearches.map((term, index) => (
                            <button type="button" key={`${term}-${index}`} className="plain-button recent-search-item" onClick={() => setSearchQuery(term)}>
                                <span className="recent-search-icon">🕒</span><span className="recent-search-term">{term}</span>
                            </button>
                        )) : <div className="empty-message">최근 검색 장소가 없습니다.</div>}
                    </div>
                </>
            );
        } else {
            const compareRooms = (first, second) =>
                (sortByCapacity ? first.maxCapacity - second.maxCapacity : 0) || first.title.localeCompare(second.title, "ko");
            const query = normalizeSearchText(searchTerm);
            const filteredRooms = getFilteredRooms();
            const matchingRooms = filteredRooms.filter((room) => !searchTerm ||
                (query && normalizeSearchText(`${room.title} ${room.building}`).includes(query)));
            const people = Number(searchBooking.people);
            const validSearchBooking = Boolean(parseLocalDate(searchDate)) && searchDate >= todayDate &&
                Number.isSafeInteger(people) && people >= 1;
            const availableSlots = new Map();
            if (validSearchBooking && !activityBlocked) {
                for (const room of filteredRooms) {
                    if (people > room.maxCapacity) continue;
                    const slot = getAvailableSlots(room, searchDate, searchBooking.duration, reservations, now)
                        .find(({ startTime }) => !searchBooking.startTime || startTime === searchBooking.startTime);
                    if (slot) availableSlots.set(room.id, slot);
                }
            }
            const bookableRooms = matchingRooms.filter((room) => availableSlots.has(room.id)).sort(compareRooms);
            const unavailableRooms = matchingRooms.filter((room) => !availableSlots.has(room.id)).sort(compareRooms);
            const matchingIds = new Set(matchingRooms.map((room) => room.id));
            const recommendedRooms = query ? filteredRooms
                .filter((room) => !matchingIds.has(room.id) && availableSlots.has(room.id))
                .sort((first, second) => Number(favoriteRoomIds.includes(second.id)) - Number(favoriteRoomIds.includes(first.id)) ||
                    first.maxCapacity - second.maxCapacity)
                .slice(0, 3).sort(compareRooms) : [];
            const emptyMessage = searchTerm
                ? `“${searchTerm}” ${hasActiveFilters ? "검색어와 필터 조건에 맞는" : "검색어에 맞는"} 공간이 없습니다.`
                : hasActiveFilters ? "선택한 필터 조건에 맞는 공간이 없습니다." : "등록된 공간이 없습니다.";
            const updateSearchBooking = (key, value) => setSearchBooking((current) => ({ ...current, [key]: value }));
            const renderSearchRooms = (rooms, type) => rooms.map((room) => (
                <CommonRoomCard
                    key={room.id}
                    room={room}
                    type={type}
                    focusKey={`search-room-${room.id}`}
                    btn2={availableSlots.has(room.id) ? '예약하기' : null}
                    availableSlot={availableSlots.get(room.id)}
                    isFavorite={favoriteRoomIds.includes(room.id)}
                    onToggleFavorite={toggleFavorite}
                    onBtn1Click={(event) => goDetail(room, event.currentTarget)}
                    onBtn2Click={(event) => clickReserveButton(room, event.currentTarget)}
                />
            ));
            tabContent = (
                <>
                    <fieldset className="search-booking-fields">
                        <legend>예약 조건</legend>
                        <label>날짜
                            <input type="date" name="date" min={todayDate} value={searchDate}
                                onChange={(event) => updateSearchBooking('date', event.target.value)} />
                        </label>
                        <label>시작 시간 (선택)
                            <input type="time" name="startTime" step={BOOKING_STEP_MINUTES * 60} value={searchBooking.startTime}
                                aria-describedby="search-time-help"
                                onChange={(event) => updateSearchBooking('startTime', event.target.value)} />
                        </label>
                        <BookingDurationField value={searchBooking.duration} onChange={(duration) => updateSearchBooking('duration', duration)} />
                        <label>인원
                            <input type="number" name="people" min="1" step="1" value={searchBooking.people}
                                onChange={(event) => updateSearchBooking('people', event.target.value)} />
                        </label>
                        <p id="search-time-help">시작 시간을 비우면 해당 날짜의 가능한 시간을 찾습니다.</p>
                    </fieldset>
                    <div className="search-results-toolbar">
                        <span>{isUnfilteredList ? "전체 공간" : searchTerm ? "검색 결과" : "필터 결과"}</span>
                        {(recommendedRooms.length > 0 || matchingRooms.length > 0) && (
                            <button
                                className="sort-badge"
                                onClick={() => setSortByCapacity((previous) => !previous)}
                                aria-label={`정렬 기준: ${sortByCapacity ? "수용 인원순" : "이름순"}. 눌러서 변경`}
                            >
                                {sortByCapacity ? "수용 인원순" : "이름순"}
                            </button>
                        )}
                    </div>
                    {!validSearchBooking && <p className="search-availability-note">날짜와 인원을 확인해 주세요.</p>}
                    {validSearchBooking && query && unavailableRooms.length > 0 && !bookableRooms.length && (
                        <p className="search-availability-note">검색한 공간에는 선택한 조건으로 예약 가능한 시간이 없습니다.</p>
                    )}
                    {recommendedRooms.length > 0 && (
                        <section aria-labelledby="recommended-rooms-title">
                            <h2 className="search-section-title" id="recommended-rooms-title">대체 공간 추천</h2>
                            {renderSearchRooms(recommendedRooms, 'blue')}
                        </section>
                    )}
                    {bookableRooms.length > 0 && (
                        <section aria-labelledby="bookable-rooms-title">
                            <h2 className="search-section-title" id="bookable-rooms-title">예약 가능한 공간</h2>
                            {renderSearchRooms(bookableRooms, 'green')}
                        </section>
                    )}
                    {unavailableRooms.length > 0 && (
                        <section aria-labelledby="unavailable-rooms-title">
                            <h2 className="search-section-title" id="unavailable-rooms-title">이 조건에서 예약할 수 없는 공간</h2>
                            {renderSearchRooms(unavailableRooms, 'unavailable')}
                        </section>
                    )}
                    {!matchingRooms.length && (
                        <div className="search-no-results">
                            {emptyMessage}
                            {recommendedRooms.length > 0 && <><br/>대체 공간 추천을 확인해보세요.</>}
                        </div>
                    )}
                </>
            );
        }

    } else if (activeTab === 'fav') {
        const favorites = ALL_ROOMS.filter((room) => favoriteRoomIds.includes(room.id));
        tabContent = (
            <>
                <div className="fav-section-label">즐겨찾기</div>
                {favorites.length ? favorites.map((room) => (
                    <CommonRoomCard
                        key={room.id}
                        room={room}
                        type="blue"
                        isFavorite
                        onToggleFavorite={toggleFavorite}
                        onBtn1Click={(event) => goDetail(room, event.currentTarget)}
                        onBtn2Click={(event) => clickReserveButton(room, event.currentTarget)}
                    />
                )) : <div className="empty-message">즐겨찾기한 공간이 없습니다.</div>}
                <div className="recent-section-label">최근 사용</div>
                <div className="content-margin-top">
                    {RECENT_USAGE_DATA.map((item) => {
                        const room = ALL_ROOMS.find((candidate) => candidate.title === item.title);
                        return room ? (
                            <CommonRoomCard
                                key={room.id}
                                room={{ ...room, label: 'recent' }}
                                type="green"
                                isFavorite={favoriteRoomIds.includes(room.id)}
                                onToggleFavorite={toggleFavorite}
                                onBtn1Click={(event) => goDetail(room, event.currentTarget)}
                                onBtn2Click={(event) => clickReserveButton(room, event.currentTarget)}
                            />
                        ) : null;
                    })}
                </div>
                <button className="btn-more-wide" onClick={openAllRooms}>더 보기</button>
            </>
        );

    } else if (activeTab === 'history') {
        const visibleReservations = reservations.filter((reservation) =>
            reservation.status === (historyTab === 'confirmed' ? "confirmed" : "canceled")
        );
        tabContent = (
            <>
                <div className="history-tabs">
                    <button type="button" className={`plain-button history-tab-item ${historyTab === 'confirmed' ? 'active' : ''}`}
                        aria-pressed={historyTab === 'confirmed'} onClick={() => setHistoryTab('confirmed')}>예약 확인</button>
                    <button type="button" className={`plain-button history-tab-item ${historyTab === 'canceled' ? 'active' : ''}`}
                        aria-pressed={historyTab === 'canceled'} onClick={() => setHistoryTab('canceled')}>예약 취소</button>
                </div>
                <div className="content-inner content-inner-padding">
                    {visibleReservations.length ? visibleReservations.map((reservation) => {
                        const room = getReservationRoom(reservation);
                        return (
                            <CommonRoomCard
                                key={reservation.id}
                                room={room}
                                type="green"
                                btn1="상세 보기"
                                btn2={null}
                                focusKey={`reservation-${reservation.id}`}
                                isFavorite={favoriteRoomIds.includes(reservation.roomId)}
                                onToggleFavorite={ROOM_IDS.has(room.id) ? toggleFavorite : undefined}
                                onBtn1Click={(event) => goDetail(room, event.currentTarget, reservation)}
                            />
                        );
                    }) : <div className="empty-message">{historyTab === 'confirmed' ? "예약 내역이 없습니다." : "취소된 예약 내역이 없습니다."}</div>}
                </div>
            </>
        );

    } else {
        tabContent = (
            <>
                <div className="horizontal-section">
                    <div className="section-header-row"><button type="button" className="plain-button see-more" onClick={openAllRooms}>더보기</button></div>
                    <div className="horizontal-scroll">{RECENT_ROOMS.map((item) => {
                        const room = ALL_ROOMS.find((candidate) => candidate.title === item.title);
                        if (!room) return null;
                        const isFavorite = favoriteRoomIds.includes(room.id);
                        return (
                            <div key={room.id} className="mini-card">
                                <div className="mini-card-img">
                                    <img src={room.image} className="mini-card-img-inner" alt={room.title} loading="lazy" />
                                    <button type="button" className="plain-button mini-fav-icon mini-fav-icon-pointer"
                                        aria-label={`${room.title} 즐겨찾기`} aria-pressed={isFavorite}
                                        onClick={() => toggleFavorite(room)}>
                                        <img src={isFavorite ? ICONS.actions.starOn : ICONS.actions.starOff} alt="" />
                                    </button>
                                    {item.label && <div className="mini-card-label">{item.label}</div>}
                                </div>
                                <div className="mini-card-info">
                                    <div className="mini-card-title">{room.title}</div>
                                    <button className="btn-mini-reserve" onClick={(event) => clickReserveButton(room, event.currentTarget)}>예약하기</button>
                                </div>
                            </div>
                        );
                    })}</div>
                </div>
                <div className="date-section">
                    <div className="calendar-month-row">
                        <button className="calendar-nav-button" aria-label="이전 주" disabled={formatLocalDate(weekStart) <= todayDate} onClick={() => moveCalendarWeek(-7)}>‹</button>
                        <div className="year-month">{calendarDate.slice(0, 7).replace("-", ".")}</div>
                        <button className="calendar-nav-button" aria-label="다음 주" onClick={() => moveCalendarWeek(7)}>›</button>
                    </div>
                    <div className="week-row">
                        {visibleWeek.map((day) => (
                            <button
                                key={day.value}
                                className={`day-item ${day.value === calendarDate ? 'selected' : ''}`}
                                disabled={day.value < todayDate || !parseLocalDate(day.value)}
                                aria-label={day.date.toLocaleDateString("ko-KR", { dateStyle: "full" })}
                                aria-pressed={day.value === calendarDate}
                                onClick={() => setSelectedDate(day.value)}
                            >
                                <span className={`day-name ${day.date.getDay() === 0 ? 'red' : ''} ${day.date.getDay() === 6 ? 'blue' : ''}`}>{day.day}</span>
                                <span className="day-number">{day.date.getDate()}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="list-section">
                    {HOME_LIST_ROOMS.map((item) => {
                        const room = ALL_ROOMS.find((candidate) => candidate.title === item.title);
                        return room ? <HomeListCard key={room.id} room={room} onClick={(event) => goDetail(room, event.currentTarget)} /> : null;
                    })}
                </div>
            </>
        );
    }

    return (
        <div className="app-container">
            <CommonHeader 
                searchQuery={searchQuery}
                onSearchChange={(value) => { setSearchQuery(value); setShowAllRooms(false); switchTab('search'); }}
                onSearchFocus={() => switchTab('search')}
                onSearch={() => { recordSearch(searchQuery); switchTab('search'); }}
                filterButtonRef={filterButtonRef}
                showFilter={Boolean(filterDraft)}
                onToggleFilter={toggleFilter}
                unreadNotificationCount={unreadNotificationCount}
                onNotifications={(event) => {
                    setFilterDraft(null);
                    setNotificationError('');
                    openSubview('notifications', event.currentTarget);
                }}
                onProfile={(event) => {
                    setFilterDraft(null);
                    openSubview('profile', event.currentTarget);
                }}
            />
            
            {filterDraft ? (
                <GlobalFilterOverlay
                    selectedPurposeTags={filterDraft.purpose}
                    selectedEquipmentTags={filterDraft.equipment}
                    togglePurposeTag={togglePurposeTag}
                    toggleEquipmentTag={toggleEquipmentTag}
                    resetTags={() => setFilterDraft({ purpose: ["전체"], equipment: [] })}
                    closeFilter={closeFilter}
                    applyFilters={applyFilters}
                />
            ) : (
                <div className="content">
                    {dataNotice}
                    {tabContent}
                </div>
            )}
            
            <NavBar activeTab={activeTab} onNavigate={switchTab} />
            {showConfirmModal && confirmationModal}
        </div>
    );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);
