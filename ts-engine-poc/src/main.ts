import './style.css';

function createOOPData(count: number) {
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push({
            x: Math.random() * 1920,
            y: Math.random() * 1080,
            radius: Math.random() * 10,
        });
    }
    (window as any).oopData = data;
    console.log('OOP Data Created');
}

function createDODData(count: number) {
    const stride = 3;
    const data = new Float32Array(count * stride);

    for (let i = 0; i < count; i++) {
        const index = i * stride;
        data[index] = Math.random() * 1920;
        data[index + 1] = Math.random() * 1080;
        data[index + 2] = Math.random() * 10;
    }

    (window as any).dodData = data;
    console.log('DOD Data Created');
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h2>Memory Layout Test</h2>
  <div class="button-group">
    <button id="btn-oop">createOOPData(100,000)</button>
    <button id="btn-dod">createDODData(100,000)</button>
  </div>
`;

document.querySelector<HTMLButtonElement>('#btn-oop')!.addEventListener('click', () => {
    createOOPData(100000);
});

document.querySelector<HTMLButtonElement>('#btn-dod')!.addEventListener('click', () => {
    createDODData(100000);
});
