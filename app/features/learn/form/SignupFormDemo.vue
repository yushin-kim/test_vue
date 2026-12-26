<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Errors = { name?: string; email?: string };

// 함께 다니는 값은 reactive 객체 하나로 묶을 수 있다. 템플릿의 v-model이 이 값을 읽고 쓴다.
const form = reactive({ name: "", email: "", agree: false });
const errors = ref<Errors>({});
const submitted = ref<{ name: string; email: string } | null>(null);

/** 입력값 검사: 문제가 있는 칸만 오류 문구를 담아 돌려준다 */
function validate(name: string, email: string): Errors {
  const result: Errors = {};
  if (name.trim() === "") result.name = "이름을 입력해 주세요.";
  if (!/^\S+@\S+\.\S+$/.test(email)) result.email = "이메일 형식을 확인해 주세요. 예: me@example.com";
  return result;
}

function handleSubmit() {
  errors.value = validate(form.name, form.email);
  if (Object.keys(errors.value).length === 0) submitted.value = { name: form.name.trim(), email: form.email };
}

const snapshot = computed(() => JSON.stringify({ ...form, errors: errors.value }, null, 2));
</script>

<template>
  <div class="grid gap-6 md:grid-cols-2">
    <!-- .prevent: 브라우저 기본 동작(페이지 새로고침)을 막는다 -->
    <form novalidate class="space-y-6" @submit.prevent="handleSubmit">
      <FieldGroup>
        <Field :data-invalid="errors.name ? true : undefined">
          <FieldLabel for="learn-name">이름</FieldLabel>
          <Input id="learn-name" v-model="form.name" :aria-invalid="errors.name ? true : undefined" />
          <FieldError v-if="errors.name">{{ errors.name }}</FieldError>
        </Field>
        <Field :data-invalid="errors.email ? true : undefined">
          <FieldLabel for="learn-email">이메일</FieldLabel>
          <Input id="learn-email" v-model="form.email" type="email" :aria-invalid="errors.email ? true : undefined" />
          <FieldError v-if="errors.email">{{ errors.email }}</FieldError>
          <FieldDescription v-else>알림을 받을 주소예요.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="learn-agree" v-model="form.agree" />
          <FieldLabel for="learn-agree" class="font-normal">학습 알림 받기에 동의합니다</FieldLabel>
        </Field>
      </FieldGroup>
      <!-- 동의하기 전에는 제출 버튼을 누를 수 없다 -->
      <Button size="lg" type="submit" variant="secondary" :disabled="!form.agree">가입하기</Button>
    </form>

    <div class="space-y-3">
      <p class="text-sm font-medium">지금 상태 값</p>
      <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ snapshot }}</pre>
      <Alert v-if="submitted">
        <AlertTitle>가입했어요</AlertTitle>
        <AlertDescription>{{ submitted.name }}님, {{ submitted.email }}로 알림을 보내 드릴게요.</AlertDescription>
      </Alert>
    </div>
  </div>
</template>
