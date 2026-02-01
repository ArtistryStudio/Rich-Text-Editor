const editor = document.getElementById('editor');

        function format(cmd, value = null) {
            document.execCommand(cmd, false, value);
            editor.focus();
        }

        function setColor(color) {
            document.execCommand('foreColor', false, color);
            editor.focus();
        }

        function addLink() {
            const url = prompt("Enter URL:");
            if (url) {
                document.execCommand('createLink', false, url);
            }
        }

        function insertImage(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (e) {
                editor.focus();
                document.execCommand('insertImage', false, e.target.result);
            };
            reader.readAsDataURL(file);
        }

        // Highlight Button
        const highlightBtn = document.getElementById('highlightBtn');
        const highlightColor = document.getElementById('highlightColor');

        highlightBtn.addEventListener('click', () => highlightColor.click());

        highlightColor.addEventListener('input', (e) => {
            document.execCommand('hiliteColor', false, e.target.value);
            editor.focus();
        });

        // Emoji Panel
        const emojiBtn = document.getElementById('emojiBtn');
        const emojiPanel = document.getElementById('emoji-panel');

        const emojis = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "🙂", "😉", "😍", "😘", "😋", "😜", "🤪", "🤩", "🤔", "🤨", "🤓", "🤯", "😱", "😳", "🥲", "😭", "😴", "😵", "🤕", "🤒", "🤢", "🤮", "🤖", "👻", "💀", "👽", "❤️", "💔", "👍", "👎", "🙏", "👏", "🎉", "🔥", "⭐", "💡"];
        emojiPanel.innerHTML = emojis.map(e => `<span class="emoji-item">${e}</span>`).join('');

        function positionEmojiPanel() {
            const rect = emojiBtn.getBoundingClientRect();
            emojiPanel.style.left = `${rect.left + window.scrollX}px`;
            emojiPanel.style.top = `${rect.bottom + window.scrollY + 8}px`;
        }

        emojiBtn.addEventListener('click', () => {
            if (emojiPanel.style.display === 'block') {
                emojiPanel.style.display = 'none';
            } else {
                positionEmojiPanel();
                emojiPanel.style.display = 'block';
            }
        });

        emojiPanel.addEventListener('click', (e) => {
            const target = e.target;
            if (!target || !target.classList.contains('emoji-item')) return;
            const emoji = target.textContent;

            const sel = window.getSelection();
            if (!sel.rangeCount) return;
            const range = sel.getRangeAt(0);
            range.deleteContents();
            range.insertNode(document.createTextNode(emoji));
            range.collapse(false);
            sel.removeAllRanges();
            sel.addRange(range);
            editor.focus();
        });

        document.addEventListener('click', (e) => {
            if (!emojiPanel.contains(e.target) && !emojiBtn.contains(e.target)) {
                emojiPanel.style.display = 'none';
            }
        });

        window.addEventListener('resize', () => {
            if (emojiPanel.style.display === 'block') positionEmojiPanel();
        });

        // Indent / Outdent
        function insertIndent() {
            document.execCommand('indent', false, null);
        }

        function removeIndent() {
            document.execCommand('outdent', false, null);
        }

        function changeFont(font) {
            document.execCommand('fontName', false, font);
            editor.focus();
        }

        function changePara(tag) {
            document.execCommand('formatBlock', false, tag);
            editor.focus();
        }

        function cutText() {
    document.execCommand('cut');
    editor.focus();
}

function copyText() {
    document.execCommand('copy');
    editor.focus();
}

function pasteText() {
    document.execCommand('paste');
    editor.focus();
}

function deleteText() {
    document.execCommand('delete');
    editor.focus();
}




