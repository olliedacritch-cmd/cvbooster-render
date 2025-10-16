const BACKEND = 'https://cvbooster-backend.onrender.com';
const cvForm = document.getElementById('cvForm');
const fileInput = document.getElementById('fileInput');
const textInput = document.getElementById('textInput');
const output = document.getElementById('output');
const submitBtn = document.getElementById('submitBtn');
const payBtn = document.getElementById('payBtn');

cvForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    output.textContent = '';
    let formData = new FormData();
    if (fileInput.files.length > 0) {
        formData.append('file', fileInput.files[0]);
    } else if (textInput.value.trim() !== '') {
        formData.append('text', textInput.value.trim());
    } else {
        alert('Please upload a file or paste your CV.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enhance CV';
        return;
    }
    try {
        const response = await fetch(`${BACKEND}/process-cv`, { method: 'POST', body: formData });
        if (!response.ok) throw new Error('Failed to process CV');
        const data = await response.json();
        output.textContent = data.processedText;
    } catch (error) {
        console.error(error);
        alert('Error processing CV. Please try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enhance CV';
    }
});