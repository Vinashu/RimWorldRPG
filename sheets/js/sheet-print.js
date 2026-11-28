// Print the full value of each text field, including text outside the editing box.
function prepareSheetNotes() {
    for (const field of document.querySelectorAll('textarea, input[type="text"], input:not([type])')) {
        let note = field.nextElementSibling;
        if (!note?.classList.contains('printed-note')) {
            note = document.createElement('span');
            note.className = 'printed-note';
            field.after(note);
        }
        note.textContent = field.value;
    }
}
window.addEventListener('beforeprint', prepareSheetNotes);
