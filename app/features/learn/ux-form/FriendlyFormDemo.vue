<script setup lang="ts">
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { wait } from "@/features/learn/fake-server";

type Values = { title: string; link: string; memo: string };
type FieldName = keyof Values;

const MEMO_MAX = 100;

function validate(values: Values): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.title.trim()) errors.title = "제목을 입력해 주세요.";
  if (values.link && !/^https?:\/\/\S+\.\S+/.test(values.link)) {
    errors.link = "https://로 시작하는 주소를 입력해 주세요. 예: https://vuejs.org";
  }
  if (values.memo.length > MEMO_MAX) errors.memo = `${values.memo.length - MEMO_MAX}자를 줄여 주세요.`;
  return errors;
}

/** 저장소의 글자는 예전 형식이거나 깨져 있을 수 있으므로 조심해서 읽는다 */
function parseDraft(raw: string): Values {
  try {
    const draft = JSON.parse(raw) as Partial<Record<FieldName, unknown>>;
    const text = (v: unknown) => (typeof v === "string" ? v : "");
    return { title: text(draft.title), link: text(draft.link), memo: text(draft.memo) };
  } catch {
    return { title: "", link: "", memo: "" };
  }
}

// 입력값을 브라우저에 바로 저장한다. 실수로 새로고침하거나 탭을 닫아도 쓰던 글이 남는다.
const { value: draft, remove: removeDraft } = useLocalStorage("learn:form-draft", "");
const values = computed(() => parseDraft(draft.value));

// 한 번 들렀다 나온 칸에만 오류를 보여 준다. 아직 쓰지도 않은 칸을 빨갛게 칠하지 않는다.
const touched = ref<Partial<Record<FieldName, boolean>>>({});
const saving = ref(false);
const form = useTemplateRef<HTMLFormElement>("form");

const allErrors = computed(() => validate(values.value));
const errorOf = (name: FieldName) => (touched.value[name] ? allErrors.value[name] : undefined);
const isDirty = computed(() => Object.values(values.value).some((v) => v !== ""));

function change(name: FieldName, value: string | number) {
  draft.value = JSON.stringify({ ...values.value, [name]: String(value) });
}

function clear() {
  removeDraft();
  touched.value = {};
}

async function handleSubmit() {
  touched.value = { title: true, link: true, memo: true };

  if (Object.keys(allErrors.value).length > 0) {
    await nextTick(); // 오류 표시가 화면에 그려진 뒤에
    form.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(); // 고쳐야 할 첫 칸으로 바로 데려간다
    return;
  }

  saving.value = true;
  await wait(1000);
  saving.value = false;
  clear();
  toast.success("학습 자료를 저장했어요.");
}
</script>

<template>
  <form ref="form" novalidate class="max-w-lg space-y-6" @submit.prevent="handleSubmit">
    <FieldGroup>
      <Field :data-invalid="errorOf('title') ? true : undefined">
        <FieldLabel for="ux-title">제목 (필수)</FieldLabel>
        <Input
          id="ux-title"
          :model-value="values.title"
          aria-required="true"
          :aria-invalid="errorOf('title') ? true : undefined"
          aria-describedby="ux-title-error"
          @update:model-value="(v) => change('title', v)"
          @blur="touched.title = true"
        />
        <FieldError v-if="errorOf('title')" id="ux-title-error">{{ errorOf("title") }}</FieldError>
      </Field>

      <Field :data-invalid="errorOf('link') ? true : undefined">
        <FieldLabel for="ux-link">링크</FieldLabel>
        <!-- type="url": 휴대폰에서 주소 입력용 자판이 뜬다 -->
        <Input
          id="ux-link"
          type="url"
          :model-value="values.link"
          :aria-invalid="errorOf('link') ? true : undefined"
          aria-describedby="ux-link-help"
          @update:model-value="(v) => change('link', v)"
          @blur="touched.link = true"
        />
        <FieldError v-if="errorOf('link')" id="ux-link-help">{{ errorOf("link") }}</FieldError>
        <FieldDescription v-else id="ux-link-help">없으면 비워 두세요.</FieldDescription>
      </Field>

      <Field :data-invalid="errorOf('memo') ? true : undefined">
        <div class="flex items-center justify-between">
          <FieldLabel for="ux-memo">메모</FieldLabel>
          <span
            class="text-xs tabular-nums"
            :class="values.memo.length > MEMO_MAX ? 'font-medium text-destructive' : 'text-muted-foreground'"
          >
            {{ values.memo.length }} / {{ MEMO_MAX }}
          </span>
        </div>
        <!-- maxlength로 잘라 버리면 붙여넣은 글이 말없이 사라진다. 넘치게 두고 얼마나 줄일지 알려 준다. -->
        <Textarea
          id="ux-memo"
          :model-value="values.memo"
          :aria-invalid="errorOf('memo') ? true : undefined"
          aria-describedby="ux-memo-error"
          @update:model-value="(v) => change('memo', v)"
          @blur="touched.memo = true"
        />
        <FieldError v-if="errorOf('memo')" id="ux-memo-error">{{ errorOf("memo") }}</FieldError>
      </Field>
    </FieldGroup>

    <div class="flex flex-wrap items-center gap-2">
      <!-- 저장 버튼을 미리 막아 두지 않는다. 눌렀을 때 무엇이 빠졌는지 알려 주는 편이 친절하다. -->
      <Button type="submit" variant="secondary" size="lg" :disabled="saving">
        <Spinner v-if="saving" aria-hidden="true" />
        {{ saving ? "저장 중..." : "저장" }}
      </Button>
      <Button type="button" variant="ghost" size="lg" :disabled="!isDirty || saving" @click="clear">비우기</Button>
      <span class="text-sm text-muted-foreground">
        {{ isDirty ? "이 브라우저에 임시 저장했어요" : "입력하면 자동으로 임시 저장해요" }}
      </span>
    </div>
  </form>
</template>
