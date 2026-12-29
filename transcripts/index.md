<script setup>
import { withBase } from 'vitepress'
import { data as files } from './files.data.js'
</script>

# Scala transcripts

Open the original text or jump to its RxJS lesson. Alternate transcripts of the same recording share one lesson.

<ul>
  <li v-for="source in files" :key="source.file">
    <a :href="withBase('/lessons/' + source.lesson + '.html')">RxJS {{ source.lesson }}</a>
    · <a :href="withBase('/transcripts/' + source.file)" target="_blank" rel="noopener">{{ source.title }}</a>
  </li>
</ul>
