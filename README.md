# Principles of Reactive Programming in RxJS

How do you turn a button click, a changing account balance or a delayed network reply into a program you can reason about? This course follows the supplied Scala lectures through those examples using **JavaScript and RxJS 7**.

[Read the course on netxpert.ch](https://netxpert.ch/rxjs-principles-of-reactive-programming/) · [Start with the click counter](lessons/3.1.md) · [Try the clock example](lessons/6.10.md) · [Browse the Scala transcripts](transcripts/)

## Browse the course locally

Use Node.js 22.12+ or 24 LTS with npm. You should be comfortable with JavaScript functions, arrays and basic objects. No Scala installation or prior RxJS experience is required.

```sh
npm ci
npm run dev
```

Open the local URL printed by VitePress. Use search or the module sidebar to find a lesson. The previous and next links follow the course order. To preview the static site, run `npm run build` followed by `npm run preview`. VitePress writes the site to `.vitepress/dist`.

## Run a lesson

In a second terminal, run the first lesson or check every example.

```sh
npm run lesson -- 3.1
npm test
```

Replace `3.1` with any lesson number below. The runner executes the JavaScript block in the Markdown file itself. Edit that block to try an exercise, run the lesson again and compare the output. Restore the original example before running the full test suite, which checks the printed results and transcript coverage. After installation, the examples run locally without external services.

Read each example in three passes. First predict which values will appear. Then run it and explain their order. Finally change one input or operator and check the question at the end.

## Course guide

The 36 files represent 31 distinct lectures. Lessons 5.11 through 5.15 each link to both transcript variants. The numbering follows the supplied files, including gaps. Lessons 4.5–4.7 form an optional circuit simulation lab.

### 3 · Functional building blocks

- [3.1 What is reactive programming?](lessons/3.1.md)
- [3.3 Functions, JSON and pattern matching](lessons/3.3.md)
- [3.4 Collections and comprehensions](lessons/3.4.md)
- [3.5 Functional random generators and counterexamples](lessons/3.5.md)
- [3.7 Monads and the limits of refactoring](lessons/3.7.md)

### 4 · State, simulation and reactive values

- [4.1 Functions and state](lessons/4.1.md)
- [4.3 Identity and change](lessons/4.3.md)
- [4.4 Loops as repeated state transitions](lessons/4.4.md)
- [4.5 Building a digital circuit](lessons/4.5.md)
- [4.6 Scheduling events on wires](lessons/4.6.md)
- [4.7 Testing the simulation with a probe](lessons/4.7.md)
- [4.8 Imperative event handling and the observer pattern](lessons/4.8.md)
- [4.9 Functional reactive programming with changing values](lessons/4.9.md)
- [4.10 Implementing a small reactive dependency graph](lessons/4.10.md)

### 5 · Failure and latency

- [5.7 Monads and effects I — what a return value hides](lessons/5.7.md)
- [5.8 Monads and effects II — following the success path](lessons/5.8.md)
- [5.9 Latency as an effect I — returning later](lessons/5.9.md)
- [5.10 Latency as an effect II — from Future to Promise](lessons/5.10.md)
- [5.11 Combinators on futures I — dependent and independent work](lessons/5.11.md)
- [5.12 Combinators on futures II — keeping the original error](lessons/5.12.md)
- [5.13 Composing futures I — bounded retry](lessons/5.13.md)
- [5.14 Composing futures II — folding a retry plan](lessons/5.14.md)
- [5.15 Async and await — writing the loop directly](lessons/5.15.md)
- [5.16 Promises — who gets to finish first?](lessons/5.16.md)

### 6 · From iterators to the Observable contract

- [6.1 From Try to Future — reversing the direction](lessons/6.1.md)
- [6.8 From Iterables to Observables I — the pull side](lessons/6.8.md)
- [6.9 From Iterables to Observables II — the push side](lessons/6.9.md)
- [6.10 Hello, Observables — overlapping tick buffers](lessons/6.10.md)
- [6.13 Promises and Subjects — what late subscribers see](lessons/6.13.md)
- [6.14 Rx potpourri — adapters, notifications and reductions](lessons/6.14.md)
- [6.15 The Observable contract](lessons/6.15.md)

## Scala to RxJS reference

| Scala concept | JavaScript or RxJS starting point | Question to ask |
| --- | --- | --- |
| Partial function | `filter` then `map` | Which inputs are valid? |
| For-comprehension | `concatMap`, `filter`, `map` | Must inner operations stay in order? |
| Signal | `BehaviorSubject` and `combineLatest` | Does each input have a current value? |
| Try | Success or failure record, or an Observable error | Should later values still be processed? |
| Future | Promise, `from`, `defer` | Should each subscription start fresh work? |
| Promise | Executor with resolve and reject | Who can settle the result? |
| Observable | `Observable` and `Subscription` | What releases resources when the listener leaves? |

## Publishing

The [netxpert.ch portfolio workflow](https://github.com/hansschenker/hansschenker.github.io/actions/workflows/pages.yml) checks out this repository's `main` branch and builds the course under `/rxjs-principles-of-reactive-programming/`. After pushing course changes, run that workflow to refresh the live site. Use `npm run build:pages` to check the production paths locally.

## Credits

Based on the supplied transcripts of *Principles of Reactive Programming* in Scala. The RxJS adaptation, runnable examples and verification code were created with [OpenAI Codex](https://openai.com/codex/).
