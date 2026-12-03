import './style.css';

const form = document.querySelector('#registration-form');
const status = document.querySelector('#form-status');
const inputs = {
  birthDate: document.querySelector('#birth-date'),
  cpf: document.querySelector('#cpf'),
  email: document.querySelector('#email'),
  phone: document.querySelector('#phone'),
};

const onlyDigits = (value) => value.replace(/\D/g, '');

function validateCPF(value) {
  const cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^([0-9])\1{10}$/.test(cpf)) return false;
  const digitAt = (length) => {
    let sum = 0;
    for (let i = 0; i < length; i += 1) sum += Number(cpf[i]) * (length + 1 - i);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };
  return digitAt(9) === Number(cpf[9]) && digitAt(10) === Number(cpf[10]);
}

function validateBirthDate(value) {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return false;
  const [, dayText, monthText, yearText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const date = new Date(year, month - 1, day);
  const isRealDate = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isRealDate && date <= new Date();
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function validatePhone(value) {
  const digits = onlyDigits(value);
  if (digits.length !== 10 && digits.length !== 11) return false;
  const areaCode = Number(digits.slice(0, 2));
  return areaCode >= 11 && areaCode <= 99;
}

const validators = {
  birthDate: { test: validateBirthDate, message: 'Informe uma data válida no formato DD/MM/AAAA.' },
  cpf: { test: validateCPF, message: 'Insira um CPF válido.' },
  email: { test: validateEmail, message: 'Insira um e-mail válido.' },
  phone: { test: validatePhone, message: 'Insira um telefone válido com DDD.' },
};

function setFieldState(name, shouldValidate = true) {
  const input = inputs[name];
  const error = document.querySelector(`#${name === 'birthDate' ? 'birth-date' : name}-error`);
  const validator = validators[name];
  const value = input.value.trim();
  const valid = !shouldValidate || (value.length > 0 && validator.test(value));
  input.setAttribute('aria-invalid', String(!valid));
  error.textContent = valid ? '' : (value.length === 0 ? 'Este campo é obrigatório.' : validator.message);
  return valid;
}

Object.entries(inputs).forEach(([name, input]) => {
  input.addEventListener('blur', () => setFieldState(name));
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') setFieldState(name);
  });
});

inputs.cpf.addEventListener('input', () => {
  const digits = onlyDigits(inputs.cpf.value).slice(0, 11);
  inputs.cpf.value = digits.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
});

inputs.phone.addEventListener('input', () => {
  const digits = onlyDigits(inputs.phone.value).slice(0, 11);
  if (digits.length < 3) {
    inputs.phone.value = digits.length ? `(${digits}` : '';
    return;
  }
  const area = digits.slice(0, 2);
  const subscriber = digits.slice(2);
  inputs.phone.value = `(${area}) ${subscriber.length > 8 ? subscriber.slice(0, 5) + '-' + subscriber.slice(5) : subscriber.length > 4 ? subscriber.slice(0, 4) + '-' + subscriber.slice(4) : subscriber}`;
});

inputs.birthDate.addEventListener('input', () => {
  const digits = onlyDigits(inputs.birthDate.value).slice(0, 8);
  inputs.birthDate.value = digits.replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})(\d)/, '$1/$2');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const results = Object.keys(inputs).map((name) => setFieldState(name));
  const firstInvalid = Object.keys(inputs).find((name) => inputs[name].getAttribute('aria-invalid') === 'true');
  if (firstInvalid) {
    status.textContent = '';
    inputs[firstInvalid].focus();
    return;
  }
  if (results.every(Boolean)) {
    status.textContent = 'Dados válidos. Esta demonstração não envia nem armazena suas informações.';
  }
});
