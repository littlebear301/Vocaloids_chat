const MODEL_ID = 'onnx-community/SmolLM2-360M-Instruct';
const MODEL_INFO_URL = 'https://huggingface.co/onnx-community/SmolLM2-360M-Instruct';
const STORAGE_KEY = 'sekai-chat-histories-v1';
const MAX_HISTORY = 30;

const characters = {
  miku:{name:'Hatsune Miku',group:'Virtual Singer',emoji:'🎤',tone:'bright'},rin:{name:'Kagamine Rin',group:'Virtual Singer',emoji:'🍊',tone:'energetic'},len:{name:'Kagamine Len',group:'Virtual Singer',emoji:'🎧',tone:'playful'},luka:{name:'Megurine Luka',group:'Virtual Singer',emoji:'🎶',tone:'calm'},meiko:{name:'MEIKO',group:'Virtual Singer',emoji:'🍷',tone:'warm'},kaito:{name:'KAITO',group:'Virtual Singer',emoji:'🍦',tone:'silly'},
  ichika:{name:'Ichika Hoshino',group:'Leo/need',emoji:'🎸',tone:'calm'},saki:{name:'Saki Tenma',group:'Leo/need',emoji:'🎹',tone:'bright'},honami:{name:'Honami Mochizuki',group:'Leo/need',emoji:'🥁',tone:'warm'},shiho:{name:'Shiho Hinomori',group:'Leo/need',emoji:'🎸',tone:'cool'},
  minori:{name:'Minori Hanasato',group:'MORE MORE JUMP!',emoji:'🌟',tone:'energetic'},haruka:{name:'Haruka Kiritani',group:'MORE MORE JUMP!',emoji:'🐧',tone:'calm'},airi:{name:'Airi Momoi',group:'MORE MORE JUMP!',emoji:'🍑',tone:'energetic'},shizuku:{name:'Shizuku Hinomori',group:'MORE MORE JUMP!',emoji:'💠',tone:'warm'},
  kohane:{name:'Kohane Azusawa',group:'Vivid BAD SQUAD',emoji:'🐹',tone:'bright'},an:{name:'An Shiraishi',group:'Vivid BAD SQUAD',emoji:'🎤',tone:'energetic'},akito:{name:'Akito Shinonome',group:'Vivid BAD SQUAD',emoji:'🥞',tone:'cool'},toya:{name:'Toya Aoyagi',group:'Vivid BAD SQUAD',emoji:'🎹',tone:'calm'},
  tsukasa:{name:'Tsukasa Tenma',group:'Wonderlands×Showtime',emoji:'⭐',tone:'dramatic'},emu:{name:'Emu Otori',group:'Wonderlands×Showtime',emoji:'🌈',tone:'energetic'},nene:{name:'Nene Kusanagi',group:'Wonderlands×Showtime',emoji:'🎮',tone:'cool'},rui:{name:'Rui Kamishiro',group:'Wonderlands×Showtime',emoji:'🧪',tone:'playful'},
  kanade:{name:'Kanade Yoisaki',group:'Nightcord at 25:00',emoji:'🎧',tone:'gentle'},mafuyu:{name:'Mafuyu Asahina',group:'Nightcord at 25:00',emoji:'❄️',tone:'gentle'},ena:{name:'Ena Shinonome',group:'Nightcord at 25:00',emoji:'🎨',tone:'direct'},mizuki:{name:'Mizuki Akiyama',group:'Nightcord at 25:00',emoji:'🎀',tone:'playful'}
};

const characterSelect = document.querySelector('#character');
const messages = document.querySelector('#messages');
const input = document.querySelector('#message-input');
const form = document.querySelector('#chat-form');
const welcome = document.querySelector('#welcome-card');
const status = document.querySelector('#model-status');
const sendButton = form.querySelector('button[type="submit"]');
let histories = loadHistories();
let modelPromise;
let busy = false;

function loadHistories() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  } catch {
    return {};
  }
}
function saveHistories() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(histories));
    return true;
  } catch {
    setStatus('This browser could not save the chat.');
    return false;
  }
}
function currentId() { return characterSelect.value; }
function current() { return characters[currentId()] || characters.miku; }
function getHistory() { return Array.isArray(histories[currentId()]) ? histories[currentId()] : []; }
function setStatus(text, kind = '') {
  status.textContent = text;
  status.dataset.kind = kind;
}
function updateCharacter() {
  const c = current();
  document.querySelector('#character-name').textContent = c.name;
  document.querySelector('#character-group').textContent = c.group;
  document.querySelector('#avatar').textContent = c.emoji;
  document.querySelector('#chat-title').textContent = `Chat with ${c.name.split(' ')[0]}`;
  renderHistory();
}
function addMessage(text, from, save = true) {
  welcome.hidden = true;
  const c = current();
  const row = document.createElement('div');
  row.className = `message ${from === 'user' ? 'user' : 'bot'}`;
  const avatar = document.createElement('div');
  avatar.className = 'bubble-avatar';
  avatar.textContent = from === 'user' ? '🙂' : c.emoji;
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;
  if (save) {
    const history = getHistory();
    history.push({ role: from === 'user' ? 'user' : 'assistant', text });
    histories[currentId()] = history.slice(-MAX_HISTORY);
    saveHistories();
  }
}
function renderHistory() {
  messages.replaceChildren(welcome);
  const history = getHistory();
  welcome.hidden = history.length > 0;
  for (const item of history) {
    if (item && (item.role === 'user' || item.role === 'assistant') && typeof item.text === 'string') {
      addMessage(item.text, item.role === 'user' ? 'user' : 'bot', false);
    }
  }
}
function addTyping() {
  const typing = document.createElement('div');
  typing.className = 'message typing';
  const avatar = document.createElement('div');
  avatar.className = 'bubble-avatar';
  avatar.textContent = current().emoji;
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = 'Thinking…';
  typing.append(avatar, bubble);
  messages.append(typing);
  messages.scrollTop = messages.scrollHeight;
  return typing;
}
function localFallback(text) {
  const c = current();
  const lower = text.toLowerCase();
  if (/\b(hi|hello|hey|hiya)\b/.test(lower)) return `Hi there! It’s nice to chat with you. What have you been thinking about today?`;
  if (/music|song|sing|band|concert/.test(lower)) return `Music can share so many feelings! What kind of songs do you enjoy?`;
  if (/cheer|sad|bad day|upset|lonely/.test(lower)) return `I’m glad you told me. You deserve kindness. Maybe take a slow breath, get some water, or talk with someone you trust. What’s one small thing that usually makes you smile?`;
  if (/sekai|feelings|world/.test(lower)) return `A SEKAI is a special world born from people’s feelings. It’s amazing how feelings can bring a whole world—and music—to life!`;
  if (c.tone === 'energetic') return `Ooh, that’s interesting! Tell me more—I’m listening! ✨`;
  return `Thanks for telling me. What part of that matters most to you?`;
}
async function loadModel() {
  if (!modelPromise) {
    modelPromise = (async () => {
      setStatus('Getting the AI ready… The first download is large and needs Wi-Fi.', 'loading');
      const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');
      env.allowLocalModels = false;
      env.useBrowserCache = true;
      const options = { dtype: 'q4' };
      if (navigator.gpu) options.device = 'webgpu';
      try {
        return await pipeline('text-generation', MODEL_ID, options);
      } catch (error) {
        if (!options.device) throw error;
        setStatus('Trying a slower mode for this device…', 'loading');
        return await pipeline('text-generation', MODEL_ID, { dtype: 'q4', device: 'wasm' });
      }
    })().then(generator => {
      setStatus('AI ready. Your messages stay in this browser.', 'ready');
      return generator;
    }).catch(error => {
      modelPromise = undefined;
      console.error('Could not load the local AI model:', error);
      setStatus('AI could not load. Check Wi-Fi and browser support, then try again.', 'error');
      throw error;
    });
  }
  return modelPromise;
}
async function makeAiReply(userText) {
  const generator = await loadModel();
  const c = current();
  const recent = getHistory().slice(-8).map(item => ({ role: item.role, content: item.text }));
  const prompt = [
    { role: 'system', content: `You are a friendly, fictional fan-made chat companion inspired by ${c.name} from ${c.group}. You are not the real person or official character. Keep replies kind, age-appropriate, and fairly short. Do not ask for or reveal anyone's private information. Never give instructions for dangerous activities, self-harm, or wrongdoing. If someone says they may be in danger or badly hurt, encourage them to tell a trusted adult or contact local emergency help. Be honest that you are an AI if asked.` },
    ...recent,
    { role: 'user', content: userText }
  ];
  const result = await generator(prompt, { max_new_tokens: 120, do_sample: true, temperature: 0.7 });
  const generated = result?.[0]?.generated_text;
  let answer = '';
  if (Array.isArray(generated)) answer = generated.at(-1)?.content || '';
  else if (typeof generated === 'string') answer = generated;
  answer = answer.trim();
  if (!answer) throw new Error('The model returned an empty reply.');
  return answer.slice(0, 1200);
}
async function send(text) {
  const cleaned = text.trim();
  if (!cleaned || busy) return;
  busy = true;
  sendButton.disabled = true;
  addMessage(cleaned, 'user');
  input.value = '';
  const typing = addTyping();
  try {
    const answer = await makeAiReply(cleaned);
    typing.remove();
    addMessage(answer, 'bot');
    setStatus('AI ready. Your messages stay in this browser.', 'ready');
  } catch {
    typing.remove();
    addMessage(`I couldn’t start the AI just now. Here’s a simple offline reply instead: ${localFallback(cleaned)}`, 'bot');
  } finally {
    busy = false;
    sendButton.disabled = false;
    input.focus();
  }
}

form.addEventListener('submit', event => { event.preventDefault(); send(input.value); });
characterSelect.addEventListener('change', updateCharacter);
document.querySelector('#clear-chat').addEventListener('click', () => {
  histories[currentId()] = [];
  saveHistories();
  renderHistory();
});
document.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => send(button.dataset.prompt)));
updateCharacter();
