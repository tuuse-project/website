<script setup lang="ts">
import { reactive, ref } from 'vue'
import Input from '~/components/Input.vue'
import { ArrowUpRight, Check } from 'lucide-vue-next'

const config = useRuntimeConfig()
const API_URL = config.public.apiBase

const form = reactive({
  name: '',
  phone: '',
  stage: '',
  consent: false
})

const loading = ref(false)
const error = ref('')
const success = ref(false)

async function submitForm() {
  error.value = ''

  if (!form.consent) {
    error.value = 'Please accept the privacy policy.'
    return
  }

  loading.value = true

  try {
    // ВАЖНО: поменяй путь, если на бэкенде эндпоинт называется иначе
    const response = await fetch(`${API_URL}/v1/rent-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        stage: form.stage.trim(),
        name: form.name.trim(),
        phone: form.phone.trim()
      })
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.message || 'Request failed.')
    }

    success.value = true
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="contact__container">

      <template v-if="!success">
        <h2 class="contact__title">CONTACT<span>.</span></h2>

        <p class="contact__description">
          Leave your name and phone number - we'll call you back
          and help you choose the right stage.
        </p>

        <form class="contact__form" @submit.prevent="submitForm">
          <Input
            id="contact-name"
            v-model="form.name"
            type="text"
            label="Full name"
            placeholder="Your full name"
            autocomplete="name"
            required
            minlength="2"
            maxlength="100"
          ></Input>

          <Input
            id="contact-phone"
            v-model="form.phone"
            type="tel"
            label="PHONE NUMBER"
            placeholder="+373 000 000 00"
            autocomplete="tel"
            required
            maxlength="25"
          ></Input>

           <Input
            id="contact-stage"
            v-model="form.stage"
            type="select"
            label="STAGE"
            placeholder="Stage you are interested in (optional)"
            autocomplete="off"
            maxlength="100"
          >
          <option value="" selected disabled>Select a stage</option>
            <option value="low">STAGE 1 - LOW</option>
            <option value="mid">STAGE 2 - MID</option>
            <option value="high">STAGE 3 - HIGH</option>
          </Input>

          <label class="consent">
            <input v-model="form.consent" type="checkbox" required />
            <span>
              I agree to the
              <a href="/privacy-policy" target="_blank">Privacy Policy</a>
              and the processing of my personal data.
            </span>
          </label>

          <p v-if="error" class="error">{{ error }}</p>

          <button type="submit" :disabled="loading">
            <span>{{ loading ? 'SENDING...' : 'REQUEST A CALL' }}</span>
            <ArrowUpRight :size="19" />
          </button>
        </form>
      </template>

      <div v-else class="contact__success">
        <div class="contact__success-icon">
          <Check :size="25" />
        </div>
        <h2 class="contact__title">Thank <span>you.</span></h2>
        <p class="contact__description">
          Your request has been received. We'll call you back shortly.
        </p>
      </div>

    </div>
  </section>
</template>

<style scoped>
.contact {
  --accent: var(--blue, #2f7bff);
  padding: clamp(80px, 12vw, 150px) 10%;
  color: #f5f5f5;
}

.contact__container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.contact__title {
  margin: 0 0 20px;
  font-size: clamp(42px, 6vw, 85px);
  line-height: 0.95;
  letter-spacing: -0.06em;
  text-transform: uppercase;
}

.contact__title span {
  color: var(--accent);
}

.contact__description {
  max-width: 420px;
  margin: 0 0 44px;
  color: #888;
  font-size: 14px;
  line-height: 1.7;
}

.contact__form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.consent {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: #888;
  font-size: 11px;
  line-height: 1.6;
  cursor: pointer;
}

.consent input {
  margin-top: 2px;
  accent-color: var(--accent);
}

.consent a {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}

button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 54px;
  padding: 0 18px;
  border: 0;
  border-radius: 4px;
  background: #f2f2f2;
  color: #111;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover {
  background: #ccc;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error {
  margin: 0;
  color: #ff7777;
  font-size: 12px;
}

/* ---------- success ---------- */
.contact__success {
  text-align: center;
}

.contact__success .contact__description {
  margin: 0 auto;
}

.contact__success-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin: 0 auto 28px;
  border: 1px solid var(--accent);
  border-radius: 50%;
  color: var(--accent);
}
</style>