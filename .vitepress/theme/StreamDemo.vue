<script setup>
import { computed, ref } from 'vue';
import { withBase } from 'vitepress';
import { filter, from } from 'rxjs';

const ticks = [0, 1, 2, 3, 4, 5, 6];
const parity = ref(0);
const kept = computed(() => {
  const result = new Set();
  // This finite array emits synchronously and completes before subscribe returns.
  from(ticks).pipe(filter(n => n % 2 === parity.value)).subscribe(n => result.add(n));
  return result;
});
</script>

<template>
  <section class="demo" aria-label="Try the RxJS filter operator">
    <header>
      <span>Keep ticks</span>
      <div>
        <button v-for="(name, i) in ['Even', 'Odd']" :key="name"
                :aria-pressed="parity === i" @click="parity = i">{{ name }}</button>
      </div>
    </header>
    <div class="track" aria-label="Input">
      <span v-for="n in ticks" :key="n">{{ n }}</span>
    </div>
    <code>filter(n =&gt; n % 2 === {{ parity }})</code>
    <div class="track output" aria-label="Output" aria-live="polite">
      <span v-for="n in ticks" :key="n" :class="{ skipped: !kept.has(n) }">
        {{ kept.has(n) ? n : '' }}
      </span>
    </div>
    <a :href="withBase('/lessons/6.10.html')">See the clock example →</a>
  </section>
</template>

<style scoped>
.demo {
  background: #201c35;
  border-radius: 20px;
  color: white;
  padding: clamp(16px, 3vw, 32px);
  text-align: left;
  width: min(100%, 450px);
  font-size: 15px;
  box-shadow: 0 14px 36px #31134920;
}
header, .track { display: flex; align-items: center; justify-content: space-between; }
header { font-weight: 600; }
button { padding: 4px 12px; border-radius: 16px; color: #d9d4e7; }
button[aria-pressed=true] { color: #251532; background: #ffa4d5; }
button:focus-visible, a:focus-visible { outline: 2px solid white; }
.track { margin: 24px 0; background: linear-gradient(#79718e, #79718e) center / 100% 2px no-repeat; }
.track span {
  display: grid;
  place-items: center;
  width: min(12%, 37px);
  aspect-ratio: 1;
  border-radius: 50%;
  color: #201c35;
  background: #c0afff;
  font-weight: 700;
}
.output span { background: #ffa4d5; }
.skipped { visibility: hidden; }
code { display: block; text-align: center; font-size: clamp(12px, 2vw, 15px); }
a { color: #e6dfff; font-weight: 500; }
a:hover { text-decoration: underline; }
</style>
