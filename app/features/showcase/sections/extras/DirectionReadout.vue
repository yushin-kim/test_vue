<script setup lang="ts">
import { useDirection } from "@/components/ui/direction";

// useDirection은 자신을 감싼 DirectionProvider를 찾으므로, Provider 안쪽에 놓일 별도 컴포넌트로 둔다.
const dir = useDirection();
</script>

<template>
  <p class="text-xs text-muted-foreground">
    useDirection() 결과: <code class="font-mono text-foreground">{{ dir }}</code>
  </p>
</template>
