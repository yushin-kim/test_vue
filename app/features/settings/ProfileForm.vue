<script setup lang="ts">
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { profileSchema, useSettings } from "./useSettings";

const { settings, save } = useSettings();

const form = reactive({ name: settings.value.name, bio: settings.value.bio });
const errors = ref<Record<string, string>>({});

function handleSubmit() {
  errors.value = {};
  const parsed = profileSchema.safeParse(form);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) errors.value[String(issue.path[0])] ??= issue.message;
    return;
  }
  Object.assign(form, parsed.data); // 앞뒤 공백을 지운 값으로 맞춘다
  save(parsed.data);
  toast.success("프로필을 저장했어요.");
}
</script>

<template>
  <form novalidate @submit.prevent="handleSubmit">
    <FieldGroup>
      <Field :data-invalid="errors.name ? true : undefined">
        <FieldLabel for="profile-name">이름</FieldLabel>
        <Input
          id="profile-name"
          v-model="form.name"
          autocomplete="nickname"
          :aria-invalid="errors.name ? true : undefined"
        />
        <FieldError v-if="errors.name">{{ errors.name }}</FieldError>
      </Field>
      <Field :data-invalid="errors.bio ? true : undefined">
        <FieldLabel for="profile-bio">한 줄 소개</FieldLabel>
        <Input id="profile-bio" v-model="form.bio" :aria-invalid="errors.bio ? true : undefined" />
        <FieldDescription>메뉴 아래쪽 이름 밑에 보입니다.</FieldDescription>
        <FieldError v-if="errors.bio">{{ errors.bio }}</FieldError>
      </Field>
      <div>
        <Button type="submit" variant="outline" size="lg">저장</Button>
      </div>
    </FieldGroup>
  </form>
</template>
