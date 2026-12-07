const subNum = document.getElementById('subNum');
const enter = document.getElementById('enter');
const form = document.getElementById('form');
const calculate = document.getElementById('calculate');
const result = document.getElementById('result');

enter.addEventListener('click', () => {
    const count = Number(subNum.value);

    if (!Number.isInteger(count) || count < 1) {
        result.textContent = 'Enter a valid number of subjects.';
        return;
    }

    form.replaceChildren();
    result.textContent = '';

    for (let i = 1; i <= count; i++) {
        const label = document.createElement('label');
        label.textContent = `Subject ${i}: `;
        label.htmlFor = `subject${i}`;
        form.appendChild(label);

        const input = document.createElement('input');
        input.id = `subject${i}`;
        input.type = 'number';
        input.min = '0';
        input.max = '100';
        input.step = 'any';
        input.required = true;
        form.appendChild(input);
        form.appendChild(document.createElement('br'));
    }

    form.style.display = 'block';
    calculate.style.display = 'block';
});

function calculateGrade() {
    const count = Number(subNum.value);
    let sum = 0;

    for (let i = 1; i <= count; i++) {
        const input = document.getElementById(`subject${i}`);
        const score = Number(input.value);

        if (input.value === '' || !Number.isFinite(score) || score < 0 || score > 100) {
            result.textContent = `Enter a score from 0 to 100 for Subject ${i}.`;
            return;
        }

        sum += score;
    }

    const gpa = (sum / count / 100) * 4;
    result.textContent = `Your GPA is ${gpa.toFixed(2)} out of 4.00`;
}