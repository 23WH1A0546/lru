let capacity = 0;
let cache = [];
let hitCount = 0;
let missCount = 0;

const cacheDiv = document.getElementById("cache");
const hits = document.getElementById("hits");
const misses = document.getElementById("misses");
const message = document.getElementById("message");

const keyInput = document.getElementById("keyInput");
const valueInput = document.getElementById("valueInput");
const capacityInput = document.getElementById("capacityInput");

function setCapacity() {
    capacity = Number(capacityInput.value);
    if (capacity <= 0) {
        alert("Enter a valid capacity");
        return;
    }
    cache = [];
    hitCount = missCount = 0;
    updateStats();
    render();
    message.innerText = `Capacity set to ${capacity}`;
}

function reset() {
    cache = [];
    hitCount = missCount = 0;
    updateStats();
    render();
    message.innerText = "Cache cleared";
}

function put() {
    if (capacity <= 0) return alert("Set capacity first");

    const key = keyInput.value.trim();
    const value = valueInput.value.trim();
    if (!key || !value) return;

    const index = cache.findIndex(i => i.key === key);

    if (index !== -1) {
        hitCount++;
        cache.splice(index, 1);
        cache.unshift({ key, value });
        message.innerText = `HIT → Updated key "${key}"`;
        render(key);
    } else {
        missCount++;
        if (cache.length === capacity) {
            cache.pop();
        }
        cache.unshift({ key, value });
        message.innerText = `MISS → Added key "${key}"`;
        render(key);
    }

    updateStats();
}

function get() {
    if (capacity <= 0) return alert("Set capacity first");

    const key = keyInput.value.trim();
    if (!key) return;

    const index = cache.findIndex(i => i.key === key);

    if (index !== -1) {
        hitCount++;
        const item = cache.splice(index, 1)[0];
        cache.unshift(item);
        message.innerText = `HIT → Value: ${item.value}`;
        render(key);
    } else {
        missCount++;
        message.innerText = `MISS → Key not found`;
        render();
    }

    updateStats();
}

function render(highlightKey = null) {
    cacheDiv.innerHTML = "";
    cache.forEach(item => {
        const div = document.createElement("div");
        div.className = "box";
        if (item.key === highlightKey) div.classList.add("hit");
        div.innerHTML = `<b>${item.key}</b> : ${item.value}`;
        cacheDiv.appendChild(div);
    });
}

function updateStats() {
    hits.innerText = hitCount;
    misses.innerText = missCount;
}
