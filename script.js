const contactForm = document.querySelector('.contact-form');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        formStatus.textContent = 'Sending your message...';

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                formStatus.textContent = 'Your message has been sent successfully.';
                contactForm.reset();
            } else {
                formStatus.textContent = 'Sorry, something went wrong. Please try again later.';
            }
        } catch (error) {
            formStatus.textContent = 'Sorry, something went wrong. Please try again later.';
        }
    });
}

document.getElementById('addProjectBtn')?.addEventListener('click', function () {
    const title = document.getElementById('projectTitle').value.trim();
    const desc = document.getElementById('projectDesc').value.trim();

    if (!title || !desc) {
        alert('Please enter both project title and description.');
        return;
    }

    const emptyState = document.getElementById('emptyState');
    if (emptyState) {
        emptyState.remove();
    }

    const list = document.getElementById('portfolioList');
    const item = document.createElement('div');
    item.className = 'portfolio-item';
    item.innerHTML = `
        <h3>${title}</h3>
        <p>${desc}</p>
        <button class="delete-btn" onclick="deleteProject(this)">Delete</button>
    `;
    list.appendChild(item);

    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDesc').value = '';
});

function deleteProject(button) {
    const item = button.parentElement;
    item.remove();

    const list = document.getElementById('portfolioList');
    if (list && list.children.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'portfolio-item empty-state';
        emptyState.id = 'emptyState';
        emptyState.innerHTML = `
            <h3>No projects yet</h3>
            <p>Add your first graphic design project to showcase your work here.</p>
        `;
        list.appendChild(emptyState);
    }
}
